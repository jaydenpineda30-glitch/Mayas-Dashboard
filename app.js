"use strict";

function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
// ───────────────────────────────────────────────────────────────────────────
// app.jsx — SOURCE OF TRUTH for the dashboard app (JSX).
// Edit THIS file, not app.js. Before pushing run:  node build.js  (or: npm run build)
// build.js compiles this -> app.js using the pinned in-browser Babel (identical output).
// (A git pre-commit hook auto-rebuilds app.js when this file is staged.)
// ───────────────────────────────────────────────────────────────────────────
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef;
// Usage tracking helper — safe wrapper around window.UsageTracker.track. No-op if module not loaded.
function trk(name) {
  try {
    if (window.UsageTracker) window.UsageTracker.track(name);
  } catch (_) {}
}
// LightPillar background effect from light-pillar.js (loads three.js from CDN on demand)
var LightPillar = window.LightPillar;
// glassAttach previously wired up glass-surface.js's SVG feDisplacementMap backdrop-filter
// on every .card-rim div. Measured: that filter alone halved frame rate (60fps -> 30fps),
// since SVG-referenced backdrop-filter isn't GPU-accelerated in WebKit and was recomputed
// every frame against the animated LightPillar background behind it.
// Replaced with a cheap CSS-only "liquid glass" approximation (see dashboard.css
// ".card-sheen"): a static gradient-mesh border ring, no filter/backdrop-filter
// involved. This appends the .card-sheen child span once per card (plain DOM
// write, not per-frame work) — cards keep their existing plain blur(24px)
// backdrop-filter.
function glassAttach(el) {
  if (!el || el.__sheenAttached) return;
  el.__sheenAttached = true;
  var sheen = document.createElement('span');
  sheen.className = 'card-sheen';
  sheen.setAttribute('aria-hidden', 'true');
  el.appendChild(sheen);
}
// Use the enhanced ErrorBoundary from error-boundary.js if it loaded, otherwise inline fallback
var ErrorBoundary = window.ErrorBoundary || /*#__PURE__*/function (_React$Component) {
  _inherits(_class, _React$Component);
  var _super = _createSuper(_class);
  function _class(props) {
    var _this;
    _classCallCheck(this, _class);
    _this = _super.call(this, props);
    _this.state = {
      err: null
    };
    return _this;
  }
  _createClass(_class, [{
    key: "componentDidCatch",
    value: function componentDidCatch(err, info) {
      if (window.ErrorHandler) ErrorHandler.critical(err && err.message || 'Component crash', 'error-boundary', {
        error: err,
        data: {
          componentStack: info && info.componentStack
        }
      });
      var el = document.getElementById('app-error');
      if (el) {
        el.style.display = 'block';
        el.innerHTML = '<h2 style="color:#ff6b6b;margin-bottom:16px">Render Error</h2>' + '<pre style="background:rgba(255,255,255,0.05);padding:12px;border-radius:8px;font-size:12px;white-space:pre-wrap;color:#ffd166">' + (err ? err.message : 'Unknown') + '</pre>';
      }
    }
  }, {
    key: "render",
    value: function render() {
      if (this.state.err) return null;
      return this.props.children;
    }
  }], [{
    key: "getDerivedStateFromError",
    value: function getDerivedStateFromError(err) {
      return {
        err: err
      };
    }
  }]);
  return _class;
}(React.Component);
var T = {
  bg: "#0a0a0a",
  bg2: "rgba(225,234,255,0.07)",
  bg3: "rgba(225,234,255,0.04)",
  border: "rgba(255,255,255,0.10)",
  border2: "rgba(255,255,255,0.16)",
  text: "#e6ecf5",
  text2: "#9aa2b2",
  text3: "rgba(255,255,255,0.30)",
  accent: "#FF9FFC",
  accentBg: "rgba(255,159,252,0.15)",
  danger: "#ff6b6b",
  dangerBg: "rgba(255,107,107,0.15)",
  success: "#69f0ae",
  successBg: "rgba(105,240,174,0.15)",
  warn: "#ffd166",
  warnBg: "rgba(255,209,102,0.15)",
  orange: "#ff9a3c",
  orangeBg: "rgba(255,154,60,0.15)"
};
// DAYS, TASK_CATS, SYLLABUS_ASSESSMENTS, WX_MAP, WX_DAYS → data.js
// Subjects, their colours, and assessment types are user data now (uni.subjectDefs / uni.typeDefs)

// ── Navigation glyphs — consistent stroke-based line icons (replaces emoji) ──
var NAV_PAGES = ["Dashboard", "Uni", "Personal", "Finance", "Shopping"];
function NavGlyph(props) {
  var n = props.name;
  var s = props.size || 18;
  var a = {
    width: s,
    height: s,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: props.sw || 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  var g = {
    Dashboard: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "3",
      width: "7",
      height: "7",
      rx: "1.5"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "3",
      width: "7",
      height: "7",
      rx: "1.5"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "14",
      width: "7",
      height: "7",
      rx: "1.5"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "14",
      width: "7",
      height: "7",
      rx: "1.5"
    })),
    Uni: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M22 10 12 5 2 10l10 5 10-5Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5"
    })),
    Work: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "2.5",
      y: "7",
      width: "19",
      height: "13",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2.5 12.5h19"
    })),
    Gym: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M6.5 6.5v11M17.5 6.5v11M4 9v6M20 9v6M6.5 12h11"
    })),
    Personal: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "8",
      r: "4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"
    })),
    Finance: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14.5 9.2c-.5-1-1.5-1.5-2.7-1.5-1.6 0-2.8.9-2.8 2.2 0 1.4 1.2 1.9 2.8 2.3 1.6.4 2.8.9 2.8 2.3 0 1.3-1.2 2.2-2.8 2.2-1.3 0-2.3-.6-2.8-1.6M12 6v1.7M12 16.3V18"
    })),
    Invest: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M3 17l5-5 3 3 7-7"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M15 8h5v5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M3 21h18"
    })),
    Journal: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M5 4h11a2 2 0 0 1 2 2v14l-4-2.2L10 20l-4-2.2V6a2 2 0 0 1 2-2Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 8h6M9 11.5h6"
    })),
    Boardroom: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m15.5 8.5-2 5.5-5.5 2 2-5.5 5.5-2Z"
    })),
    Projects: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M4 5h13a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8 4.5v3M8 12l1.6 1.6L12.5 10M8 17h6"
    })),
    Shopping: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M4 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h7.3a1.5 1.5 0 0 0 1.5-1.2L21 8H7"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "10",
      cy: "20",
      r: "1.2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "18",
      cy: "20",
      r: "1.2"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", a, g[n] || null);
}

// ── Utility glyphs — stroke-based line icons that replace functional emoji ──
function UIcon(props) {
  var n = props.name;
  var s = props.size || 16;
  var a = {
    width: s,
    height: s,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: props.sw || 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  var g = {
    bolt: /*#__PURE__*/React.createElement("path", {
      d: "M13 2 4 14h7l-1 8 9-12h-7l1-8Z"
    }),
    pencil: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M12 20h9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"
    })),
    calendar: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "3",
      y: "4.5",
      width: "18",
      height: "16",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M3 9h18M8 2.5v4M16 2.5v4"
    })),
    gear: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3.2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 2.5v2.6M12 18.9v2.6M21.5 12h-2.6M5.1 12H2.5M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8M18.7 18.7l-1.8-1.8M7.1 7.1 5.3 5.3"
    })),
    phone: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "6.5",
      y: "2.5",
      width: "11",
      height: "19",
      rx: "2.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M11 18.5h2"
    })),
    desktop: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
      x: "2.5",
      y: "4",
      width: "19",
      height: "12",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 20h6M12 16v4"
    })),
    moon: /*#__PURE__*/React.createElement("path", {
      d: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"
    }),
    flag: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M5 21V4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 4h11l-2 3 2 3H5"
    })),
    clock: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 7.5V12l3 2"
    })),
    drag: /*#__PURE__*/React.createElement("g", {
      fill: "currentColor",
      stroke: "none"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "6",
      r: "1.4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15",
      cy: "6",
      r: "1.4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "12",
      r: "1.4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15",
      cy: "12",
      r: "1.4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "18",
      r: "1.4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15",
      cy: "18",
      r: "1.4"
    })),
    restore: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M3 12a9 9 0 1 0 3-6.7L3 8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M3 3v5h5"
    })),
    upload: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M12 16V4M7 9l5-5 5 5M5 20h14"
    })),
    sparkle: /*#__PURE__*/React.createElement("path", {
      d: "M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3Z"
    }),
    target: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "8.5"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3.5"
    })),
    droplet: /*#__PURE__*/React.createElement("path", {
      d: "M12 3.5s6 6.3 6 10.2a6 6 0 0 1-12 0C6 9.8 12 3.5 12 3.5Z"
    }),
    wind: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M3 8h11a2.5 2.5 0 1 0-2.5-2.5M3 16h15a2.5 2.5 0 1 1-2.5 2.5M3 12h7"
    })),
    thermometer: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 9v6.5"
    })),
    cloudrain: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M7 16h9.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1A3.6 3.6 0 0 0 7 16Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9 19l-1 2.5M13 19l-1 2.5M17 19l-1 2.5"
    })),
    sync: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M21 12a9 9 0 0 1-15.3 6.4L3 16M3 12a9 9 0 0 1 15.3-6.4L21 8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M21 4v4h-4M3 20v-4h4"
    })),
    pin: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M12 21s7-6.3 7-11a7 7 0 0 0-14 0c0 4.7 7 11 7 11Z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "10",
      r: "2.5"
    })),
    bulb: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M9.2 17.5a6 6 0 1 1 5.6 0"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9.5 18.5h5M10.2 21h3.6"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9.2 17.5h5.6"
    })),
    chart: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M4 20V4M4 20h16"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "7",
      y: "11",
      width: "3",
      height: "6"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "12",
      y: "7",
      width: "3",
      height: "10"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "17",
      y: "13",
      width: "3",
      height: "4"
    })),
    trend: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M3 17l6-6 4 4 8-8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M15 7h6v6"
    })),
    eye: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    })),
    warn: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
      d: "M12 3.5 22 20H2L12 3.5Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 10v4.5M12 17.2v.1"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", a, g[n] || null);
}

// ── Weather glyphs — line icons keyed to Open-Meteo weather codes ──
function wxGlyph(code, size) {
  var s = size || 30;
  var a = {
    width: s,
    height: s,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  function kind(c) {
    if (c === 0) return "clear";
    if (c === 1 || c === 2) return "partly";
    if (c === 3) return "cloud";
    if (c === 45 || c === 48) return "fog";
    if (c >= 51 && c <= 55) return "drizzle";
    if (c >= 61 && c <= 65 || c === 80 || c === 81) return "rain";
    if (c === 82) return "heavy";
    if (c >= 71 && c <= 75) return "snow";
    if (c >= 95) return "storm";
    return "cloud";
  }
  var cloud = /*#__PURE__*/React.createElement("path", {
    d: "M9.5 23.5h13a4.8 4.8 0 0 0 .4-9.6 6.6 6.6 0 0 0-12.7-1.3 4.9 4.9 0 0 0-.7 10.9Z"
  });
  var k = kind(code);
  if (k === "clear") return /*#__PURE__*/React.createElement("svg", a, /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "16",
    r: "6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5l2.1 2.1M22.4 22.4l2.1 2.1M24.5 7.5l-2.1 2.1M9.6 22.4l-2.1 2.1"
  }));
  if (k === "partly") return /*#__PURE__*/React.createElement("svg", a, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M11 4v2M4 11h2M6 6l1.4 1.4M16 6l-1.4 1.4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 26h11a4 4 0 0 0 .3-8 5.6 5.6 0 0 0-10.8-1.1A4.2 4.2 0 0 0 12 26Z"
  }));
  if (k === "cloud") return /*#__PURE__*/React.createElement("svg", a, cloud);
  if (k === "fog") return /*#__PURE__*/React.createElement("svg", a, cloud, /*#__PURE__*/React.createElement("path", {
    d: "M8 27h16M10 30h13"
  }));
  if (k === "drizzle") return /*#__PURE__*/React.createElement("svg", a, cloud, /*#__PURE__*/React.createElement("path", {
    d: "M12 26l-.8 2M16 26l-.8 2M20 26l-.8 2"
  }));
  if (k === "rain") return /*#__PURE__*/React.createElement("svg", a, cloud, /*#__PURE__*/React.createElement("path", {
    d: "M12 26l-1.4 3.2M16.5 26l-1.4 3.2M21 26l-1.4 3.2"
  }));
  if (k === "heavy") return /*#__PURE__*/React.createElement("svg", a, cloud, /*#__PURE__*/React.createElement("path", {
    d: "M11 25.5l-1.8 4M16 25.5l-1.8 4M21 25.5l-1.8 4"
  }));
  if (k === "snow") return /*#__PURE__*/React.createElement("svg", a, cloud, /*#__PURE__*/React.createElement("g", {
    fill: "currentColor",
    stroke: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11.5",
    cy: "27.5",
    r: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "27.5",
    r: "1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20.5",
    cy: "27.5",
    r: "1"
  })));
  if (k === "storm") return /*#__PURE__*/React.createElement("svg", a, cloud, /*#__PURE__*/React.createElement("path", {
    d: "M16.5 25l-3 4.5h3.2l-2.4 3.5"
  }));
  return /*#__PURE__*/React.createElement("svg", a, cloud);
}

// ── Shared button textures (white glass — matches the mock pill, no blue) ──
var whitePill = {
  appearance: "none",
  border: "1px solid rgba(255,255,255,0.30)",
  cursor: "pointer",
  background: "linear-gradient(135deg,rgba(255,255,255,0.22),rgba(255,255,255,0.08))",
  backdropFilter: "blur(14px) saturate(1.3)",
  WebkitBackdropFilter: "blur(14px) saturate(1.3)",
  color: "#f3f7fd",
  fontWeight: 600,
  fontSize: 13,
  padding: "11px 18px",
  borderRadius: 999,
  boxShadow: "0 6px 22px rgba(0,0,0,0.40),inset 0 1px 0 rgba(255,255,255,0.28),inset 0 -1px 0 rgba(255,255,255,0.05)",
  display: "flex",
  alignItems: "center",
  gap: 8,
  letterSpacing: 0.2
};
var editPill = {
  appearance: "none",
  border: "1px solid rgba(255,255,255,0.22)",
  cursor: "pointer",
  background: "linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.05))",
  color: "#dce4f0",
  fontWeight: 600,
  fontSize: 11,
  padding: "4px 12px",
  borderRadius: 999,
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.20)",
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  lineHeight: 1.5,
  whiteSpace: "nowrap"
};
// ── Canonical button textures (white frosted glass) — secondary + primary ──
var btnGlass = {
  appearance: "none",
  padding: "6px 13px",
  borderRadius: 999,
  border: "1px solid rgba(255,159,252,0.35)",
  background: "rgba(255,159,252,0.14)",
  color: "rgba(255,210,250,0.92)",
  cursor: "pointer",
  fontSize: 12,
  fontWeight: 500,
  boxShadow: "inset 0 1px 0 rgba(255,159,252,0.18)",
  whiteSpace: "nowrap"
};
var btnGlassP = {
  appearance: "none",
  padding: "6px 14px",
  borderRadius: 999,
  border: "1px solid rgba(255,159,252,0.55)",
  background: "linear-gradient(135deg,rgba(255,159,252,0.88),rgba(178,58,168,0.92))",
  color: "#ffffff",
  cursor: "pointer",
  fontSize: 12,
  fontWeight: 600,
  boxShadow: "0 2px 12px rgba(178,58,168,0.40),inset 0 1px 0 rgba(255,255,255,0.22)",
  whiteSpace: "nowrap"
};
// ── Card surface: soft white "aurora" bloom from the TOP-RIGHT corner + elevated shadow so cards pop ──
var cardBg = "radial-gradient(ellipse 108% 72px at 0% 0%,rgba(255,255,255,0.22) 0%,rgba(255,255,255,0.06) 40%,transparent 65%),radial-gradient(ellipse 108% 60px at 100% 100%,rgba(255,255,255,0.09) 0%,rgba(255,255,255,0.02) 40%,transparent 65%),rgba(58,28,54,0.70)";
var cardShadow = "0 18px 46px rgba(0,0,0,0.52),0 6px 16px rgba(0,0,0,0.34),inset 0 1px 0 rgba(255,255,255,0.22)";
var cardShadowSoft = "0 10px 26px rgba(0,0,0,0.44),inset 0 1px 0 rgba(255,255,255,0.18)";

// Subject colour swatches — spaced around the wheel and clear of the pink accent
// so subject dots stay distinguishable from the UI's own highlight colour.
var SUBJ_SWATCHES = ["#F2994A", "#7F77DD", "#1D9E75", "#D4537E", "#378ADD", "#C6A15B", "#E0574A", "#3FB6C2", "#9B6BD6", "#84B54A"];
var INIT = {
  // subjectDefs/typeDefs are user-editable (Uni tab). They replaced the static
  // SUBJECTS/SC/type lists that used to live in data.js, so they sync per-user.
  uni: {
    subjects: [],
    completedEvents: [],
    subjectDefs: [],
    typeDefs: [],
    assessments: SYLLABUS_ASSESSMENTS.map(function (a) {
      return _objectSpread({}, a);
    })
  },
  personal: {
    tasks: [],
    archived: []
  },
  finance: {
    financeVersion: 2,
    sources: [{
      id: 1,
      name: "Casual role",
      amount: 0
    }],
    monthlyBudget: 0,
    monthlyIncome: {},
    recurringTemplates: [],
    monthlyRecurringOverrides: {},
    expenses: [],
    hourlyRate: 0
  },
  shopping: []
};

// Recursively remove undefined values — Firestore rejects any undefined in the document
function stripUndefined(v) {
  if (Array.isArray(v)) return v.map(stripUndefined);
  if (v && _typeof(v) === "object") {
    var o = {};
    Object.keys(v).forEach(function (k) {
      if (v[k] !== undefined) o[k] = stripUndefined(v[k]);
    });
    return o;
  }
  return v;
}
// Reconcile saved assessments with the latest SYLLABUS_ASSESSMENTS defaults.
// Always uses the canonical date from defaults; preserves done status and custom entries.
function reconcileAssessments(saved, defaults) {
  var defMap = {};
  defaults.forEach(function (a) {
    defMap[a.id] = a;
  });
  var result = defaults.map(function (a) {
    var s = saved.filter(function (x) {
      return x.id === a.id;
    })[0];
    return s ? _objectSpread(_objectSpread({}, a), {}, {
      done: !!s.done
    }) : _objectSpread({}, a);
  });
  saved.forEach(function (s) {
    if (!defMap[s.id]) result.push(s);
  });
  return result;
}

// Merge cloud/localStorage data with INIT defaults so no field is ever undefined
function mergeWithDefaults(cloud) {
  if (!cloud || _typeof(cloud) !== "object") return _objectSpread({}, INIT);
  var p = cloud.personal || {};
  var u = cloud.uni || {};
  return _objectSpread(_objectSpread(_objectSpread({}, INIT), cloud), {}, {
    personal: _objectSpread(_objectSpread(_objectSpread({}, INIT.personal), p), {}, {
      tasks: Array.isArray(p.tasks) ? p.tasks : INIT.personal.tasks || [],
      archived: Array.isArray(p.archived) ? p.archived : []
    }),
    uni: _objectSpread(_objectSpread(_objectSpread({}, INIT.uni), u), {}, {
      subjects: Array.isArray(u.subjects) ? u.subjects : INIT.uni.subjects,
      completedEvents: Array.isArray(u.completedEvents) ? u.completedEvents : [],
      subjectDefs: Array.isArray(u.subjectDefs) ? u.subjectDefs : [],
      typeDefs: Array.isArray(u.typeDefs) ? u.typeDefs : [],
      assessments: Array.isArray(u.assessments) && u.assessments.length > 0 ? reconcileAssessments(u.assessments, SYLLABUS_ASSESSMENTS) : SYLLABUS_ASSESSMENTS.map(function (a) {
        return _objectSpread({}, a);
      })
    }),
    shopping: Array.isArray(cloud.shopping) ? cloud.shopping : []
  });
}
// Returns true if `d` looks like a freshly-seeded state with no user-generated content.
// Used as a safety net to refuse Firestore writes that would wipe real cloud data.
// Add fields here if you introduce new user-generated arrays elsewhere in INIT.
function isLikelySeedState(d) {
  if (!d || _typeof(d) !== "object") return true;
  var n = function n(arr) {
    return Array.isArray(arr) ? arr.length : 0;
  };
  return n(d.personal && d.personal.tasks) === 0 && n(d.personal && d.personal.archived) === 0 && n(d.finance && d.finance.expenses) === 0 && n(d.finance && d.finance.recurringTemplates) === 0 && n(d.uni && d.uni.completedEvents) === 0 && n(d.uni && d.uni.subjects) === 0 && n(d.uni && d.uni.assessments) === 0 && n(d.shopping) === 0;
}
function localDateStr(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function todayStr() {
  return localDateStr(new Date());
}
function futureDateStr(n) {
  var d = new Date();
  d.setDate(d.getDate() + n);
  return localDateStr(d);
}
function weekMonday() {
  var n = new Date();
  var d = n.getDay();
  var off = d === 0 ? -6 : 1 - d;
  var m = new Date(n);
  m.setDate(n.getDate() + off);
  return localDateStr(m);
}
function daysBetween(s) {
  var d = new Date(s + 'T00:00:00');
  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((d - today) / 864e5);
}
function fmtDate(s) {
  if (!s) return "";
  return new Date(s).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short"
  });
}
function toMins(s) {
  var parts = (s || "0:00").split(":");
  return parseInt(parts[0]) * 60 + parseInt(parts[1] || 0);
}
function parseTimes(t) {
  if (!t) return {
    start: 480,
    end: 540
  };
  var norm = t.replace(/[–-]/g, "|");
  var parts = norm.split("|");
  return {
    start: toMins(parts[0].trim()),
    end: toMins(parts[1].trim())
  };
}
function getWeekDates(ref) {
  var now = ref || new Date();
  var dow = now.getDay();
  var off = dow === 0 ? -6 : 1 - dow;
  return DAYS.map(function (_, i) {
    var d = new Date(now);
    d.setDate(now.getDate() + off + i);
    return d;
  });
}
function dStr(d) {
  return localDateStr(d);
}
function taskUrg(t) {
  if (t.done) return "done";
  var od = t.due ? daysBetween(t.due) * -1 : 0;
  var ref = t.editedAt || t.addedAt || todayStr();
  var age = Math.floor((new Date() - new Date(ref)) / 864e5);
  if (od > 7) return "red";
  if (od > 3) return "yellow";
  if (od > 0) return "orange";
  if (age > 7) return "yellow";
  return t.priority === "urgent" ? "urgent" : "normal";
}
var TUC = {
  red: T.danger,
  yellow: T.warn,
  orange: T.orange,
  urgent: T.danger,
  normal: T.text2,
  done: T.success
};
function taskLabel(t) {
  if (t.done) return "done";
  var od = t.due ? daysBetween(t.due) * -1 : 0;
  var ref = t.editedAt || t.addedAt || todayStr();
  var age = Math.floor((new Date() - new Date(ref)) / 864e5);
  if (od > 0) return od + "d overdue";
  if (age > 7) return "untouched " + age + "d";
  if (t.due) return "due " + fmtDate(t.due);
  return "";
}

// ── Assessment detection (module-level so generateCheckinFallback can use it) ─
var DEFINITE_ASSESS_MARKERS = ["🔴", "🔵", "SUPERVISED ASSESSMENT", "assessment due", "submission due", "submit by", "due date", "AT1 due", "AT2 due", "AT3 due", "AT4 due", "AT5 due"];
var ASSESS_KEYWORDS = ["AT1", "AT2", "AT3", "AT4", "AT5", "exam", "final exam", "quiz", "mid-sem", "midsem", "submission", "assignment", "due", "assessment", "supervised", "test", "prac exam", "lab exam"];
function isWeeklyClass(title) {
  return /^Wk\s*\d/i.test(title) || /^Week\s*\d/i.test(title) || /^Lecture/i.test(title) || /^Tutorial/i.test(title) || /^Lab\s/i.test(title) || /^Seminar/i.test(title) || /^Workshop/i.test(title);
}
function isAssessmentEvent(ev) {
  var title = ev.title || "";
  if (isWeeklyClass(title)) return false;
  var desc = ev.description || "";
  var combined = title + " " + desc;
  var combinedLower = combined.toLowerCase();
  // Definite markers (emoji + key phrases) — checked case-sensitively for emoji support
  if (DEFINITE_ASSESS_MARKERS.some(function (m) {
    return combined.includes(m);
  })) return true;
  // Keyword list — checked in combined title+description
  if (ASSESS_KEYWORDS.some(function (k) {
    return combinedLower.includes(k.toLowerCase());
  })) return true;
  return false;
}
function dedupeEvents(evs) {
  var seen = new Map();
  var sorted = evs.slice().sort(function (a, b) {
    var aP = (a._email || "").includes("jaydenpineda30") ? 0 : 1;
    var bP = (b._email || "").includes("jaydenpineda30") ? 0 : 1;
    return aP - bP;
  });
  for (var i = 0; i < sorted.length; i++) {
    var ev = sorted[i];
    var key = (ev.title || "") + "||" + (ev.date || "") + "||" + (ev.time || "");
    if (!seen.has(key)) seen.set(key, ev);
  }
  return Array.from(seen.values());
}
function renderMd(text) {
  if (!text) return null;
  var lines = text.split('\n');
  var elements = [];
  var listItems = [];
  function flushList() {
    if (listItems.length > 0) {
      elements.push( /*#__PURE__*/React.createElement("ul", {
        key: 'ul' + elements.length,
        style: {
          margin: '4px 0 4px 4px',
          paddingLeft: 14
        }
      }, listItems));
      listItems = [];
    }
  }
  lines.forEach(function (line, i) {
    var trimmed = line.trim();
    if (!trimmed) {
      flushList();
      return;
    }
    var isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ');
    var content = isBullet ? trimmed.slice(2) : trimmed;
    var boldParts = content.split(/\*\*(.*?)\*\*/);
    var inline = [];
    boldParts.forEach(function (p, j) {
      if (j % 2 === 1) {
        inline.push( /*#__PURE__*/React.createElement("strong", {
          key: 'b' + i + '_' + j
        }, p));
        return;
      }
      var wlParts = p.split(/\[\[([^\]]+)\]\]/);
      wlParts.forEach(function (wp, k) {
        if (k % 2 === 1) {
          inline.push( /*#__PURE__*/React.createElement("span", {
            key: 'w' + i + '_' + j + '_' + k,
            style: {
              color: '#FF9FFC',
              background: 'rgba(255,159,252,0.10)',
              padding: '1px 6px',
              borderRadius: 4,
              fontWeight: 500,
              fontSize: '0.96em'
            }
          }, wp));
        } else if (wp) {
          inline.push(wp);
        }
      });
    });
    if (isBullet) {
      listItems.push( /*#__PURE__*/React.createElement("li", {
        key: i,
        style: {
          marginBottom: 1
        }
      }, inline));
    } else {
      flushList();
      elements.push( /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          marginBottom: 2
        }
      }, inline));
    }
  });
  flushList();
  return elements;
}
function useIsMob() {
  var _useState = useState(typeof window !== "undefined" && window.innerWidth < 768),
    _useState2 = _slicedToArray(_useState, 2),
    m = _useState2[0],
    setM = _useState2[1];
  useEffect(function () {
    function h() {
      setM(window.innerWidth < 768);
    }
    window.addEventListener("resize", h);
    return function () {
      window.removeEventListener("resize", h);
    };
  }, []);
  return m;
}

// ── Weather widget ────────────────────────────────────────────────────────────
// WX_MAP, WX_DAYS → data.js
var WX_STALE = 30 * 60 * 1000;
var WX_URL = "https://api.open-meteo.com/v1/forecast?latitude=-37.8136&longitude=144.9631&current=temperature_2m,apparent_temperature,weather_code,precipitation_probability,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max&timezone=Australia/Melbourne&forecast_days=8";
function wxOpenDB() {
  return new Promise(function (res, rej) {
    var r = indexedDB.open("dash_weather", 1);
    r.onupgradeneeded = function (e) {
      var db = e.target.result;
      if (!db.objectStoreNames.contains("c")) db.createObjectStore("c", {
        keyPath: "k"
      });
    };
    r.onsuccess = function (e) {
      res(e.target.result);
    };
    r.onerror = function () {
      rej(r.error);
    };
  });
}
function wxGet(db) {
  return new Promise(function (res) {
    var r = db.transaction("c", "readonly").objectStore("c").get("wx");
    r.onsuccess = function () {
      res(r.result || null);
    };
    r.onerror = function () {
      res(null);
    };
  });
}
function wxPut(db, payload) {
  return new Promise(function (res) {
    var tx = db.transaction("c", "readwrite");
    tx.objectStore("c").put(_objectSpread({
      k: "wx"
    }, payload));
    tx.oncomplete = res;
    tx.onerror = res;
  });
}
function WeatherWidget(props) {
  var mob = props.mob || false;
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    wx = _useState4[0],
    setWx = _useState4[1];
  var _useState5 = useState("loading"),
    _useState6 = _slicedToArray(_useState5, 2),
    status = _useState6[0],
    setStatus = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    open = _useState8[0],
    setOpen = _useState8[1];
  var _useState9 = useState(null),
    _useState10 = _slicedToArray(_useState9, 2),
    selDay = _useState10[0],
    setSelDay = _useState10[1];
  function load() {
    return _load.apply(this, arguments);
  }
  function _load() {
    _load = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var db, cached, stale, resp, json, c, pad, now, curKey, hStart, hourly, daily, fresh;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _context.next = 3;
            return wxOpenDB();
          case 3:
            db = _context.sent;
            _context.next = 6;
            return wxGet(db);
          case 6:
            cached = _context.sent;
            stale = !cached || !cached.current || Date.now() - cached.fetchedAt > WX_STALE;
            if (cached && cached.current) setWx(cached);
            if (navigator.onLine) {
              _context.next = 12;
              break;
            }
            setStatus(cached && cached.current ? "offline" : "error");
            return _context.abrupt("return");
          case 12:
            if (!stale) {
              _context.next = 43;
              break;
            }
            _context.prev = 13;
            _context.next = 16;
            return fetch(WX_URL);
          case 16:
            resp = _context.sent;
            if (resp.ok) {
              _context.next = 19;
              break;
            }
            throw new Error("HTTP " + resp.status);
          case 19:
            _context.next = 21;
            return resp.json();
          case 21:
            json = _context.sent;
            c = json.current;
            pad = function pad(n) {
              return String(n).padStart(2, "0");
            };
            now = new Date();
            curKey = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()) + "T" + pad(now.getHours()) + ":00";
            hStart = json.hourly.time.indexOf(curKey);
            if (hStart < 0) hStart = 0;
            hourly = json.hourly.time.slice(hStart, hStart + 25).map(function (t, i) {
              return {
                time: t,
                temp: Math.round(json.hourly.temperature_2m[hStart + i]),
                code: json.hourly.weather_code[hStart + i] || 0,
                rain: json.hourly.precipitation_probability[hStart + i] || 0
              };
            });
            daily = json.daily.time.map(function (date, i) {
              return {
                date: date,
                high: Math.round(json.daily.temperature_2m_max[i]),
                low: Math.round(json.daily.temperature_2m_min[i]),
                code: json.daily.weather_code[i] || 0,
                rain: json.daily.precipitation_probability_max[i] || 0
              };
            });
            fresh = {
              current: {
                temp: Math.round(c.temperature_2m),
                feelsLike: Math.round(c.apparent_temperature),
                code: c.weather_code,
                rain: c.precipitation_probability || 0,
                humidity: c.relative_humidity_2m,
                wind: Math.round(c.wind_speed_10m)
              },
              hourly: hourly,
              daily: daily,
              fetchedAt: Date.now()
            };
            _context.next = 33;
            return wxPut(db, fresh);
          case 33:
            setWx(fresh);
            setStatus("ok");
            _context.next = 41;
            break;
          case 37:
            _context.prev = 37;
            _context.t0 = _context["catch"](13);
            if (window.ErrorHandler) ErrorHandler.log("Weather fetch failed: " + _context.t0.message, "error", "weather");
            setStatus(cached && cached.current ? "offline" : "error");
          case 41:
            _context.next = 44;
            break;
          case 43:
            setStatus("ok");
          case 44:
            _context.next = 50;
            break;
          case 46:
            _context.prev = 46;
            _context.t1 = _context["catch"](0);
            if (window.ErrorHandler) ErrorHandler.log("WeatherWidget error: " + _context.t1.message, "error", "weather");
            setStatus("error");
          case 50:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[0, 46], [13, 37]]);
    }));
    return _load.apply(this, arguments);
  }
  useEffect(function () {
    load();
    var timer = setInterval(load, WX_STALE);
    window.addEventListener("online", load);
    return function () {
      clearInterval(timer);
      window.removeEventListener("online", load);
    };
  }, []);
  var cur = wx && wx.current;
  var desc = cur ? WX_MAP[cur.code] || "Unknown" : "--";
  var ageMin = wx ? Math.floor((Date.now() - wx.fetchedAt) / 60000) : null;
  var ageStr = ageMin === null ? null : ageMin < 2 ? "just now" : ageMin < 60 ? ageMin + "m ago" : Math.floor(ageMin / 60) + "h ago";
  function fmtHour(t) {
    var h = parseInt((t || "T0").split("T")[1]);
    return h === 0 ? "12am" : h < 12 ? h + "am" : h === 12 ? "12pm" : h - 12 + "pm";
  }
  function fmtDayLabel(dateStr, i) {
    if (i === 0) return "Today";
    if (i === 1) return "Tomorrow";
    var d = new Date(dateStr + "T00:00");
    return WX_DAYS[d.getDay()];
  }
  function fmtFullDate(dateStr) {
    var d = new Date(dateStr + "T00:00");
    return WX_DAYS[d.getDay()] + " " + d.getDate() + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: {
      background: cardBg,
      backdropFilter: "blur(24px) saturate(1.4)",
      WebkitBackdropFilter: "blur(24px) saturate(1.4)",
      border: "1px solid rgba(255,255,255,0.10)",
      borderRadius: 16,
      padding: "14px 16px",
      boxShadow: cardShadow
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: T.text3
    }
  }, "Melbourne"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, status === "offline" && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      padding: "1px 6px",
      borderRadius: 99,
      background: T.warnBg,
      color: T.warn
    }
  }, "cached"), status === "loading" && !wx && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.text3
    }
  }, "loading..."), /*#__PURE__*/React.createElement("button", {
    style: editPill,
    onClick: function onClick() {
      trk("weather.refresh");
      setOpen(true);
    }
  }, "Forecast \u2192"))), status === "error" && !cur ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text3,
      padding: "8px 0"
    }
  }, "Weather unavailable") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#aebfe0",
      display: "flex",
      alignItems: "center"
    }
  }, cur ? wxGlyph(cur.code, 40) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 26,
      color: T.text3
    }
  }, "--")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      color: T.text,
      lineHeight: 1
    }
  }, cur ? cur.temp + "°" : "--"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginTop: 3
    }
  }, desc))), cur && cur.rain > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.warn,
      marginTop: 6
    }
  }, cur.rain, "% rain"), ageStr && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.text3,
      marginTop: 6
    }
  }, "Updated ", ageStr))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(5,7,26,0.9)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      zIndex: 300,
      overflowY: "auto",
      padding: mob ? "0" : "20px"
    },
    onClick: function onClick() {
      setOpen(false);
      setSelDay(null);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 700,
      margin: mob ? "56px auto 0" : "24px auto",
      background: "rgba(11,14,40,0.99)",
      borderRadius: mob ? "16px 16px 0 0" : "20px",
      border: "0.5px solid rgba(255,159,252,0.3)",
      boxShadow: "0 20px 60px rgba(0,0,0,0.85)",
      overflow: "hidden",
      minHeight: mob ? "calc(100vh - 56px)" : "auto"
    },
    onClick: function onClick(e) {
      e.stopPropagation();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 22px 0"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: T.text
    }
  }, "Melbourne"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text3,
      marginTop: 1
    }
  }, "Victoria, Australia", ageStr ? " · Updated " + ageStr : "")), /*#__PURE__*/React.createElement("button", {
    style: {
      background: "rgba(255,255,255,0.07)",
      border: "0.5px solid " + T.border,
      borderRadius: 8,
      color: T.text2,
      cursor: "pointer",
      fontSize: 15,
      padding: "5px 11px",
      lineHeight: 1
    },
    onClick: function onClick() {
      setOpen(false);
      setSelDay(null);
    }
  }, "\u2715")), cur && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 22px 20px",
      borderBottom: "0.5px solid " + T.border
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 18,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#aebfe0",
      display: "flex",
      alignItems: "flex-end"
    }
  }, cur && wxGlyph(cur.code, 72)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 60,
      fontWeight: 800,
      color: T.text,
      lineHeight: 1,
      letterSpacing: "-2px"
    }
  }, cur.temp, "\xB0"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      color: T.text2,
      marginTop: 6
    }
  }, desc), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text3,
      marginTop: 3
    }
  }, "Feels like ", cur.feelsLike, "\xB0C"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 10
    }
  }, [["droplet", "Humidity", cur.humidity + "%"], ["wind", "Wind", cur.wind + " km/h"], ["cloudrain", "Rain chance", cur.rain + "%"]].map(function (row) {
    return /*#__PURE__*/React.createElement("div", {
      key: row[1],
      style: {
        background: "rgba(255,255,255,0.04)",
        borderRadius: 12,
        padding: "12px 14px",
        border: "0.5px solid " + T.border,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#aebfe0",
        display: "flex",
        justifyContent: "center",
        marginBottom: 5
      }
    }, /*#__PURE__*/React.createElement(UIcon, {
      name: row[0],
      size: 22
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: T.text3,
        marginBottom: 3
      }
    }, row[1]), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 700,
        color: T.text
      }
    }, row[2]));
  }))), wx && wx.hourly && wx.hourly.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 22px 20px",
      borderBottom: "0.5px solid " + T.border
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: T.text2,
      marginBottom: 12,
      letterSpacing: 0.3
    }
  }, "24-hour forecast"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      overflowX: "auto",
      paddingBottom: 4
    }
  }, wx.hourly.map(function (h, i) {
    var isNow = i === 0;
    return /*#__PURE__*/React.createElement("div", {
      key: h.time,
      style: {
        flexShrink: 0,
        textAlign: "center",
        padding: "12px 8px",
        borderRadius: 12,
        background: isNow ? "rgba(255,159,252,0.18)" : "rgba(255,255,255,0.03)",
        border: "0.5px solid " + (isNow ? T.accent + "" : T.border),
        minWidth: 64,
        position: "relative"
      }
    }, isNow && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 24,
        height: 2,
        borderRadius: 1,
        background: T.accent
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: isNow ? T.accent : T.text3,
        fontWeight: isNow ? 700 : 400,
        marginBottom: 6
      }
    }, isNow ? "Now" : fmtHour(h.time)), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#aebfe0",
        display: "flex",
        justifyContent: "center",
        marginBottom: 6
      }
    }, wxGlyph(h.code, 24)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 700,
        color: T.text
      }
    }, h.temp, "\xB0"), h.rain > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: T.warn,
        marginTop: 4,
        fontWeight: 600
      }
    }, h.rain, "%"));
  }))), wx && wx.daily && wx.daily.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 22px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: T.text2,
      marginBottom: 12,
      letterSpacing: 0.3
    }
  }, "7-day forecast"), wx.daily.slice(0, 7).map(function (d, i) {
    var dDesc = WX_MAP[d.code] || "Unknown";
    var isSel = selDay === i;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: d.date
    }, /*#__PURE__*/React.createElement("div", {
      onClick: function onClick() {
        setSelDay(isSel ? null : i);
      },
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 14px",
        borderRadius: 12,
        background: isSel ? "rgba(255,159,252,0.1)" : "rgba(255,255,255,0.02)",
        border: "0.5px solid " + (isSel ? T.accent : T.border),
        cursor: "pointer",
        marginBottom: 6,
        transition: "background 0.12s,border 0.12s"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 80,
        fontSize: 13,
        fontWeight: i === 0 ? 700 : 400,
        color: i === 0 ? T.accent : T.text
      }
    }, fmtDayLabel(d.date, i)), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#aebfe0",
        display: "flex",
        flexShrink: 0
      }
    }, wxGlyph(d.code, 24)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        fontSize: 12,
        color: T.text2
      }
    }, dDesc), d.rain > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.warn,
        fontWeight: 600,
        minWidth: 34,
        textAlign: "right"
      }
    }, d.rain, "%"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        alignItems: "center",
        minWidth: 70,
        justifyContent: "flex-end"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: T.text
      }
    }, d.high, "\xB0"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: T.text3
      }
    }, d.low, "\xB0")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: T.text3,
        marginLeft: 2
      }
    }, isSel ? "▴" : "▾")), isSel && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "14px 16px",
        marginBottom: 6,
        borderRadius: 10,
        background: "rgba(255,159,252,0.06)",
        border: "0.5px solid rgba(255,159,252,0.2)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: T.text,
        marginBottom: 10
      }
    }, fmtFullDate(d.date)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 8
      }
    }, [["thermometer", "High", d.high + "°C"], ["thermometer", "Low", d.low + "°C"], ["cloudrain", "Rain", d.rain + "%"]].map(function (row) {
      return /*#__PURE__*/React.createElement("div", {
        key: row[1],
        style: {
          background: "rgba(255,255,255,0.04)",
          borderRadius: 8,
          padding: "10px 12px",
          border: "0.5px solid " + T.border,
          textAlign: "center"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          color: "#aebfe0",
          display: "flex",
          justifyContent: "center",
          marginBottom: 4
        }
      }, /*#__PURE__*/React.createElement(UIcon, {
        name: row[0],
        size: 18
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 9,
          color: T.text3,
          marginBottom: 2
        }
      }, row[1]), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14,
          fontWeight: 700,
          color: T.text
        }
      }, row[2]));
    }))));
  })))));
}
function FinanceSection(_ref) {
  var data = _ref.data,
    onUpdate = _ref.onUpdate,
    mob = _ref.mob;
  mob = mob || false;
  var _useState11 = useState(todayStr().slice(0, 7)),
    _useState12 = _slicedToArray(_useState11, 2),
    month = _useState12[0],
    setMonth = _useState12[1];
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    editExpId = _useState14[0],
    setEditExpId = _useState14[1];
  var _useState15 = useState({
      name: "",
      amount: "",
      cat: "Other"
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    editExpForm = _useState16[0],
    setEditExpForm = _useState16[1];
  var _useState17 = useState(false),
    _useState18 = _slicedToArray(_useState17, 2),
    editSrc = _useState18[0],
    setEditSrc = _useState18[1];
  var _useState19 = useState(null),
    _useState20 = _slicedToArray(_useState19, 2),
    editRecId = _useState20[0],
    setEditRecId = _useState20[1];
  var _useState21 = useState({
      name: "",
      amount: "",
      cat: "Bills",
      dueDay: ""
    }),
    _useState22 = _slicedToArray(_useState21, 2),
    editRecForm = _useState22[0],
    setEditRecForm = _useState22[1];
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    showAddForm = _useState24[0],
    setShowAddForm = _useState24[1];
  var _useState25 = useState({
      name: "",
      amount: "",
      cat: "Other",
      repeats: false,
      dueDay: ""
    }),
    _useState26 = _slicedToArray(_useState25, 2),
    addForm = _useState26[0],
    setAddForm = _useState26[1];
  var _useState27 = useState(false),
    _useState28 = _slicedToArray(_useState27, 2),
    showDetails = _useState28[0],
    setShowDetails = _useState28[1];
  var fBtnP = _objectSpread({}, btnGlassP);
  var fInp = {
    width: "100%",
    padding: "7px 10px",
    borderRadius: 8,
    border: "0.5px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.05)",
    color: T.text,
    fontSize: 12,
    boxSizing: "border-box"
  };
  function fCard(ex) {
    return _objectSpread({
      position: "relative",
      background: cardBg,
      backdropFilter: "blur(24px) saturate(1.4)",
      WebkitBackdropFilter: "blur(24px) saturate(1.4)",
      border: "1px solid rgba(255,255,255,0.10)",
      borderRadius: 20,
      padding: "18px 20px",
      marginBottom: 12,
      boxShadow: cardShadow
    }, ex || {});
  }
  var fGlassMini = {
    background: cardBg,
    backdropFilter: "blur(24px) saturate(1.4)",
    WebkitBackdropFilter: "blur(24px) saturate(1.4)",
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: 14,
    boxShadow: cardShadowSoft
  };
  var fStatLabel = {
    fontSize: 10,
    fontWeight: 600,
    color: "#8f97a6",
    textTransform: "uppercase",
    letterSpacing: "0.05em"
  };
  var fST = {
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 0,
    color: "#cdd5e2",
    letterSpacing: "-0.01em"
  };
  function fmtNum(n) {
    return n.toLocaleString("en-AU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }
  function fmtRound(n) {
    return Math.round(n).toLocaleString("en-AU");
  }
  var CATS = ["Bills", "Food", "Fun", "Other"];
  var CAT_COL = {
    Bills: T.accent,
    Food: T.success,
    Fun: "#b3acff",
    Other: T.warn
  };
  var sources = Array.isArray(data.sources) && data.sources.length ? data.sources : [{
    id: 1,
    name: "Casual role",
    amount: 0
  }];
  // One source is "main" — its rate drives the savings-goal shifts maths.
  var mainSourceId = data.mainSourceId !== undefined && sources.some(function (s) {
    return s.id === data.mainSourceId;
  }) ? data.mainSourceId : sources[0] && sources[0].id;
  // Falls back to the legacy single finance.hourlyRate for data saved before per-source rates.
  function srcRate(s) {
    return Number(s.rate !== undefined ? s.rate : s.id === mainSourceId ? data.hourlyRate || 0 : 0) || 0;
  }
  var monthlyIncome = data.monthlyIncome || {};
  var allExpenses = data.expenses || [];
  var recurringTemplates = data.recurringTemplates || [];
  var monthlyRecurringOverrides = data.monthlyRecurringOverrides || {};
  var monthOverrides = monthlyRecurringOverrides[month] || {};
  var recurringThisMonth = recurringTemplates.filter(function (t) {
    return !(monthOverrides[t.id] && monthOverrides[t.id].excluded);
  }).map(function (t) {
    var ov = monthOverrides[t.id];
    return _objectSpread(_objectSpread({}, t), {}, {
      amount: ov && ov.amount !== undefined ? ov.amount : t.amount,
      isRecurring: true
    });
  });
  var skippedThisMonth = recurringTemplates.filter(function (t) {
    return monthOverrides[t.id] && monthOverrides[t.id].excluded;
  });
  var oneOffThisMonth = allExpenses.filter(function (e) {
    return e.month === month;
  });
  var allThisMonth = recurringThisMonth.concat(oneOffThisMonth);
  var srcAmounts = monthlyIncome[month] || {};
  var mainSource = sources.filter(function (s) {
    return s.id === mainSourceId;
  })[0];
  var hourlyRate = mainSource ? srcRate(mainSource) : 0;
  var totalIncome = sources.reduce(function (a, s) {
    var amt = srcAmounts[s.id] !== undefined ? Number(srcAmounts[s.id]) : Number(s.amount) || 0;
    return a + amt;
  }, 0);
  var totalExpenses = allThisMonth.reduce(function (a, e) {
    return a + Number(e.amount);
  }, 0);
  var net = totalIncome - totalExpenses;
  function updateSourceRate(id, val) {
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      sources: sources.map(function (s) {
        return s.id === id ? _objectSpread(_objectSpread({}, s), {}, {
          rate: Number(val) || 0
        }) : s;
      })
    }));
  }
  function setMainSource(id) {
    trk("finance.source_main");
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      mainSourceId: id
    }));
  }
  function addSource() {
    trk("finance.source_add");
    var nid = Date.now();
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      sources: sources.concat([{
        id: nid,
        name: "",
        amount: 0,
        rate: 0
      }])
    }));
  }
  function deleteSource(id) {
    if (sources.length <= 1) return; // always keep at least one
    trk("finance.source_delete");
    var next = sources.filter(function (s) {
      return s.id !== id;
    });
    // Drop this source's per-month income entries so deleted roles stop counting.
    var mi = {};
    Object.keys(monthlyIncome).forEach(function (m) {
      var row = _objectSpread({}, monthlyIncome[m]);
      delete row[id];
      mi[m] = row;
    });
    var patch = _objectSpread(_objectSpread({}, data), {}, {
      sources: next,
      monthlyIncome: mi
    });
    if (mainSourceId === id) patch.mainSourceId = next[0].id;
    onUpdate(patch);
  }
  var billsRecurring = recurringThisMonth.filter(function (e) {
    return e.cat === "Bills";
  });
  var billsMonthlyTotal = billsRecurring.reduce(function (a, e) {
    return a + Number(e.amount);
  }, 0);
  var weeklyBills = billsMonthlyTotal * 12 / 52;
  var oneOffTotal = oneOffThisMonth.reduce(function (a, e) {
    return a + Number(e.amount);
  }, 0);
  var disposableBudget = totalIncome - billsMonthlyTotal;
  var _sgCommit = function () {
    var _sg = data.savingsGoal || {};
    var _t = Number(_sg.target) || 0;
    var _c = Number(_sg.current) || 0;
    var _r = Math.max(0, _t - _c);
    var _dl = _sg.deadline || "";
    if (!_dl || !_t) return 0;
    var fp = month.split("-").map(Number);
    var tp = _dl.split("-").map(Number);
    var ml = Math.max(0, (tp[0] - fp[0]) * 12 + (tp[1] - fp[1]));
    return ml > 0 ? _r / ml : 0;
  }();
  var disposableLeft = disposableBudget - oneOffTotal - _sgCommit;
  var weeklyDisposable = disposableLeft / 4.33;
  function shiftMonth(n) {
    var d = new Date(month + "-15");
    d.setMonth(d.getMonth() + n);
    return d.toISOString().slice(0, 7);
  }
  function fmtM(m) {
    return new Date(m + "-15").toLocaleDateString("en-AU", {
      month: "long",
      year: "numeric"
    });
  }
  function totalForMonth(m) {
    var mo = monthlyRecurringOverrides[m] || {};
    var rec = recurringTemplates.filter(function (t) {
      return !(mo[t.id] && mo[t.id].excluded);
    }).reduce(function (a, t) {
      return a + Number(mo[t.id] && mo[t.id].amount !== undefined ? mo[t.id].amount : t.amount);
    }, 0);
    var oo = allExpenses.filter(function (e) {
      return e.month === m;
    }).reduce(function (a, e) {
      return a + Number(e.amount);
    }, 0);
    return rec + oo;
  }
  function avgExp() {
    var past = [-3, -2, -1].map(function (o) {
      return totalForMonth(shiftMonth(o));
    });
    var nz = past.filter(function (v) {
      return v > 0;
    });
    return nz.length > 0 ? nz.reduce(function (a, b) {
      return a + b;
    }, 0) / nz.length : totalExpenses;
  }
  var avgE = avgExp();
  var forecast = [1, 2, 3, 4, 5, 6].map(function (i) {
    var m = shiftMonth(i);
    return {
      month: m,
      income: totalIncome,
      expenses: avgE,
      net: totalIncome - avgE
    };
  });
  var curDate = new Date(month + "-15");
  var futureMonthsInYear = 11 - curDate.getMonth();
  function removeOneOff(id) {
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      expenses: allExpenses.filter(function (e) {
        return e.id !== id;
      })
    }));
  }
  function saveEditExp() {
    if (!editExpForm.name || !editExpForm.amount) return;
    trk("finance.expense_edit");
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      expenses: allExpenses.map(function (e) {
        return e.id === editExpId ? _objectSpread(_objectSpread({}, e), {}, {
          name: editExpForm.name,
          amount: Number(editExpForm.amount),
          cat: editExpForm.cat
        }) : e;
      })
    }));
    setEditExpId(null);
  }
  function skipRecurring(tId) {
    var mo = _objectSpread(_objectSpread({}, monthOverrides), {}, _defineProperty({}, tId, _objectSpread(_objectSpread({}, monthOverrides[tId] || {}), {}, {
      excluded: true
    })));
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      monthlyRecurringOverrides: _objectSpread(_objectSpread({}, monthlyRecurringOverrides), {}, _defineProperty({}, month, mo))
    }));
  }
  function restoreRecurring(tId) {
    var mo = _objectSpread({}, monthOverrides);
    if (mo[tId]) {
      var n = _objectSpread({}, mo[tId]);
      delete n.excluded;
      mo[tId] = n;
    }
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      monthlyRecurringOverrides: _objectSpread(_objectSpread({}, monthlyRecurringOverrides), {}, _defineProperty({}, month, mo))
    }));
  }
  function deleteTemplate(tId) {
    if (editRecId === tId) setEditRecId(null);
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      recurringTemplates: recurringTemplates.filter(function (t) {
        return t.id !== tId;
      })
    }));
  }
  function saveEditRec() {
    if (!editRecForm.name || !editRecForm.amount) return;
    trk("finance.recurring_edit");
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      recurringTemplates: recurringTemplates.map(function (t) {
        return t.id === editRecId ? _objectSpread(_objectSpread({}, t), {}, {
          name: editRecForm.name,
          amount: Number(editRecForm.amount),
          cat: editRecForm.cat,
          dueDay: Number(editRecForm.dueDay) || null
        }) : t;
      })
    }));
    setEditRecId(null);
  }
  // Unified add — one form for both one-off transactions and recurring bills,
  // toggled via addForm.repeats. Replaces the old separate addExpense/addRecurring
  // forms (one always-visible, one hidden behind a "Manage" toggle).
  function submitAdd() {
    if (addForm.repeats) {
      if (window.DataValidator) {
        var r = DataValidator.validate("financeEntry", {
          amount: Number(addForm.amount),
          category: addForm.cat || "Bills",
          date: month + "-01"
        });
        if (!r.valid) {
          if (window.showToast) showToast(r.firstError);
          return;
        }
      } else if (!addForm.name || !addForm.amount) return;
      onUpdate(_objectSpread(_objectSpread({}, data), {}, {
        recurringTemplates: recurringTemplates.concat([{
          id: "r" + Date.now(),
          name: addForm.name,
          amount: Number(addForm.amount),
          cat: addForm.cat,
          dueDay: Number(addForm.dueDay) || null
        }])
      }));
      if (window.showToast) showToast("Recurring bill added!", "success");
    } else {
      if (window.DataValidator) {
        var _r2 = DataValidator.validate("financeEntry", {
          amount: Number(addForm.amount),
          category: addForm.cat || "Other",
          date: month + "-01"
        });
        if (!_r2.valid) {
          if (window.showToast) showToast(_r2.firstError);
          return;
        }
      } else if (!addForm.name || !addForm.amount) return;
      trk("finance.expense_add");
      onUpdate(_objectSpread(_objectSpread({}, data), {}, {
        expenses: allExpenses.concat([{
          id: Date.now(),
          name: addForm.name,
          amount: Number(addForm.amount),
          cat: addForm.cat,
          month: month
        }])
      }));
      if (window.showToast) showToast("Expense added!", "success");
    }
    setAddForm({
      name: "",
      amount: "",
      cat: "Other",
      repeats: false,
      dueDay: ""
    });
    setShowAddForm(false);
  }
  function updateSourceIncome(srcId, val) {
    var mi = _objectSpread(_objectSpread({}, monthlyIncome), {}, _defineProperty({}, month, _objectSpread(_objectSpread({}, monthlyIncome[month] || {}), {}, _defineProperty({}, srcId, Number(val)))));
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      monthlyIncome: mi
    }));
  }
  function updateSourceName(id, val) {
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      sources: sources.map(function (s) {
        return s.id === id ? _objectSpread(_objectSpread({}, s), {}, {
          name: val
        }) : s;
      })
    }));
  }
  function updateBudget(val) {
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      monthlyBudget: Number(val)
    }));
  }
  function updateDueDay(tId, val) {
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      recurringTemplates: recurringTemplates.map(function (t) {
        return t.id === tId ? _objectSpread(_objectSpread({}, t), {}, {
          dueDay: Number(val) || null
        }) : t;
      })
    }));
  }
  function daysUntilDue(dueDay, monthStr) {
    if (!dueDay) return null;
    var td = new Date();
    var d = Number(dueDay);
    var pad = d < 10 ? "0" + d : String(d);
    var due = new Date(monthStr + "-" + pad + "T12:00:00");
    return Math.round((due - td) / 864e5);
  }
  function updateSavingsGoal(patch) {
    onUpdate(_objectSpread(_objectSpread({}, data), {}, {
      savingsGoal: _objectSpread(_objectSpread({}, data.savingsGoal || {}), patch)
    }));
  }
  var todayStr_ = todayStr();
  var isCurrentMonth = month === todayStr_.slice(0, 7);
  var daysInMonth = new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0).getDate();
  var daysElapsed = Math.max(1, isCurrentMonth ? Number(todayStr_.slice(8, 10)) : daysInMonth);
  var dailyRate = totalExpenses / daysElapsed;
  var projectedMonthly = dailyRate * daysInMonth;
  var burnDiff = projectedMonthly - totalIncome;
  var sg = data.savingsGoal || {};
  var sgTarget = Number(sg.target) || 0;
  var sgCurrent = Number(sg.current) || 0;
  var sgDeadline = sg.deadline || "";
  var sgRemaining = Math.max(0, sgTarget - sgCurrent);
  function monthsDiff(from, to) {
    if (!to) return 0;
    var fp = from.split("-").map(Number);
    var tp = to.split("-").map(Number);
    return Math.max(0, (tp[0] - fp[0]) * 12 + (tp[1] - fp[1]));
  }
  var sgMonthsLeft = monthsDiff(month, sgDeadline);
  var sgPerMonth = sgMonthsLeft > 0 ? sgRemaining / sgMonthsLeft : null;
  var sgShiftsNeeded = sgPerMonth && hourlyRate > 0 ? Math.ceil(sgPerMonth / (hourlyRate * 6)) : null;
  var sgProgress = sgTarget > 0 ? Math.min(100, Math.round(sgCurrent / sgTarget * 100)) : 0;
  // One-time migration: legacy "Addiction" category (carried over from Jayden's own
  // setup) becomes "Other". Runs only when a stale entry is actually found.
  useEffect(function () {
    var hasStale = allExpenses.some(function (e) {
      return e.cat === "Addiction";
    }) || recurringTemplates.some(function (t) {
      return t.cat === "Addiction";
    });
    if (hasStale) {
      onUpdate(_objectSpread(_objectSpread({}, data), {}, {
        expenses: allExpenses.map(function (e) {
          return e.cat === "Addiction" ? _objectSpread(_objectSpread({}, e), {}, {
            cat: "Other"
          }) : e;
        }),
        recurringTemplates: recurringTemplates.map(function (t) {
          return t.cat === "Addiction" ? _objectSpread(_objectSpread({}, t), {}, {
            cat: "Other"
          }) : t;
        })
      }));
    }
  }, [allExpenses, recurringTemplates]);
  // Merged Bills & Expenses list — recurring bills (soonest due first), then
  // one-off transactions (most recent first).
  var sortedRows = recurringThisMonth.slice().sort(function (a, b) {
    return (a.dueDay || 99) - (b.dueDay || 99);
  }).concat(oneOffThisMonth.slice().sort(function (a, b) {
    return b.id - a.id;
  }));
  function renderExpenseRow(item) {
    var isRec = !!item.isRecurring;
    var editing = isRec ? editRecId === item.id : editExpId === item.id;
    if (editing && isRec) {
      return /*#__PURE__*/React.createElement("div", {
        key: item.id,
        style: mob ? {
          display: "flex",
          flexDirection: "column",
          gap: 6,
          marginBottom: 8,
          padding: "10px 12px",
          borderRadius: 8,
          background: T.bg3,
          border: "0.5px solid " + T.border
        } : {
          display: "grid",
          gridTemplateColumns: "1fr 90px 100px 50px 36px 36px 50px",
          gap: 5,
          marginBottom: 6,
          alignItems: "center"
        }
      }, /*#__PURE__*/React.createElement("input", {
        style: fInp,
        placeholder: "Name",
        value: editRecForm.name,
        onChange: function onChange(ev) {
          setEditRecForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              name: ev.target.value
            });
          });
        }
      }), /*#__PURE__*/React.createElement("input", {
        style: fInp,
        type: "number",
        step: "0.01",
        placeholder: "$/mo",
        value: editRecForm.amount,
        onChange: function onChange(ev) {
          setEditRecForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              amount: ev.target.value
            });
          });
        }
      }), /*#__PURE__*/React.createElement("select", {
        style: fInp,
        value: editRecForm.cat,
        onChange: function onChange(ev) {
          setEditRecForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              cat: ev.target.value
            });
          });
        }
      }, CATS.map(function (c) {
        return /*#__PURE__*/React.createElement("option", {
          key: c
        }, c);
      })), /*#__PURE__*/React.createElement("input", {
        style: fInp,
        type: "number",
        min: 1,
        max: 31,
        placeholder: "due day",
        value: editRecForm.dueDay || "",
        onChange: function onChange(ev) {
          setEditRecForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              dueDay: ev.target.value
            });
          });
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: mob ? {
          display: "flex",
          gap: 6
        } : {
          display: "contents"
        }
      }, /*#__PURE__*/React.createElement("button", {
        style: mob ? _objectSpread(_objectSpread({}, fBtnP), {}, {
          flex: 1
        }) : fBtnP,
        onClick: saveEditRec
      }, mob ? "Save ✓" : "✓"), /*#__PURE__*/React.createElement("button", {
        style: mob ? _objectSpread(_objectSpread({}, editPill), {}, {
          flex: 1,
          textAlign: "center"
        }) : editPill,
        onClick: function onClick() {
          setEditRecId(null);
        }
      }, mob ? "Cancel" : "✕"), /*#__PURE__*/React.createElement("button", {
        style: mob ? _objectSpread(_objectSpread({}, editPill), {}, {
          flex: 1,
          textAlign: "center",
          color: T.danger
        }) : _objectSpread(_objectSpread({}, editPill), {}, {
          color: T.danger
        }),
        onClick: function onClick() {
          deleteTemplate(item.id);
        }
      }, "Delete")));
    }
    if (editing) {
      return /*#__PURE__*/React.createElement("div", {
        key: item.id,
        style: mob ? {
          display: "flex",
          flexDirection: "column",
          gap: 8,
          marginBottom: 8,
          padding: "10px 12px",
          borderRadius: 8,
          background: T.bg3,
          border: "0.5px solid " + T.border
        } : {
          display: "grid",
          gridTemplateColumns: "1fr 90px 105px 44px 36px",
          gap: 5,
          marginBottom: 6,
          alignItems: "center"
        }
      }, /*#__PURE__*/React.createElement("input", {
        style: mob ? _objectSpread(_objectSpread({}, fInp), {}, {
          padding: "10px 12px",
          fontSize: 14
        }) : fInp,
        value: editExpForm.name,
        onChange: function onChange(ev) {
          setEditExpForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              name: ev.target.value
            });
          });
        }
      }), /*#__PURE__*/React.createElement("input", {
        style: mob ? _objectSpread(_objectSpread({}, fInp), {}, {
          padding: "10px 12px",
          fontSize: 14
        }) : fInp,
        type: "number",
        step: "0.01",
        value: editExpForm.amount,
        onChange: function onChange(ev) {
          setEditExpForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              amount: ev.target.value
            });
          });
        }
      }), /*#__PURE__*/React.createElement("select", {
        style: mob ? _objectSpread(_objectSpread({}, fInp), {}, {
          padding: "10px 12px",
          fontSize: 14
        }) : fInp,
        value: editExpForm.cat,
        onChange: function onChange(ev) {
          setEditExpForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              cat: ev.target.value
            });
          });
        }
      }, CATS.map(function (c) {
        return /*#__PURE__*/React.createElement("option", {
          key: c
        }, c);
      })), /*#__PURE__*/React.createElement("div", {
        style: mob ? {
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8
        } : {
          display: "contents"
        }
      }, /*#__PURE__*/React.createElement("button", {
        style: mob ? _objectSpread(_objectSpread({}, fBtnP), {}, {
          padding: "10px",
          fontSize: 14,
          borderRadius: 10
        }) : fBtnP,
        onClick: saveEditExp
      }, mob ? "Save ✓" : "✓"), /*#__PURE__*/React.createElement("button", {
        style: mob ? _objectSpread(_objectSpread({}, editPill), {}, {
          padding: "10px",
          fontSize: 14,
          borderRadius: 10,
          textAlign: "center"
        }) : editPill,
        onClick: function onClick() {
          setEditExpId(null);
        }
      }, mob ? "Cancel" : "✕")));
    }
    var dd = isRec ? daysUntilDue(item.dueDay, month) : null;
    var dueLbl = dd === null ? null : dd === 0 ? "due today" : dd < 0 ? Math.abs(dd) + "d ago" : "in " + dd + "d";
    var glow = isRec ? dd === null ? "none" : dd < 0 ? "0 0 12px rgba(255,107,107,0.35)" : dd <= 5 ? "0 0 8px rgba(255,209,102,0.28)" : "none" : "none";
    return /*#__PURE__*/React.createElement("div", {
      key: item.id || item.name,
      style: {
        position: "relative",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "9px 12px",
        paddingLeft: 14,
        borderRadius: 8,
        background: T.bg3,
        border: "0.5px solid " + T.border,
        boxShadow: glow,
        marginBottom: 6,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: 0,
        top: 6,
        bottom: 6,
        width: 2,
        borderRadius: 1,
        background: isRec ? dd !== null && dd < 0 ? T.danger : T.accent : T.warn,
        opacity: isRec ? dd !== null && dd <= 5 ? 1 : 0.6 : 0.6
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 600,
        color: T.text
      }
    }, item.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: CAT_COL[item.cat]
      }
    }, item.cat, isRec && dueLbl ? " · " + dueLbl : isRec && item.dueDay ? " · due " + item.dueDay + "th" : "")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 600,
        color: T.text
      }
    }, "\u2212$", fmtNum(Number(item.amount))), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        if (isRec) {
          var base = recurringTemplates.find(function (t) {
            return t.id === item.id;
          }) || item;
          setEditRecId(item.id);
          setEditRecForm({
            name: base.name,
            amount: base.amount,
            cat: base.cat,
            dueDay: base.dueDay || ""
          });
        } else {
          setEditExpId(item.id);
          setEditExpForm({
            name: item.name,
            amount: item.amount,
            cat: item.cat
          });
        }
      },
      style: {
        background: "none",
        border: "none",
        color: T.text3,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        padding: 2
      }
    }, /*#__PURE__*/React.createElement(UIcon, {
      name: "pencil",
      size: 13
    })), isRec ? /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        skipRecurring(item.id);
      },
      style: {
        background: "none",
        border: "none",
        color: T.text3,
        cursor: "pointer",
        fontSize: 10
      }
    }, "skip") : /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        removeOneOff(item.id);
      },
      style: {
        background: "none",
        border: "none",
        color: T.text3,
        cursor: "pointer",
        fontSize: 16,
        lineHeight: 1
      }
    }, "\xD7")));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 700
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: editPill,
    onClick: function onClick() {
      setEditRecId(null);
      setMonth(shiftMonth(-1));
    }
  }, "\u2190 prev"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: "center",
      fontSize: 15,
      fontWeight: 700,
      color: T.text
    }
  }, fmtM(month)), /*#__PURE__*/React.createElement("button", {
    style: editPill,
    onClick: function onClick() {
      setEditRecId(null);
      setMonth(shiftMonth(1));
    }
  }, "next \u2192")), function () {
    var leftThisMonth = net;
    var overBudget = isCurrentMonth && totalExpenses > 0 && projectedMonthly > totalIncome;
    var pctSpent = totalIncome > 0 ? Math.min(100, Math.round(totalExpenses / totalIncome * 100)) : 0;
    var pctMonthElapsed = Math.round(daysElapsed / daysInMonth * 100);
    var glowRgb = leftThisMonth < 0 ? "255,107,107" : overBudget ? "255,209,102" : "105,240,174";
    return /*#__PURE__*/React.createElement("div", {
      className: "card-rim",
      ref: glassAttach,
      style: _objectSpread(_objectSpread({}, fCard()), {}, {
        borderBottom: "1.5px solid rgba(" + glowRgb + ",0.45)",
        boxShadow: "inset 0 -10px 26px rgba(" + glowRgb + ",0.14)," + cardShadow
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontWeight: 600,
        color: T.text3,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        marginBottom: 4
      }
    }, "Paid this month"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 600,
        color: T.text2,
        marginBottom: 14
      }
    }, "$", fmtNum(totalIncome)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontWeight: 600,
        color: T.text3,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        marginBottom: 4
      }
    }, "Left to spend"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: mob ? 32 : 38,
        fontWeight: 600,
        letterSpacing: "-0.02em",
        color: T.text,
        lineHeight: 1.05,
        fontVariantNumeric: "tabular-nums",
        marginBottom: 6
      }
    }, leftThisMonth >= 0 ? "$" : "−$", fmtNum(Math.abs(leftThisMonth))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text3,
        marginBottom: 14
      }
    }, "$", fmtNum(totalExpenses), " spent across ", allThisMonth.length, " transaction", allThisMonth.length === 1 ? "" : "s", " this month"), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        borderRadius: 99,
        background: "rgba(255,255,255,0.06)",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "bar-reveal",
      style: {
        width: pctSpent + "%",
        height: "100%",
        borderRadius: 99,
        background: "linear-gradient(90deg," + T.accent + ",#bf10fe)",
        transition: "width 0.4s cubic-bezier(0.23,1,0.32,1)"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: T.text3
      }
    }, pctSpent, "% of pay spent"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: T.text3
      }
    }, pctMonthElapsed, "% of month elapsed")), overBudget && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        fontSize: 10,
        color: T.warn,
        fontWeight: 600
      }
    }, "\u25B2 On track to go $", fmtRound(burnDiff), " over by month end"));
  }(), /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: fCard()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: fST
  }, "Bills & Expenses"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: T.text3,
      marginTop: 3
    }
  }, fmtM(month))), /*#__PURE__*/React.createElement("button", {
    style: editPill,
    onClick: function onClick() {
      setShowAddForm(function (s) {
        return !s;
      });
    }
  }, showAddForm ? "Cancel" : "+ Add")), showAddForm && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "10px 12px",
      borderRadius: 8,
      background: T.bg3,
      border: "0.5px solid " + T.border,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: mob ? {
      display: "flex",
      flexDirection: "column",
      gap: 8
    } : {
      display: "grid",
      gridTemplateColumns: "1fr 90px 105px",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("input", {
    style: mob ? _objectSpread(_objectSpread({}, fInp), {}, {
      padding: "10px 12px",
      fontSize: 14
    }) : fInp,
    placeholder: "e.g. KFC Brimbank",
    value: addForm.name,
    onChange: function onChange(ev) {
      setAddForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          name: ev.target.value
        });
      });
    }
  }), /*#__PURE__*/React.createElement("input", {
    style: mob ? _objectSpread(_objectSpread({}, fInp), {}, {
      padding: "10px 12px",
      fontSize: 14
    }) : fInp,
    type: "number",
    step: "0.01",
    placeholder: "Amount $",
    value: addForm.amount,
    onChange: function onChange(ev) {
      setAddForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          amount: ev.target.value
        });
      });
    }
  }), /*#__PURE__*/React.createElement("select", {
    style: mob ? _objectSpread(_objectSpread({}, fInp), {}, {
      padding: "10px 12px",
      fontSize: 14
    }) : fInp,
    value: addForm.cat,
    onChange: function onChange(ev) {
      setAddForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          cat: ev.target.value
        });
      });
    }
  }, CATS.map(function (c) {
    return /*#__PURE__*/React.createElement("option", {
      key: c
    }, c);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginTop: 10,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: 12,
      color: T.text2,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: "addRepeats",
    checked: !addForm.repeats,
    onChange: function onChange() {
      setAddForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          repeats: false
        });
      });
    }
  }), " One-off"), /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      fontSize: 12,
      color: T.text2,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: "addRepeats",
    checked: addForm.repeats,
    onChange: function onChange() {
      setAddForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          repeats: true,
          cat: f.cat === "Other" ? "Bills" : f.cat
        });
      });
    }
  }), " Repeats monthly"), addForm.repeats && /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: 1,
    max: 31,
    placeholder: "due day",
    style: _objectSpread(_objectSpread({}, fInp), {}, {
      width: 90,
      padding: "6px 8px",
      fontSize: 12
    }),
    value: addForm.dueDay,
    onChange: function onChange(ev) {
      setAddForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          dueDay: ev.target.value
        });
      });
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, fBtnP), {}, {
      marginTop: 10,
      width: "100%",
      justifyContent: "center"
    }),
    onClick: submitAdd
  }, addForm.repeats ? "+ Add recurring bill" : "+ Add expense")), skippedThisMonth.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 10,
      padding: "6px 10px",
      borderRadius: 8,
      background: T.bg3,
      border: "0.5px solid " + T.border
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.text3,
      marginBottom: 6
    }
  }, "SKIPPED THIS MONTH \u2014 tap to restore"), skippedThisMonth.map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: function onClick() {
        restoreRecurring(t.id);
      },
      style: _objectSpread(_objectSpread({}, editPill), {}, {
        marginRight: 4,
        marginBottom: 4,
        fontSize: 10,
        textDecoration: "line-through",
        color: T.text3
      })
    }, t.name);
  })), allThisMonth.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text2
    }
  }, "Nothing added yet \u2014 use + Add above"), sortedRows.map(function (item) {
    return renderExpenseRow(item);
  }), allThisMonth.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 0",
      marginTop: 8,
      borderTop: "0.5px solid " + T.border
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: T.text
    }
  }, "Total this month"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: T.text
    }
  }, "\u2212$", fmtNum(totalExpenses)))), /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: fCard()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: fST
  }, sg.name || "Savings Goal"), sg.name && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: T.text3,
      marginTop: 2
    }
  }, "savings goal")), sgTarget > 0 && /*#__PURE__*/React.createElement("button", {
    style: editPill,
    onClick: function onClick() {
      updateSavingsGoal({
        target: 0,
        deadline: "",
        current: 0,
        target_draft: "",
        name: ""
      });
    }
  }, "Clear")), sgTarget === 0 ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text3,
      marginBottom: 12
    }
  }, "Name your goal and set a target \u2014 we'll show how much to put away each month and how many shifts that takes."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 4
    })
  }, "Goal name"), /*#__PURE__*/React.createElement("input", {
    style: fInp,
    placeholder: "e.g. Europe trip, Car, Emergency fund",
    value: sg.name || "",
    onChange: function onChange(ev) {
      updateSavingsGoal({
        name: ev.target.value
      });
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 4
    })
  }, "Target $"), /*#__PURE__*/React.createElement("input", {
    style: fInp,
    type: "number",
    step: "50",
    placeholder: "e.g. 5000",
    value: sg.target_draft || "",
    onChange: function onChange(ev) {
      updateSavingsGoal({
        target_draft: ev.target.value
      });
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 4
    })
  }, "By month"), /*#__PURE__*/React.createElement("input", {
    style: _objectSpread(_objectSpread({}, fInp), {}, {
      colorScheme: "dark"
    }),
    type: "month",
    value: sgDeadline,
    onChange: function onChange(ev) {
      updateSavingsGoal({
        deadline: ev.target.value
      });
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 4
    })
  }, "Have now $"), /*#__PURE__*/React.createElement("input", {
    style: fInp,
    type: "number",
    step: "50",
    placeholder: "0",
    value: sg.current || "",
    onChange: function onChange(ev) {
      updateSavingsGoal({
        current: Number(ev.target.value) || 0
      });
    }
  }))), sg.target_draft && sgDeadline && /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, fBtnP), {}, {
      marginTop: 10,
      width: "100%",
      justifyContent: "center"
    }),
    onClick: function onClick() {
      updateSavingsGoal({
        target: Number(sg.target_draft) || 0,
        target_draft: ""
      });
    }
  }, "Set goal \u2192")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr 1fr" : "repeat(3,1fr)",
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fGlassMini), {}, {
      padding: "14px 16px",
      borderBottom: "1.5px solid rgba(255,159,252,0.45)",
      boxShadow: "inset 0 -10px 22px rgba(255,159,252,0.14)," + cardShadowSoft
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 4
    })
  }, "Remaining"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: mob ? 18 : 22,
      fontWeight: 500,
      letterSpacing: "-0.02em",
      color: T.text,
      lineHeight: 1.05,
      fontVariantNumeric: "tabular-nums"
    }
  }, "$", fmtRound(sgRemaining)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: T.text3,
      marginTop: 4
    }
  }, "$", fmtRound(sgCurrent), " of $", fmtRound(sgTarget), " saved")), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fGlassMini), {}, {
      padding: "14px 16px",
      borderBottom: "1.5px solid rgba(255,209,102,0.45)",
      boxShadow: "inset 0 -10px 22px rgba(255,209,102,0.14)," + cardShadowSoft
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 4
    })
  }, "Per month"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: mob ? 18 : 22,
      fontWeight: 500,
      letterSpacing: "-0.02em",
      color: T.text,
      lineHeight: 1.05,
      fontVariantNumeric: "tabular-nums"
    }
  }, sgPerMonth != null ? "$" + fmtRound(sgPerMonth) : "—"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: T.text3,
      marginTop: 4
    }
  }, sgMonthsLeft > 0 ? sgMonthsLeft + " months left" : "set a deadline")), /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fGlassMini), {}, {
      padding: "14px 16px"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 4
    })
  }, "Shifts/mo"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: mob ? 18 : 22,
      fontWeight: 500,
      letterSpacing: "-0.02em",
      color: sgShiftsNeeded != null ? T.text : T.text3,
      lineHeight: 1.05,
      fontVariantNumeric: "tabular-nums"
    }
  }, sgShiftsNeeded != null ? sgShiftsNeeded : "—"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: T.text3,
      marginTop: 4
    }
  }, hourlyRate > 0 ? "@ $" + hourlyRate + "/hr · 6h avg" + (mainSource && mainSource.name ? " · " + mainSource.name : "") : "set a rate on your main role ↑"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: T.text3
    }
  }, "Progress toward $", fmtRound(sgTarget)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: T.accent
    }
  }, sgProgress, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4,
      borderRadius: 2,
      background: "rgba(255,255,255,0.06)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "bar-reveal",
    style: {
      width: sgProgress + "%",
      height: "100%",
      borderRadius: 2,
      background: T.accent,
      transition: "width 0.4s cubic-bezier(0.23,1,0.32,1)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: T.text3
    }
  }, "Have $"), /*#__PURE__*/React.createElement("input", {
    style: _objectSpread(_objectSpread({}, fInp), {}, {
      width: 90,
      padding: "3px 8px",
      fontSize: 11
    }),
    type: "number",
    step: "50",
    placeholder: "0",
    value: sgCurrent || "",
    onChange: function onChange(ev) {
      updateSavingsGoal({
        current: Number(ev.target.value) || 0
      });
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: T.text3
    }
  }, "By"), /*#__PURE__*/React.createElement("input", {
    style: _objectSpread(_objectSpread({}, fInp), {}, {
      width: 120,
      padding: "3px 8px",
      fontSize: 11,
      colorScheme: "dark"
    }),
    type: "month",
    value: sgDeadline,
    onChange: function onChange(ev) {
      updateSavingsGoal({
        deadline: ev.target.value
      });
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: fCard()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      cursor: "pointer"
    },
    onClick: function onClick() {
      setShowDetails(function (s) {
        return !s;
      });
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: fST
  }, "Details"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: T.text3
    }
  }, showDetails ? "Hide ▲" : "Show ▼")), showDetails && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: fStatLabel
  }, "Income sources"), /*#__PURE__*/React.createElement("button", {
    style: editSrc ? _objectSpread(_objectSpread({}, editPill), {}, {
      color: T.accent,
      border: "1px solid rgba(255,159,252,0.5)",
      background: "rgba(255,159,252,0.14)"
    }) : editPill,
    onClick: function onClick() {
      setEditSrc(function (s) {
        return !s;
      });
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "pencil",
    size: 11
  }), editSrc ? "Done" : "Edit")), sources.map(function (s) {
    var val = srcAmounts[s.id] !== undefined ? srcAmounts[s.id] : s.amount || "";
    var isMain = s.id === mainSourceId;
    return /*#__PURE__*/React.createElement("div", {
      key: s.id,
      style: {
        position: "relative",
        padding: "9px 12px",
        paddingLeft: 14,
        borderRadius: 8,
        background: T.bg3,
        border: "0.5px solid " + (isMain ? "rgba(105,240,174,0.28)" : T.border),
        marginBottom: 6,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: 0,
        top: 6,
        bottom: 6,
        width: 2,
        borderRadius: 1,
        background: T.success,
        opacity: isMain ? 0.9 : 0.35
      }
    }), editSrc ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginBottom: 5
      }
    }, /*#__PURE__*/React.createElement("input", {
      style: _objectSpread(_objectSpread({}, fInp), {}, {
        fontSize: 11
      }),
      placeholder: "Role name",
      value: s.name,
      onChange: function onChange(ev) {
        updateSourceName(s.id, ev.target.value);
      }
    }), sources.length > 1 && /*#__PURE__*/React.createElement("button", {
      title: "Remove this source",
      style: _objectSpread(_objectSpread({}, editPill), {}, {
        padding: "3px 8px",
        flexShrink: 0,
        color: T.danger,
        border: "1px solid rgba(255,107,107,0.35)"
      }),
      onClick: function onClick() {
        deleteSource(s.id);
      }
    }, "\u2715")) : /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text2
      }
    }, s.name || "Untitled role"), isMain && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 8.5,
        fontWeight: 700,
        letterSpacing: "0.06em",
        color: T.success,
        background: "rgba(105,240,174,0.12)",
        border: "0.5px solid rgba(105,240,174,0.3)",
        borderRadius: 5,
        padding: "1px 5px"
      }
    }, "MAIN")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        alignItems: "flex-end"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1.4,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: T.text3,
        marginBottom: 2
      }
    }, "Paid this month"), /*#__PURE__*/React.createElement("input", {
      style: _objectSpread(_objectSpread({}, fInp), {}, {
        padding: "4px 8px",
        fontSize: 13,
        fontWeight: 600
      }),
      type: "number",
      step: "0.01",
      placeholder: "0.00",
      value: val,
      onBlur: function onBlur() {
        trk("finance.income_edit");
      },
      onChange: function onChange(ev) {
        updateSourceIncome(s.id, ev.target.value);
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: T.text3,
        marginBottom: 2
      }
    }, "Rate $/hr"), /*#__PURE__*/React.createElement("input", {
      style: _objectSpread(_objectSpread({}, fInp), {}, {
        padding: "4px 8px",
        fontSize: 12
      }),
      type: "number",
      step: "0.01",
      placeholder: "0.00",
      value: s.rate !== undefined ? s.rate || "" : isMain ? data.hourlyRate || "" : "",
      onChange: function onChange(ev) {
        updateSourceRate(s.id, ev.target.value);
      }
    })), !isMain && /*#__PURE__*/React.createElement("button", {
      title: "Use this role's rate for the savings maths",
      style: _objectSpread(_objectSpread({}, editPill), {}, {
        padding: "4px 9px",
        flexShrink: 0
      }),
      onClick: function onClick() {
        setMainSource(s.id);
      }
    }, "Set main")));
  }), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, editPill), {}, {
      width: "100%",
      justifyContent: "center",
      padding: "7px 10px"
    }),
    onClick: addSource
  }, "+ Add income source")), isCurrentMonth && totalExpenses > 0 && function () {
    var over = burnDiff > 0;
    var edgeRgb = over ? "255,107,107" : "105,240,174";
    var edgeSt = {
      borderBottom: "1.5px solid rgba(" + edgeRgb + ",0.45)",
      boxShadow: "inset 0 -10px 22px rgba(" + edgeRgb + ",0.13)," + cardShadowSoft
    };
    var divV = {
      width: 1,
      flexShrink: 0,
      alignSelf: "stretch",
      background: "rgba(255,255,255,0.07)"
    };
    var seg = {
      padding: mob ? "10px 12px" : "11px 18px"
    };
    var lbl = {
      fontSize: 9,
      fontWeight: 600,
      color: T.text3,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 4
    };
    return /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({
        display: "flex"
      }, fGlassMini), {}, {
        overflow: "hidden",
        marginBottom: 16
      }, edgeSt)
    }, /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, seg), {}, {
        flex: 1
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "Daily avg"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: mob ? 13 : 15,
        fontWeight: 500,
        color: T.text,
        letterSpacing: "-0.01em"
      }
    }, "$", fmtRound(dailyRate), "/day")), /*#__PURE__*/React.createElement("div", {
      style: divV
    }), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, seg), {}, {
        flex: 2
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "Projected spend"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: mob ? 13 : 15,
        fontWeight: 500,
        color: T.text,
        letterSpacing: "-0.01em"
      }
    }, "$", fmtRound(projectedMonthly), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 400,
        color: T.text3
      }
    }, "of $", fmtRound(totalIncome)))), /*#__PURE__*/React.createElement("div", {
      style: divV
    }), /*#__PURE__*/React.createElement("div", {
      style: _objectSpread(_objectSpread({}, seg), {}, {
        flexShrink: 0
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: lbl
    }, "Month end"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: mob ? 13 : 15,
        fontWeight: 500,
        color: over ? T.danger : T.success,
        letterSpacing: "-0.01em"
      }
    }, over ? "▲ $" + fmtRound(burnDiff) + " over" : "✓ $" + fmtRound(Math.abs(burnDiff)) + " to spare")));
  }(), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 12,
      borderTop: "0.5px solid " + T.border
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: _objectSpread(_objectSpread({}, fStatLabel), {}, {
      marginBottom: 8
    })
  }, "Breakdown"), [{
    label: "Income",
    val: totalIncome
  }, {
    label: "Bills",
    val: -billsMonthlyTotal
  }, {
    label: "One-off spending",
    val: -oneOffTotal
  }].concat(_sgCommit > 0 ? [{
    label: "Savings commitment",
    val: -_sgCommit
  }] : []).map(function (row) {
    return /*#__PURE__*/React.createElement("div", {
      key: row.label,
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "5px 0",
        fontSize: 12,
        color: T.text2
      }
    }, /*#__PURE__*/React.createElement("span", null, row.label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: row.val < 0 ? T.text2 : T.text
      }
    }, row.val < 0 ? "−" : "", "$", fmtNum(Math.abs(row.val))));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      padding: "8px 0 0",
      marginTop: 4,
      borderTop: "0.5px solid " + T.border,
      fontSize: 12,
      fontWeight: 700,
      color: T.text
    }
  }, /*#__PURE__*/React.createElement("span", null, "Disposable left"), /*#__PURE__*/React.createElement("span", null, disposableLeft >= 0 ? "$" : "−$", fmtNum(Math.abs(disposableLeft)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      padding: "6px 0 0",
      fontSize: 11,
      color: T.text3
    }
  }, /*#__PURE__*/React.createElement("span", null, "Weekly disposable"), /*#__PURE__*/React.createElement("span", null, weeklyDisposable >= 0 ? "$" : "−$", fmtNum(Math.abs(weeklyDisposable)), "/wk"))))));
}

// ══════════════════════════════════════════════════════════════════════════
// Invest tab — personal "mini-Bloomberg": watchlist, cost-basis lots, portfolio
// P&L in a base currency (AUD), allocation, valuation, analyst ratings,
// benchmark overlay, and AI portfolio review. Market data via

// ─────────────────────────────────────────────────────────────────────────────
// Projects (baby-steps goal breakdowns) + Shopping list
// ─────────────────────────────────────────────────────────────────────────────
function nid(pref) {
  return (pref || "i") + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
var PCARD = {
  position: "relative",
  background: cardBg,
  backdropFilter: "blur(24px) saturate(1.4)",
  WebkitBackdropFilter: "blur(24px) saturate(1.4)",
  border: "1px solid rgba(255,255,255,0.10)",
  borderRadius: 20,
  padding: "18px 20px",
  marginBottom: 12,
  boxShadow: cardShadow
};
var PINP = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: 10,
  border: "0.5px solid rgba(255,255,255,0.14)",
  background: "rgba(255,255,255,0.05)",
  color: T.text,
  fontSize: 13,
  boxSizing: "border-box",
  outline: "none"
};
var MONO = "ui-monospace,Menlo,Consolas,monospace";

// Pull a leading emoji off a title string ("🔑 Anime Keychain" -> {emoji,title}).
// Detect astral emoji (surrogate pairs) or common BMP symbol/dingbat ranges via \u escapes.
function TickCircle(props) {
  var done = props.done;
  var size = props.size || 26;
  return /*#__PURE__*/React.createElement("button", {
    onClick: props.onClick,
    "aria-label": done ? "Mark not done" : "Mark done",
    style: {
      flexShrink: 0,
      width: size,
      height: size,
      borderRadius: "50%",
      border: "2px solid " + (done ? T.success : props.accent || "rgba(255,255,255,0.28)"),
      background: done ? T.success : "transparent",
      cursor: "pointer",
      display: "grid",
      placeItems: "center",
      padding: 0,
      transition: "all .18s"
    }
  }, done && /*#__PURE__*/React.createElement("svg", {
    width: size * 0.5,
    height: size * 0.5,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#0a0a0a",
    strokeWidth: "3.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 12.5l5 5L20 6.5"
  })));
}
function ShopRow(props) {
  var x = props.item;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 11,
      alignItems: "center",
      padding: "9px 2px"
    }
  }, /*#__PURE__*/React.createElement(TickCircle, {
    done: x.done,
    size: 22,
    onClick: props.onToggle
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: x.done ? T.text3 : T.text,
      textDecoration: x.done ? "line-through" : "none"
    }
  }, x.text), (x.detail || x.source) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: T.text3,
      marginTop: 1,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, x.detail, x.detail && x.source ? " · " : "", x.source ? "from " + x.source : "")), /*#__PURE__*/React.createElement("button", {
    onClick: props.onRemove,
    "aria-label": "Remove",
    style: {
      background: "none",
      border: "none",
      color: T.text3,
      cursor: "pointer",
      fontSize: 18,
      lineHeight: 1,
      padding: "0 4px",
      flexShrink: 0
    }
  }, "\xD7"));
}
function ShoppingSection(_ref2) {
  var data = _ref2.data,
    onUpdate = _ref2.onUpdate,
    mob = _ref2.mob;
  var items = Array.isArray(data) ? data : [];
  var _useState29 = useState(""),
    _useState30 = _slicedToArray(_useState29, 2),
    inp = _useState30[0],
    setInp = _useState30[1];
  function toast(m, t) {
    if (window.showToast) window.showToast(m, t);
  }
  function add() {
    var v = inp.trim();
    if (!v) return;
    onUpdate(items.concat([{
      id: nid("shp"),
      key: null,
      text: v,
      detail: "",
      source: "",
      done: false,
      addedAt: todayStr()
    }]));
    setInp("");
  }
  function toggle(id) {
    onUpdate(items.map(function (x) {
      return x.id !== id ? x : _objectSpread(_objectSpread({}, x), {}, {
        done: !x.done
      });
    }));
  }
  function remove(id) {
    onUpdate(items.filter(function (x) {
      return x.id !== id;
    }));
  }
  function clearBought() {
    onUpdate(items.filter(function (x) {
      return !x.done;
    }));
    toast("Cleared bought items", "success");
  }
  var todo = items.filter(function (x) {
    return !x.done;
  });
  var bought = items.filter(function (x) {
    return x.done;
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 16,
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: mob ? 20 : 23,
      fontWeight: 800,
      letterSpacing: "-0.02em",
      color: "#eef3fb"
    }
  }, "Shopping"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text3,
      marginTop: 2
    }
  }, todo.length, " to buy", bought.length ? " · " + bought.length + " in cart" : "")), bought.length > 0 && /*#__PURE__*/React.createElement("button", {
    style: editPill,
    onClick: clearBought
  }, "Clear bought")), /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: PCARD
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: todo.length || bought.length ? 14 : 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: inp,
    onChange: function onChange(e) {
      setInp(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") add();
    },
    placeholder: "Add an item\u2026",
    style: PINP
  }), /*#__PURE__*/React.createElement("button", {
    style: btnGlassP,
    onClick: add
  }, "Add")), todo.length === 0 && bought.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text2,
      paddingTop: 2
    }
  }, "Nothing on the list yet."), todo.map(function (x) {
    return /*#__PURE__*/React.createElement(ShopRow, {
      key: x.id,
      item: x,
      onToggle: function onToggle() {
        toggle(x.id);
      },
      onRemove: function onRemove() {
        remove(x.id);
      }
    });
  }), bought.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      paddingTop: 12,
      borderTop: "0.5px solid " + T.border
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      color: T.text3,
      textTransform: "uppercase",
      letterSpacing: 0.6,
      marginBottom: 8
    }
  }, "In cart"), bought.map(function (x) {
    return /*#__PURE__*/React.createElement(ShopRow, {
      key: x.id,
      item: x,
      onToggle: function onToggle() {
        toggle(x.id);
      },
      onRemove: function onRemove() {
        remove(x.id);
      }
    });
  }))));
}
function ShoppingHomeCard(_ref3) {
  var items = _ref3.items,
    onUpdate = _ref3.onUpdate,
    onOpen = _ref3.onOpen,
    cardStyle = _ref3.cardStyle,
    mob = _ref3.mob;
  var list = Array.isArray(items) ? items : [];
  var _useState31 = useState(""),
    _useState32 = _slicedToArray(_useState31, 2),
    inp = _useState32[0],
    setInp = _useState32[1];
  var todo = list.filter(function (x) {
    return !x.done;
  });
  function add() {
    var v = inp.trim();
    if (!v) return;
    onUpdate(list.concat([{
      id: nid("shp"),
      key: null,
      text: v,
      detail: "",
      source: "",
      done: false,
      addedAt: todayStr()
    }]));
    setInp("");
  }
  function toggle(id) {
    onUpdate(list.map(function (x) {
      return x.id !== id ? x : _objectSpread(_objectSpread({}, x), {}, {
        done: !x.done
      });
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: _objectSpread(_objectSpread({}, cardStyle || PCARD), {}, {
      breakInside: "avoid"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: T.accent,
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(NavGlyph, {
    name: "Shopping",
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "#eef3fb",
      letterSpacing: 0.2
    }
  }, "Shopping"), todo.length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: T.accent,
      background: T.accentBg,
      borderRadius: 99,
      padding: "1px 8px"
    }
  }, todo.length)), /*#__PURE__*/React.createElement("button", {
    style: editPill,
    onClick: onOpen
  }, "Open \u2192")), todo.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: T.text2,
      marginBottom: 10
    }
  }, "Nothing to buy right now."), todo.slice(0, 5).map(function (x) {
    return /*#__PURE__*/React.createElement("div", {
      key: x.id,
      style: {
        display: "flex",
        gap: 9,
        alignItems: "center",
        padding: "6px 0"
      }
    }, /*#__PURE__*/React.createElement(TickCircle, {
      done: false,
      size: 20,
      onClick: function onClick() {
        toggle(x.id);
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 12.5,
        color: T.text,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, x.text, x.detail ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: T.text3,
        fontSize: 10.5
      }
    }, " \xB7 ", x.detail) : null));
  }), todo.length > 5 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: T.text3,
      margin: "4px 0 8px",
      paddingLeft: 29
    }
  }, "+", todo.length - 5, " more"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 7,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: inp,
    onChange: function onChange(e) {
      setInp(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter") add();
    },
    placeholder: "Quick add\u2026",
    style: _objectSpread(_objectSpread({}, PINP), {}, {
      padding: "7px 10px",
      fontSize: 12
    })
  }), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btnGlassP), {}, {
      padding: "6px 12px"
    }),
    onClick: add
  }, "Add")));
}
function App() {
  var _useState33 = useState("Dashboard"),
    _useState34 = _slicedToArray(_useState33, 2),
    page = _useState34[0],
    setPage = _useState34[1];
  var _useState35 = useState(function () {
      try {
        var s = localStorage.getItem("dash_v1");
        if (!s) return mergeWithDefaults(_objectSpread({}, INIT));
        var saved = JSON.parse(s);
        var fin = saved.finance || {};
        var out = saved;
        if (!fin.financeVersion || fin.financeVersion < 2) {
          out = _objectSpread(_objectSpread({}, out), {}, {
            finance: INIT.finance
          });
        }
        return mergeWithDefaults(out);
      } catch (_) {
        return mergeWithDefaults(_objectSpread({}, INIT));
      }
    }),
    _useState36 = _slicedToArray(_useState35, 2),
    data = _useState36[0],
    setData = _useState36[1];
  var _useState37 = useState(0),
    _useState38 = _slicedToArray(_useState37, 2),
    wkOff = _useState38[0],
    setWkOff = _useState38[1];
  var _useState39 = useState(todayStr()),
    _useState40 = _slicedToArray(_useState39, 2),
    activeDay = _useState40[0],
    setActiveDay = _useState40[1];
  var _useState41 = useState(null),
    _useState42 = _slicedToArray(_useState41, 2),
    appVersion = _useState42[0],
    setAppVersion = _useState42[1];
  var _useState43 = useState(null),
    _useState44 = _slicedToArray(_useState43, 2),
    editTaskId = _useState44[0],
    setEditTaskId = _useState44[1];
  var _useState45 = useState({}),
    _useState46 = _slicedToArray(_useState45, 2),
    editTaskForm = _useState46[0],
    setEditTaskForm = _useState46[1];
  var _useState47 = useState(null),
    _useState48 = _slicedToArray(_useState47, 2),
    scheduleTaskId = _useState48[0],
    setScheduleTaskId = _useState48[1];
  var _useState49 = useState(null),
    _useState50 = _slicedToArray(_useState49, 2),
    scheduleForDay = _useState50[0],
    setScheduleForDay = _useState50[1];
  var _useState51 = useState("09:00"),
    _useState52 = _slicedToArray(_useState51, 2),
    scheduleTime = _useState52[0],
    setScheduleTime = _useState52[1];
  var _useState53 = useState(60),
    _useState54 = _slicedToArray(_useState53, 2),
    scheduleDuration = _useState54[0],
    setScheduleDuration = _useState54[1];
  var _useState55 = useState(false),
    _useState56 = _slicedToArray(_useState55, 2),
    showTimePicker = _useState56[0],
    setShowTimePicker = _useState56[1];
  var _useState57 = useState(false),
    _useState58 = _slicedToArray(_useState57, 2),
    showArch = _useState58[0],
    setShowArch = _useState58[1];
  var _useState59 = useState(null),
    _useState60 = _slicedToArray(_useState59, 2),
    modal = _useState60[0],
    setModal = _useState60[1];
  var _useState61 = useState({}),
    _useState62 = _slicedToArray(_useState61, 2),
    mForm = _useState62[0],
    setMForm = _useState62[1];
  var _useState63 = useState("loading"),
    _useState64 = _slicedToArray(_useState63, 2),
    syncStatus = _useState64[0],
    setSyncStatus = _useState64[1];
  var _useState65 = useState(null),
    _useState66 = _slicedToArray(_useState65, 2),
    authUser = _useState66[0],
    setAuthUser = _useState66[1];
  var _useState67 = useState(true),
    _useState68 = _slicedToArray(_useState67, 2),
    authLoading = _useState68[0],
    setAuthLoading = _useState68[1];
  var _fbReady = useRef(false);
  var _dataLoaded = useRef(false); // only true after we've confirmed Firebase state
  var _saveTimer = useRef(null);
  var _flushNow = useRef(false); // set to skip the 2s debounce for discrete saves (e.g. shift logs)
  var _useState69 = useState(false),
    _useState70 = _slicedToArray(_useState69, 2),
    forceMob = _useState70[0],
    setForceMob = _useState70[1];
  var _useState71 = useState(function () {
      try {
        return localStorage.getItem("nav_collapsed") === "1";
      } catch (_) {
        return false;
      }
    }),
    _useState72 = _slicedToArray(_useState71, 2),
    navCollapsed = _useState72[0],
    setNavCollapsed = _useState72[1];
  function toggleNav() {
    setNavCollapsed(function (c) {
      var nv = !c;
      try {
        localStorage.setItem("nav_collapsed", nv ? "1" : "0");
      } catch (_) {}
      return nv;
    });
  }
  var rawMob = useIsMob();
  var mob = forceMob || rawMob;
  var _useState73 = useState(null),
    _useState74 = _slicedToArray(_useState73, 2),
    toast = _useState74[0],
    setToast = _useState74[1]; // {msg,type:'error'|'success'|'warn'}
  var _useState75 = useState([]),
    _useState76 = _slicedToArray(_useState75, 2),
    errLog = _useState76[0],
    setErrLog = _useState76[1];
  var _useState77 = useState(false),
    _useState78 = _slicedToArray(_useState77, 2),
    showErrPanel = _useState78[0],
    setShowErrPanel = _useState78[1];
  // Google Calendar sync state
  var _useState79 = useState(function () {
      try {
        var c = localStorage.getItem('__gcal_events__');
        return c ? JSON.parse(c) : [];
      } catch (_) {
        return [];
      }
    }),
    _useState80 = _slicedToArray(_useState79, 2),
    gcalEvents = _useState80[0],
    setGcalEvents = _useState80[1];
  var _useState81 = useState(false),
    _useState82 = _slicedToArray(_useState81, 2),
    gcalConnected = _useState82[0],
    setGcalConnected = _useState82[1];
  var _useState83 = useState([]),
    _useState84 = _slicedToArray(_useState83, 2),
    gcalCalendars = _useState84[0],
    setGcalCalendars = _useState84[1];
  var _useState85 = useState(function () {
      try {
        var s = localStorage.getItem('__gcal_selected__');
        return s ? JSON.parse(s) : [];
      } catch (_) {
        return [];
      }
    }),
    _useState86 = _slicedToArray(_useState85, 2),
    gcalSelectedIds = _useState86[0],
    setGcalSelectedIds = _useState86[1];
  var _useState87 = useState(false),
    _useState88 = _slicedToArray(_useState87, 2),
    gcalReady = _useState88[0],
    setGcalReady = _useState88[1];
  var _useState89 = useState(false),
    _useState90 = _slicedToArray(_useState89, 2),
    showCalPicker = _useState90[0],
    setShowCalPicker = _useState90[1];
  // Syllabus / assessment hub state
  var _useState91 = useState(false),
    _useState92 = _slicedToArray(_useState91, 2),
    showSyllabusImport = _useState92[0],
    setShowSyllabusImport = _useState92[1];
  var _useState93 = useState(""),
    _useState94 = _slicedToArray(_useState93, 2),
    syllabusText = _useState94[0],
    setSyllabusText = _useState94[1];
  var _useState95 = useState("2026-04-20"),
    _useState96 = _slicedToArray(_useState95, 2),
    syllabusStart = _useState96[0],
    setSyllabusStart = _useState96[1];
  var _useState97 = useState(function () {
      try {
        return localStorage.getItem('__gemini_key__') || "";
      } catch (_) {
        return "";
      }
    }),
    _useState98 = _slicedToArray(_useState97, 2),
    geminiKey = _useState98[0],
    setGeminiKey = _useState98[1];
  var _useState99 = useState(false),
    _useState100 = _slicedToArray(_useState99, 2),
    geminiLoading = _useState100[0],
    setGeminiLoading = _useState100[1];
  var _useState101 = useState(null),
    _useState102 = _slicedToArray(_useState101, 2),
    geminiPreview = _useState102[0],
    setGeminiPreview = _useState102[1];
  var _useState103 = useState(false),
    _useState104 = _slicedToArray(_useState103, 2),
    showAddAssess = _useState104[0],
    setShowAddAssess = _useState104[1];
  var _useState105 = useState({
      subject: "Other",
      name: "",
      type: "SUBMISSION",
      date: todayStr()
    }),
    _useState106 = _slicedToArray(_useState105, 2),
    addAssessForm = _useState106[0],
    setAddAssessForm = _useState106[1];
  var _useState107 = useState(false),
    _useState108 = _slicedToArray(_useState107, 2),
    newTypeOpen = _useState108[0],
    setNewTypeOpen = _useState108[1];
  var _useState109 = useState(""),
    _useState110 = _slicedToArray(_useState109, 2),
    newTypeText = _useState110[0],
    setNewTypeText = _useState110[1];
  // Subjects card (Uni tab)
  var _useState111 = useState(false),
    _useState112 = _slicedToArray(_useState111, 2),
    showSubjects = _useState112[0],
    setShowSubjects = _useState112[1];
  var _useState113 = useState(null),
    _useState114 = _slicedToArray(_useState113, 2),
    editSubjCode = _useState114[0],
    setEditSubjCode = _useState114[1];
  var _useState115 = useState({
      code: "",
      name: "",
      color: "#FF9FFC"
    }),
    _useState116 = _slicedToArray(_useState115, 2),
    subjForm = _useState116[0],
    setSubjForm = _useState116[1];
  var _useState117 = useState(function () {
      try {
        var x = localStorage.getItem('__gcal_excluded__');
        return x ? JSON.parse(x) : [];
      } catch (_) {
        return [];
      }
    }),
    _useState118 = _slicedToArray(_useState117, 2),
    gcalExcludedIds = _useState118[0],
    setGcalExcludedIds = _useState118[1];

  // Call this anywhere in App to show a brief auto-dismissing notification.
  // Child components can call window.showToast() which is wired up below.
  function showToast(msg, type) {
    setToast({
      msg: msg,
      type: type || "error"
    });
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(function () {
      setToast(null);
    }, 3500);
  }
  // Expose globally so FinanceSection can reach it without prop drilling
  useEffect(function () {
    window.showToast = showToast;
    return function () {
      window.showToast = null;
    };
  }, []);
  // ESC key cancels active task-scheduling mode
  useEffect(function () {
    function onKey(e) {
      if (e.key === "Escape" && scheduleTaskId) {
        setScheduleTaskId(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return function () {
      window.removeEventListener("keydown", onKey);
    };
  }, [scheduleTaskId]);
  // Usage tracking — auto-instrument tab/sub-tab/modal switches (see monitoring-dashboard.js).
  useEffect(function () {
    trk("tab." + page);
  }, [page]);
  useEffect(function () {
    if (modal) trk("modal." + modal);
  }, [modal]);
  useEffect(function () {
    var targets = new Map();
    var currents = new Map();
    var raf = null;
    function lerp(a, b, t) {
      return a + (b - a) * t;
    }
    function tick() {
      var anyActive = false;
      targets.forEach(function (t, el) {
        if (!el.isConnected) {
          targets["delete"](el);
          currents["delete"](el);
          return;
        }
        var c = currents.get(el) || {
          cx: t.tx,
          cy: t.ty
        };
        c.cx = lerp(c.cx, t.tx, 0.10);
        c.cy = lerp(c.cy, t.ty, 0.10);
        el.style.setProperty('--mouse-x', c.cx.toFixed(2) + '%');
        el.style.setProperty('--mouse-y', c.cy.toFixed(2) + '%');
        currents.set(el, c);
        if (Math.abs(c.cx - t.tx) > 0.05 || Math.abs(c.cy - t.ty) > 0.05) anyActive = true;
      });
      raf = anyActive ? requestAnimationFrame(tick) : null;
    }
    // BorderGlow-style directional edge glow, layered onto .card-rim via injected spans
    // (see dashboard.css "BorderGlow interaction retrofit" — .card-rim's own ::before/::after
    // are already used by the spotlight/rim-light above, so this uses two real child spans instead).
    function ensureBorderGlowLayers(el) {
      if (el.querySelector(':scope>.bg-ring')) return;
      var ring = document.createElement('span');
      ring.className = 'bg-ring';
      ring.setAttribute('aria-hidden', 'true');
      var bloom = document.createElement('span');
      bloom.className = 'bg-bloom';
      bloom.setAttribute('aria-hidden', 'true');
      el.appendChild(ring);
      el.appendChild(bloom);
    }
    function onMove(e) {
      var el = e.target.closest('.card-rim,.glow-item');
      if (!el) return;
      var r = el.getBoundingClientRect();
      targets.set(el, {
        tx: (e.clientX - r.left) / r.width * 100,
        ty: (e.clientY - r.top) / r.height * 100
      });
      if (!raf) raf = requestAnimationFrame(tick);
      if (el.classList.contains('card-rim')) {
        ensureBorderGlowLayers(el);
        var cx = r.width / 2,
          cy = r.height / 2;
        var px = e.clientX - r.left,
          py = e.clientY - r.top;
        var dx = px - cx,
          dy = py - cy;
        var kx = dx !== 0 ? cx / Math.abs(dx) : Infinity;
        var ky = dy !== 0 ? cy / Math.abs(dy) : Infinity;
        var edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
        var angle = 0;
        if (dx !== 0 || dy !== 0) {
          var deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
          if (deg < 0) deg += 360;
          angle = deg;
        }
        el.style.setProperty('--bg-edge', (edge * 100).toFixed(2));
        el.style.setProperty('--bg-angle', angle.toFixed(2) + 'deg');
      }
    }
    document.addEventListener('mousemove', onMove);
    return function () {
      document.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Wire GCalSync callbacks so gcal-sync.js can push into React state
  useEffect(function () {
    window.__dashSetGcalEvents = function (evs) {
      setGcalEvents(evs || []);
    };
    window.__dashSetGcalConnected = function (v) {
      setGcalConnected(!!v);
    };
    window.__dashSetGcalCalendars = function (cs) {
      setGcalCalendars(cs || []);
    };
    window.__dashSetGcalSelectedIds = function (ids) {
      setGcalSelectedIds(ids || []);
    };
    window.__dashSetGcalReady = function () {
      setGcalReady(true);
    };
    return function () {
      window.__dashSetGcalEvents = null;
      window.__dashSetGcalConnected = null;
      window.__dashSetGcalCalendars = null;
      window.__dashSetGcalSelectedIds = null;
      window.__dashSetGcalReady = null;
    };
  }, []);

  // Capture an error: log to console, add to errLog, show toast
  function captureError(err, fnName) {
    var entry = {
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      fn: fnName || "unknown",
      msg: err && err.message ? err.message : String(err),
      stack: err && err.stack ? err.stack.split("\n").slice(0, 6).join("\n") : ""
    };
    console.error("[Dashboard] Error in " + entry.fn + ": " + entry.msg);
    if (err && err.stack) console.error(err.stack);
    setErrLog(function (prev) {
      return [entry].concat(prev).slice(0, 20);
    });
    setShowErrPanel(true);
    showToast("Error in " + entry.fn + ": " + entry.msg.slice(0, 80), "error");
  }
  // Wire the global pre-React onerror/unhandledrejection to our errLog state
  useEffect(function () {
    window.__dashAddError = function (entry) {
      setErrLog(function (p) {
        return [entry].concat(p).slice(0, 20);
      });
      setShowErrPanel(true);
      showToast("Error in " + entry.fn + ": " + entry.msg.slice(0, 80), "error");
    };
    // Flush any errors that fired before React mounted
    var q = window.__dashErrQueue || [];
    q.forEach(function (e) {
      window.__dashAddError(e);
    });
    window.__dashErrQueue = [];
    return function () {
      window.__dashAddError = null;
    };
  }, []);

  // Listen for auth state — sets DASH_DOC to users/{uid} once signed in
  useEffect(function () {
    // LOCAL DEV ONLY — hostname-gated bypass so Jayden can preview without a Google account.
    // Skips sign-in on localhost/127.0.0.1, injects a fake "Maya" user, keeps DASH_DOC=null so
    // Firestore is never touched (data lives only in this browser's localStorage). Cannot activate
    // on the live GitHub Pages site (hostname check). Not committed — local working tree only.
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
      window.DASH_DOC = null;
      setAuthUser({
        uid: "local-dev",
        displayName: "Maya",
        photoURL: null
      });
      setAuthLoading(false);
      return;
    }
    // Persist the session locally (helps iOS Safari stay signed in) and complete any
    // redirect-based sign-in started on mobile (where popups are unreliable / blocked).
    // setPersistence returns a promise — chain (don't try/catch) so a rejected persistence write
    // (e.g. iOS Safari Private mode blocking storage) degrades gracefully instead of becoming an
    // unhandled rejection, then complete any redirect sign-in.
    _auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)["catch"](function () {
      return _auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
    })["catch"](function () {
      return _auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
    })["catch"](function () {}).then(function () {
      return _auth.getRedirectResult();
    })["catch"](function (e) {
      if (e && e.code !== "auth/no-auth-event" && window.ErrorHandler) ErrorHandler.warn("Sign-in failed: " + e.message, "auth");
    });
    var unsub = _auth.onAuthStateChanged(function (user) {
      window._currentUser = user;
      if (user) {
        window.DASH_DOC = _db.collection('users').doc(user.uid);
        setAuthUser(user);
      } else {
        window.DASH_DOC = null;
        setAuthUser(null);
      }
      setAuthLoading(false);
    });
    return unsub;
  }, []);
  // Load from Firestore once auth user is known — runs migration first if needed
  useEffect(function () {
    if (!authUser || !window.DASH_DOC) {
      if (!authLoading) setSyncStatus("offline");
      return;
    }
    _fbReady.current = false;
    var MIGRATED_KEY = 'dash_migrated_' + authUser.uid;
    var alreadyMigrated = localStorage.getItem(MIGRATED_KEY) === '1';
    var rawLocal = localStorage.getItem('dash_v1');
    function loadFromFirestore() {
      window.DASH_DOC.get().then(function (doc) {
        var safeToEnableSaves = true;
        if (doc.exists) {
          var cloud = doc.data().dashData;
          if (cloud) {
            var fin = cloud.finance || {};
            if (!fin.financeVersion || fin.financeVersion < 2) cloud = _objectSpread(_objectSpread({}, cloud), {}, {
              finance: INIT.finance
            });
            // Write a rolling daily backup to localStorage the moment we load from Firestore.
            // This ensures recovery is always possible even if a future session corrupts Firestore.
            try {
              var bk = 'dash_backup_' + new Date().toISOString().slice(0, 10);
              localStorage.setItem(bk, JSON.stringify(cloud));
              var bks = Object.keys(localStorage).filter(function (k) {
                return k.startsWith('dash_backup_');
              }).sort();
              while (bks.length > 3) {
                try {
                  localStorage.removeItem(bks.shift());
                } catch (_) {}
              }
            } catch (_) {}
            setData(mergeWithDefaults(cloud));
          } else {
            // Doc exists but dashData field is missing/falsy. This is the wipe edge case:
            // enabling saves here would let the next state change overwrite Firestore with
            // React seed defaults. Refuse to enable saves and surface the failure mode loudly.
            console.error("[Firestore] Doc exists but dashData is missing — refusing to enable saves to prevent overwrite. Investigate the doc manually.");
            safeToEnableSaves = false;
          }
          // Restore cross-device settings if not already set locally
          var settings = doc.data().settings || {};
          if (settings.geminiKey && !localStorage.getItem('__gemini_key__')) {
            var restoredKey = settings.geminiKey.trim();
            setGeminiKey(restoredKey);
            try {
              localStorage.setItem('__gemini_key__', restoredKey);
            } catch (_) {}
          }
          if (settings.gcalSelected && !localStorage.getItem('__gcal_selected__')) {
            setGcalSelectedIds(settings.gcalSelected);
            try {
              localStorage.setItem('__gcal_selected__', JSON.stringify(settings.gcalSelected));
            } catch (_) {}
            if (window.GCalSync) window.GCalSync.setSelectedIds(settings.gcalSelected);
          }
          if (settings.gcalExcluded && !localStorage.getItem('__gcal_excluded__')) {
            setGcalExcludedIds(settings.gcalExcluded);
            try {
              localStorage.setItem('__gcal_excluded__', JSON.stringify(settings.gcalExcluded));
            } catch (_) {}
          }
        }
        if (safeToEnableSaves) {
          _dataLoaded.current = true;
          _fbReady.current = true;
          setSyncStatus("synced");
        } else {
          setSyncStatus("offline");
          try {
            showToast("Cloud data field missing — saves disabled. Contact dev to investigate.", "error");
          } catch (_) {}
        }
      })["catch"](function (err) {
        console.error("[Firestore] Load failed:", err);
        // IMPORTANT: do NOT set _fbReady or _dataLoaded on error.
        // If we did, the empty initial state would get saved over real Firestore data
        // on the next user interaction. Stay in offline mode instead.
        setSyncStatus("offline");
      });
    }

    // Run migration only if: not already migrated AND local data exists
    if (!alreadyMigrated && rawLocal) {
      var parsed;
      try {
        parsed = JSON.parse(rawLocal);
      } catch (e) {
        console.warn("[Migration] Failed to parse localStorage data:", e);
        localStorage.setItem(MIGRATED_KEY, '1');
        loadFromFirestore();
        return;
      }

      // SAFETY: refuse to migrate seed-shaped local data. dash_v1 is written from React
      // state by the save effect — including the initial seed state — so on a fresh browser
      // it contains defaults, not real user data. Uploading that to Firestore would wipe
      // whatever the user actually has in the cloud.
      if (isLikelySeedState(mergeWithDefaults(parsed))) {
        console.warn("[Migration] localStorage data looks seed-shaped — skipping upload to prevent Firestore overwrite. Loading from Firestore instead.");
        localStorage.setItem(MIGRATED_KEY, '1');
        loadFromFirestore();
        return;
      }
      showToast("Migrating your saved data to the cloud…", "warn");
      window.DASH_DOC.set({
        dashData: stripUndefined(mergeWithDefaults(parsed))
      }).then(function () {
        localStorage.setItem(MIGRATED_KEY, '1');
        localStorage.removeItem('dash_v1');
        showToast("Migration complete! Your data is now synced.", "success");
        _dataLoaded.current = true;
        _fbReady.current = true;
        setSyncStatus("synced");
        setData(mergeWithDefaults(parsed));
      })["catch"](function (err) {
        console.error("[Migration] Upload failed:", err);
        showToast("Migration failed — your data is still saved locally.", "error");
        // Do NOT set _fbReady on migration failure — local data is still in dash_v1
        // and we don't want to risk overwriting Firestore with anything
        setSyncStatus("offline");
      });
    } else {
      loadFromFirestore();
    }
  }, [authUser]);
  // Save to localStorage immediately + Firestore (debounced 2s)
  useEffect(function () {
    try {
      localStorage.setItem("dash_v1", JSON.stringify(data));
    } catch (_) {}
    // Require BOTH flags: _fbReady (connected) AND _dataLoaded (confirmed Firebase state).
    // This prevents the race condition where empty initial state saves over real Firestore data
    // when opening the dashboard on a new device before Firebase finishes loading.
    if (!_fbReady.current || !_dataLoaded.current || !window.DASH_DOC) return;
    // SAFETY: never save seed-shaped state. If ALL user-generated arrays are empty, this is
    // almost certainly React initial state and saving would wipe real cloud data. The 2026-05-29
    // wipe happened here. Refuse the write and surface it loudly.
    if (isLikelySeedState(data)) {
      console.error("[SAFETY] Refused to save seed-shaped state to Firestore — would have wiped real data. State:", data);
      try {
        showToast("Refused to save empty state — possible bug, data not synced.", "error");
      } catch (_) {}
      setSyncStatus("offline");
      return;
    }
    setSyncStatus("syncing");
    if (_saveTimer.current) clearTimeout(_saveTimer.current);
    // Discrete actions (saving a shift diary, marking attended) request an immediate flush so a
    // quick refresh can't lose them; ordinary typing keeps the 2s debounce.
    var delay = _flushNow.current ? 0 : 2000;
    _flushNow.current = false;
    _saveTimer.current = setTimeout(function () {
      window.DASH_DOC.set({
        dashData: stripUndefined(data)
      }).then(function () {
        setSyncStatus("synced");
      })["catch"](function (e) {
        console.error("[Firestore] Write failed:", e.message);
        setSyncStatus("offline");
      });
    }, delay);
  }, [data]);
  useEffect(function () {
    if (!_fbReady.current || !_dataLoaded.current || !window.DASH_DOC) return;
    window.DASH_DOC.set({
      settings: {
        geminiKey: geminiKey,
        gcalSelected: gcalSelectedIds,
        gcalExcluded: gcalExcludedIds
      }
    }, {
      merge: true
    })["catch"](function () {});
  }, [geminiKey, gcalSelectedIds, gcalExcludedIds]);
  // Start health monitor (runs checks every 30s)
  useEffect(function () {
    if (window.HealthMonitor) {
      HealthMonitor.start();
    }
    return function () {
      if (window.HealthMonitor) HealthMonitor.stop();
    };
  }, []);
  // Fetch version badge from version.json written by release workflow
  useEffect(function () {
    fetch("version.json?_=" + Date.now()).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (d) {
      if (d && d.version) setAppVersion(d);
    })["catch"](function () {});
  }, []);
  var baseDate = new Date();
  baseDate.setDate(baseDate.getDate() + wkOff * 7);
  var weekDates = getWeekDates(baseDate);
  var dedupedEvents = dedupeEvents(gcalEvents);
  var visibleGcalEvents = dedupedEvents.filter(function (ev) {
    if (gcalExcludedIds.indexOf(ev.calId) !== -1) return false;
    if (gcalSelectedIds.length === 0) return true;
    return gcalSelectedIds.indexOf(ev.calId) !== -1;
  });
  function toggleExclude(calId) {
    setGcalExcludedIds(function (prev) {
      var next = prev.indexOf(calId) !== -1 ? prev.filter(function (x) {
        return x !== calId;
      }) : prev.concat([calId]);
      try {
        localStorage.setItem('__gcal_excluded__', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  }
  // Assessment helpers
  // ── User-defined subjects & assessment types (were static in data.js) ──────
  var subjectDefs = data.uni && data.uni.subjectDefs || [];
  var SUBJ = function () {
    var o = {};
    subjectDefs.forEach(function (s) {
      if (s.code) o[s.code] = s.name || s.code;
    });
    return o;
  }();
  var SCOL = function () {
    var o = {};
    subjectDefs.forEach(function (s) {
      if (s.code) o[s.code] = s.color || T.accent;
    });
    return o;
  }();
  var BUILTIN_TYPES = ["SUBMISSION", "IN-CLASS", "EXAM"];
  var typeDefs = data.uni && data.uni.typeDefs || [];
  var ALL_TYPES = BUILTIN_TYPES.concat(typeDefs.filter(function (t) {
    return BUILTIN_TYPES.indexOf(t) === -1;
  }));
  function typeBadge(type) {
    if (type === "IN-CLASS") return {
      label: "IN-CLASS",
      bg: "rgba(255,154,60,0.12)",
      color: "#ffb06a",
      border: "rgba(255,154,60,0.28)"
    };
    if (type === "EXAM") return {
      label: "EXAM",
      bg: "rgba(255,107,107,0.12)",
      color: "#ff9090",
      border: "rgba(255,107,107,0.28)"
    };
    if (type === "SUBMISSION") return {
      label: "SUBMISSION",
      bg: "rgba(255,159,252,0.12)",
      color: "#ffb0f5",
      border: "rgba(255,159,252,0.28)"
    };
    // Custom types keep their own label rather than collapsing to "ASSESSMENT"
    if (type) return {
      label: String(type).toUpperCase(),
      bg: "rgba(179,172,255,0.12)",
      color: "#c9c3ff",
      border: "rgba(179,172,255,0.30)"
    };
    return {
      label: "ASSESSMENT",
      bg: "rgba(255,209,102,0.12)",
      color: "#ffd166",
      border: "rgba(255,209,102,0.28)"
    };
  }
  // Upcoming pulls from structured assessments — no GCal keyword matching needed
  var allAssessments = data.uni.assessments || SYLLABUS_ASSESSMENTS;
  var upcoming = allAssessments.filter(function (a) {
    return !a.done && a.date >= todayStr();
  }).sort(function (a, b) {
    return a.date.localeCompare(b.date);
  }).slice(0, 8).map(function (a) {
    return {
      id: a.id,
      title: a.name,
      date: a.date,
      subject: a.subject,
      badge: typeBadge(a.type)
    };
  });
  var activeTasks = data.personal.tasks.filter(function (t) {
    return !t.done;
  });
  var doneTasks = data.personal.tasks.filter(function (t) {
    return t.done;
  });
  var urgTasks = activeTasks.filter(function (t) {
    return t.priority === "urgent";
  }).sort(function (a, b) {
    return new Date(a.due || "9999") - new Date(b.due || "9999");
  });
  var normTasks = activeTasks.filter(function (t) {
    return t.priority === "normal";
  }).sort(function (a, b) {
    return new Date(a.due || "9999") - new Date(b.due || "9999");
  });
  function toggleCalEv(id) {
    trk("uni.gcal_event_toggle");
    setData(function (p) {
      var ce = p.uni.completedEvents || [];
      var next = ce.indexOf(id) !== -1 ? ce.filter(function (x) {
        return x !== id;
      }) : ce.concat([id]);
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          completedEvents: next
        })
      });
    });
  }
  // ── Backup & restore helpers ───────────────────────────────────────────────
  function getLatestBackup() {
    try {
      var bks = Object.keys(localStorage).filter(function (k) {
        return k.startsWith('dash_backup_');
      }).sort();
      if (bks.length === 0) return null;
      var raw = localStorage.getItem(bks[bks.length - 1]);
      if (!raw) return null;
      return {
        key: bks[bks.length - 1],
        data: JSON.parse(raw)
      };
    } catch (_) {
      return null;
    }
  }
  function exportData() {
    try {
      var blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json"
      });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "dashboard-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
    } catch (e) {
      showToast("Export failed: " + e.message, "error");
    }
  }
  function restoreFromBackup() {
    var bk = getLatestBackup();
    if (!bk) {
      showToast("No local backup found", "error");
      return;
    }
    var merged = mergeWithDefaults(bk.data);
    setData(merged);
    // Also push to Firestore immediately if connected
    if (_fbReady.current && _dataLoaded.current && window.DASH_DOC) {
      window.DASH_DOC.set({
        dashData: stripUndefined(merged)
      }).then(function () {
        showToast("Restored from backup (" + bk.key.replace("dash_backup_", "") + ") and saved to cloud", "success");
        setSyncStatus("synced");
      })["catch"](function () {
        showToast("Restored locally — cloud sync failed", "warn");
      });
    } else {
      showToast("Restored from backup (" + bk.key.replace("dash_backup_", "") + "). Reconnect to sync to cloud.", "success");
    }
  }
  function toggleAssessmentDone(id) {
    trk("uni.assessment_complete");
    setData(function (p) {
      var as = p.uni.assessments || [];
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          assessments: as.map(function (a) {
            return a.id === id ? _objectSpread(_objectSpread({}, a), {}, {
              done: !a.done
            }) : a;
          })
        })
      });
    });
  }
  function removeAssessment(id) {
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          assessments: (p.uni.assessments || []).filter(function (a) {
            return a.id !== id;
          })
        })
      });
    });
  }
  function addSubject(code, name, color) {
    var c = String(code || "").trim();
    if (!c) return false;
    var dup = false;
    setData(function (p) {
      var defs = p.uni.subjectDefs || [];
      if (defs.some(function (s) {
        return s.code.toLowerCase() === c.toLowerCase();
      })) {
        dup = true;
        return p;
      }
      trk("uni.subject_add");
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          subjectDefs: defs.concat([{
            code: c,
            name: (name || "").trim() || c,
            color: color || T.accent
          }])
        })
      });
    });
    return !dup;
  }
  function updateSubject(code, patch) {
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          subjectDefs: (p.uni.subjectDefs || []).map(function (s) {
            return s.code === code ? _objectSpread(_objectSpread({}, s), patch) : s;
          })
        })
      });
    });
  }
  // Assessments keep their subject string, so deleting a subject just drops its colour.
  function deleteSubject(code) {
    trk("uni.subject_delete");
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          subjectDefs: (p.uni.subjectDefs || []).filter(function (s) {
            return s.code !== code;
          })
        })
      });
    });
  }
  function addTypeDef(t) {
    var v = String(t || "").trim().toUpperCase();
    if (!v) return "";
    setData(function (p) {
      var td = p.uni.typeDefs || [];
      if (BUILTIN_TYPES.indexOf(v) !== -1 || td.indexOf(v) !== -1) return p;
      trk("uni.type_add");
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          typeDefs: td.concat([v])
        })
      });
    });
    return v;
  }
  function deleteTypeDef(t) {
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          typeDefs: (p.uni.typeDefs || []).filter(function (x) {
            return x !== t;
          })
        })
      });
    });
  }
  function addAssessment() {
    if (!addAssessForm.name || !addAssessForm.date) return;
    var na = {
      id: "custom-" + Date.now(),
      subject: addAssessForm.subject,
      name: addAssessForm.name,
      type: addAssessForm.type,
      date: addAssessForm.date,
      done: false
    };
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          assessments: (p.uni.assessments || []).concat([na])
        })
      });
    });
    setAddAssessForm({
      subject: "Other",
      name: "",
      type: "SUBMISSION",
      date: todayStr()
    });
    setShowAddAssess(false);
  }
  function parseWithGemini() {
    return _parseWithGemini.apply(this, arguments);
  }
  function _parseWithGemini() {
    _parseWithGemini = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      var key, prompt, resp, json, text, match, parsed;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (syllabusText.trim()) {
              _context2.next = 2;
              break;
            }
            return _context2.abrupt("return");
          case 2:
            key = geminiKey.trim();
            if (key) {
              _context2.next = 6;
              break;
            }
            showToast("Paste your Gemini API key first", "error");
            return _context2.abrupt("return");
          case 6:
            try {
              localStorage.setItem('__gemini_key__', key);
            } catch (_) {}
            setGeminiLoading(true);
            setGeminiPreview(null);
            _context2.prev = 9;
            prompt = "Parse this university syllabus. Extract ONLY formal graded assessments (NOT quizzes, NOT self-testing exercises, NOT review questions, NOT resubmissions).\n\nSemester starts: " + syllabusStart + "\nWeek 1 = week of " + syllabusStart + "\nToday: " + todayStr() + "\n\nSubjects (use exact keys): " + (Object.keys(SUBJ).join(", ") || "invent short subject codes (e.g. ACC1) and reuse them consistently") + "\n\nFor each assessment:\n- subject: one of the exact keys above\n- name: short descriptive name\n- type: IN-CLASS (supervised/in-class) | SUBMISSION (online submission/assignment) | EXAM\n- date: YYYY-MM-DD calculated from week number and semester start\n- done: false\n- id: short unique slug like 'wiab-at1'\n\nReturn ONLY a raw JSON array. No markdown, no explanation.\n\nSyllabus:\n" + syllabusText;
            _context2.next = 13;
            return fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + key, {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                contents: [{
                  parts: [{
                    text: prompt
                  }]
                }],
                generationConfig: {
                  temperature: 0.1
                }
              })
            });
          case 13:
            resp = _context2.sent;
            if (resp.ok) {
              _context2.next = 16;
              break;
            }
            throw new Error("Gemini API error " + resp.status);
          case 16:
            _context2.next = 18;
            return resp.json();
          case 18:
            json = _context2.sent;
            text = json.candidates[0].content.parts[0].text;
            match = text.match(/\[[\s\S]*\]/);
            if (match) {
              _context2.next = 23;
              break;
            }
            throw new Error("No JSON array in response");
          case 23:
            parsed = JSON.parse(match[0]);
            setGeminiPreview(parsed);
            _context2.next = 30;
            break;
          case 27:
            _context2.prev = 27;
            _context2.t0 = _context2["catch"](9);
            showToast("Gemini error: " + _context2.t0.message, "error");
          case 30:
            setGeminiLoading(false);
          case 31:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[9, 27]]);
    }));
    return _parseWithGemini.apply(this, arguments);
  }
  function saveGeminiPreview() {
    if (!geminiPreview || geminiPreview.length === 0) return;
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          assessments: geminiPreview.map(function (a) {
            return _objectSpread(_objectSpread({}, a), {}, {
              done: a.done || false
            });
          })
        })
      });
    });
    setGeminiPreview(null);
    setSyllabusText("");
    setShowSyllabusImport(false);
    showToast("Assessments saved!", "success");
  }
  function updateProg(id, val) {
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        uni: _objectSpread(_objectSpread({}, p.uni), {}, {
          subjects: p.uni.subjects.map(function (s) {
            return s.id === id ? _objectSpread(_objectSpread({}, s), {}, {
              progress: Number(val)
            }) : s;
          })
        })
      });
    });
  }
  function toggleTask(id) {
    setData(function (p) {
      var ts = p.personal.tasks || [];
      var cur = ts.find(function (t) {
        return t.id === id;
      });
      trk(cur && cur.done ? "task.uncomplete" : "task.complete");
      return _objectSpread(_objectSpread({}, p), {}, {
        personal: _objectSpread(_objectSpread({}, p.personal), {}, {
          tasks: ts.map(function (t) {
            return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
              done: !t.done
            }) : t;
          })
        })
      });
    });
  }
  function archiveDone() {
    trk("task.archive");
    setData(function (p) {
      var ts = p.personal.tasks || [];
      var done = ts.filter(function (t) {
        return t.done;
      }).map(function (t) {
        return _objectSpread(_objectSpread({}, t), {}, {
          archivedAt: todayStr()
        });
      });
      return _objectSpread(_objectSpread({}, p), {}, {
        personal: _objectSpread(_objectSpread({}, p.personal), {}, {
          tasks: ts.filter(function (t) {
            return !t.done;
          }),
          archived: (p.personal.archived || []).concat(done)
        })
      });
    });
  }
  function restoreTask(id) {
    trk("task.restore");
    setData(function (p) {
      var arch = p.personal.archived || [];
      var match = arch.filter(function (t) {
        return t.id === id;
      });
      if (match.length === 0) return p;
      var ts = p.personal.tasks || [];
      return _objectSpread(_objectSpread({}, p), {}, {
        personal: _objectSpread(_objectSpread({}, p.personal), {}, {
          tasks: ts.concat([_objectSpread(_objectSpread({}, match[0]), {}, {
            done: false,
            archivedAt: undefined
          })]),
          archived: arch.filter(function (x) {
            return x.id !== id;
          })
        })
      });
    });
  }
  function saveEditTask() {
    if (window.DataValidator) {
      var r = DataValidator.validate("task", {
        name: editTaskForm.name,
        priority: editTaskForm.priority || "normal",
        due: editTaskForm.due || null,
        cat: editTaskForm.cat
      });
      if (!r.valid) {
        showToast(r.firstError);
        return;
      }
    }
    setData(function (p) {
      var ts = p.personal.tasks || [];
      return _objectSpread(_objectSpread({}, p), {}, {
        personal: _objectSpread(_objectSpread({}, p.personal), {}, {
          tasks: ts.map(function (t) {
            return t.id === editTaskId ? _objectSpread(_objectSpread(_objectSpread({}, t), editTaskForm), {}, {
              editedAt: todayStr()
            }) : t;
          })
        })
      });
    });
    trk("task.edit");
    setEditTaskId(null);
    setEditTaskForm({});
    showToast("Task updated!", "success");
  }
  function nearestHalfHour() {
    var d = new Date();
    var m = d.getHours() * 60 + d.getMinutes();
    var rounded = Math.ceil(m / 30) * 30;
    var h = Math.floor(rounded / 60) % 24;
    var min = rounded % 60;
    return String(h).padStart(2, "0") + ":" + String(min).padStart(2, "0");
  }
  function openSchedulePicker(taskId, ds, existingTime, existingDuration) {
    if (!taskId) return;
    setScheduleTaskId(taskId);
    setScheduleForDay(ds);
    setScheduleTime(existingTime || nearestHalfHour());
    setScheduleDuration(existingDuration || 60);
    setShowTimePicker(true);
  }
  function confirmSchedule(justDate) {
    if (!scheduleTaskId || !scheduleForDay) return;
    if (justDate) {
      setData(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          personal: _objectSpread(_objectSpread({}, p.personal), {}, {
            tasks: p.personal.tasks.map(function (t) {
              return t.id === scheduleTaskId ? _objectSpread(_objectSpread({}, t), {}, {
                due: scheduleForDay,
                editedAt: todayStr()
              }) : t;
            })
          })
        });
      });
      showToast("Due date set to " + fmtDate(scheduleForDay), "success");
    } else {
      setData(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          personal: _objectSpread(_objectSpread({}, p.personal), {}, {
            tasks: p.personal.tasks.map(function (t) {
              return t.id === scheduleTaskId ? _objectSpread(_objectSpread({}, t), {}, {
                due: scheduleForDay,
                scheduledDate: scheduleForDay,
                scheduledTime: scheduleTime,
                scheduledDuration: scheduleDuration,
                editedAt: todayStr()
              }) : t;
            })
          })
        });
      });
      showToast("Scheduled for " + fmtDate(scheduleForDay) + " at " + scheduleTime, "success");
    }
    setShowTimePicker(false);
    setScheduleTaskId(null);
    setScheduleForDay(null);
  }
  function unscheduleTask() {
    if (!scheduleTaskId) return;
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        personal: _objectSpread(_objectSpread({}, p.personal), {}, {
          tasks: p.personal.tasks.map(function (t) {
            return t.id !== scheduleTaskId ? t : _objectSpread(_objectSpread({}, t), {}, {
              scheduledDate: null,
              scheduledTime: null,
              scheduledDuration: null,
              editedAt: todayStr()
            });
          })
        })
      });
    });
    showToast("Removed from calendar", "success");
    setShowTimePicker(false);
    setScheduleTaskId(null);
  }
  function saveModal() {
    try {
      // Validate before saving — validator returns user-friendly messages
      if (window.DataValidator) {
        if (modal === "add_task") {
          var r = DataValidator.validate("task", {
            name: mForm.name,
            priority: mForm.priority || "normal",
            due: mForm.due || null,
            cat: mForm.cat || "Errands"
          });
          if (!r.valid) {
            showToast(r.firstError);
            return;
          }
        }
        if (modal === "add_subject") {
          if (!mForm.name || !mForm.name.trim()) {
            showToast("Subject name can't be empty.");
            return;
          }
        }
      }
      if (modal === "add_subject") {
        trk("uni.subject_add");
        setData(function (p) {
          return _objectSpread(_objectSpread({}, p), {}, {
            uni: _objectSpread(_objectSpread({}, p.uni), {}, {
              subjects: p.uni.subjects.concat([{
                id: Date.now(),
                name: mForm.name,
                progress: 0
              }])
            })
          });
        });
      } else if (modal === "add_task") {
        trk("task.add");
        setData(function (p) {
          var ts = p.personal.tasks || [];
          return _objectSpread(_objectSpread({}, p), {}, {
            personal: _objectSpread(_objectSpread({}, p.personal), {}, {
              tasks: ts.concat([{
                id: Date.now(),
                name: mForm.name,
                cat: mForm.cat || "Errands",
                priority: mForm.priority || "normal",
                due: mForm.due || null,
                done: false,
                addedAt: todayStr(),
                editedAt: null
              }])
            })
          });
        });
      }
      setModal(null);
      setMForm({});
      showToast("Saved!", "success");
    } catch (err) {
      captureError(err, "saveModal");
    }
  }
  function updateFinance(fin) {
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        finance: fin
      });
    });
  }
  function updateShopping(sh) {
    setData(function (p) {
      return _objectSpread(_objectSpread({}, p), {}, {
        shopping: sh
      });
    });
  }
  function evColor(ev) {
    return ev.calColor || "#4285F4";
  }
  function evLabel(ev) {
    var keys = Object.keys(SUBJ);
    var match = keys.find(function (k) {
      return ev.title && ev.title.toUpperCase().includes(k.toUpperCase());
    });
    return match || ev.calName || "Google";
  }
  function renderWeek() {
    if (mob) {
      var dayEvs = visibleGcalEvents.filter(function (ev) {
        return ev.date === activeDay;
      }).sort(function (a, b) {
        return (a.time || "").localeCompare(b.time || "");
      });
      return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 4,
          overflowX: "auto",
          paddingBottom: 6,
          marginBottom: 12
        }
      }, weekDates.map(function (d, di) {
        var ds = dStr(d);
        var isTdy = ds === todayStr();
        var isActive = ds === activeDay;
        var hasEv = visibleGcalEvents.some(function (ev) {
          return ev.date === ds;
        });
        return /*#__PURE__*/React.createElement("button", {
          key: di,
          onClick: function onClick() {
            setActiveDay(ds);
          },
          style: {
            flex: "0 0 auto",
            minWidth: 44,
            padding: "8px 6px",
            borderRadius: 12,
            border: isActive ? "1px solid " + T.accent : "0.5px solid rgba(255,255,255,0.08)",
            background: isActive ? T.accentBg : isTdy ? "rgba(255,159,252,0.06)" : "rgba(255,255,255,0.02)",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            boxShadow: isActive ? "0 0 12px rgba(255,159,252,0.2)" : "none",
            transition: "background 0.12s,border 0.12s,box-shadow 0.12s"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 9,
            color: isTdy ? T.accent : T.text3,
            fontWeight: 700,
            letterSpacing: "0.04em"
          }
        }, DAYS[di]), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 16,
            fontWeight: 700,
            color: isTdy ? T.accent : isActive ? T.text : T.text2,
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: isTdy && !isActive ? "rgba(255,159,252,0.15)" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: isTdy ? "0 0 8px rgba(255,159,252,0.25)" : "none"
          }
        }, d.getDate()), hasEv && /*#__PURE__*/React.createElement("div", {
          style: {
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: isActive ? T.accent : "rgba(255,159,252,0.45)"
          }
        }));
      })), dayEvs.length === 0 ? /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: T.text3,
          padding: "16px 0",
          textAlign: "center"
        }
      }, gcalConnected ? "No events today" : "Connect Google Calendar to see events") : dayEvs.map(function (ev) {
        var col = evColor(ev);
        return /*#__PURE__*/React.createElement("div", {
          key: ev.id,
          style: {
            display: "flex",
            gap: 10,
            padding: "10px 14px",
            borderRadius: 12,
            background: "rgba(255,255,255,0.03)",
            border: "0.5px solid rgba(255,255,255,0.08)",
            marginBottom: 8,
            alignItems: "flex-start"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            width: 3,
            background: col,
            borderRadius: 2,
            alignSelf: "stretch",
            minHeight: 28,
            flexShrink: 0,
            marginTop: 2,
            boxShadow: "0 0 6px " + col + "80"
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 2
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 10,
            fontWeight: 700,
            color: col,
            letterSpacing: "0.02em"
          }
        }, evLabel(ev)), /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 10,
            color: T.text3
          }
        }, ev.time)), /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 13,
            color: T.text,
            lineHeight: 1.4
          }
        }, ev.title), ev.location && /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 10,
            color: T.text3,
            marginTop: 3,
            display: "flex",
            alignItems: "center",
            gap: 3
          }
        }, /*#__PURE__*/React.createElement(UIcon, {
          name: "pin",
          size: 9
        }), ev.location)));
      }));
    }
    var PPM = 0.26;
    var allEvs = [];
    weekDates.forEach(function (d) {
      var ds = dStr(d);
      visibleGcalEvents.filter(function (ev) {
        return ev.date === ds && !ev.allDay;
      }).forEach(function (ev) {
        allEvs.push(ev);
      });
    });
    var allT = allEvs.length > 0 ? allEvs.map(function (ev) {
      return parseTimes(ev.time);
    }) : [];
    var minH = allT.length > 0 ? Math.max(6, Math.floor(Math.min.apply(null, allT.map(function (t) {
      return t.start;
    })) / 60)) : 7;
    var maxH = allT.length > 0 ? Math.min(24, Math.ceil(Math.max.apply(null, allT.map(function (t) {
      return t.end;
    })) / 60) + 1) : 22;
    var hours = [];
    for (var h = minH; h <= maxH; h++) hours.push(h);
    var totalH = (maxH - minH) * 60 * PPM;
    var now = new Date();
    var nowMins = now.getHours() * 60 + now.getMinutes();
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 28,
        flexShrink: 0,
        position: "relative",
        height: totalH,
        marginTop: 26
      }
    }, hours.map(function (h) {
      return /*#__PURE__*/React.createElement("div", {
        key: h,
        style: {
          position: "absolute",
          top: (h - minH) * 60 * PPM - 6,
          fontSize: 8,
          color: T.text3,
          textAlign: "right",
          width: 24,
          opacity: 0.6
        }
      }, h === 12 ? "12p" : h < 12 ? h + "a" : h - 12 + "p");
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(7,1fr)",
        gap: 1
      }
    }, weekDates.map(function (d, di) {
      var ds = dStr(d);
      var isTdy = ds === todayStr();
      var isPast = new Date(ds) < new Date(todayStr());
      var timedEvs = visibleGcalEvents.filter(function (ev) {
        return ev.date === ds && !ev.allDay;
      });
      var allDayEvs = visibleGcalEvents.filter(function (ev) {
        return ev.date === ds && ev.allDay;
      });
      var isSchedTarget = !!scheduleTaskId;
      return /*#__PURE__*/React.createElement("div", {
        key: di,
        style: {
          display: "flex",
          flexDirection: "column",
          cursor: isSchedTarget ? "crosshair" : "pointer",
          borderRadius: 6,
          background: isTdy ? "rgba(255,159,252,0.05)" : isSchedTarget ? "rgba(255,159,252,0.04)" : "transparent",
          outline: isSchedTarget ? "1.5px dashed " + T.accent : "none",
          transition: "background 0.1s"
        },
        onClick: function onClick() {
          if (isSchedTarget) {
            openSchedulePicker(scheduleTaskId, ds);
          } else {
            setActiveDay(ds);
          }
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          textAlign: "center",
          marginBottom: 2,
          padding: "3px 0",
          borderRadius: 6,
          background: activeDay === ds && !isTdy ? T.accentBg : "transparent"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 8,
          color: isTdy ? T.accent : T.text3,
          fontWeight: isTdy ? 700 : 400,
          letterSpacing: "0.04em"
        }
      }, DAYS[di]), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 10,
          fontWeight: 700,
          color: isTdy ? "#fff" : isPast ? T.text3 : T.text,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: isTdy ? "#FF9FFC" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "2px auto",
          boxShadow: isTdy ? "0 0 8px rgba(255,159,252,0.55)" : "none"
        }
      }, d.getDate()), allDayEvs.map(function (ev) {
        return /*#__PURE__*/React.createElement("div", {
          key: ev.id,
          style: {
            fontSize: 6,
            background: ev.calColor + "20",
            borderLeft: "2px solid " + ev.calColor,
            borderRadius: 2,
            padding: "0 2px",
            color: ev.calColor,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            marginTop: 1
          }
        }, ev.title.slice(0, 10));
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          position: "relative",
          height: totalH,
          borderLeft: "0.5px solid rgba(255,255,255,0.06)",
          opacity: isPast ? 0.45 : 1
        }
      }, hours.map(function (h) {
        return /*#__PURE__*/React.createElement("div", {
          key: h,
          style: {
            position: "absolute",
            top: (h - minH) * 60 * PPM,
            left: 0,
            right: 0,
            borderTop: "0.5px solid rgba(255,255,255,0.05)"
          }
        });
      }), isTdy && nowMins >= minH * 60 && nowMins <= maxH * 60 && /*#__PURE__*/React.createElement("div", {
        style: {
          position: "absolute",
          top: (nowMins - minH * 60) * PPM,
          left: 0,
          right: 0,
          borderTop: "1.5px solid " + T.danger,
          zIndex: 10,
          boxShadow: "0 0 4px rgba(255,107,107,0.5)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          position: "absolute",
          left: -3,
          top: -3,
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: T.danger,
          boxShadow: "0 0 6px " + T.danger
        }
      })), timedEvs.map(function (ev) {
        var col = evColor(ev);
        var tp = parseTimes(ev.time);
        return /*#__PURE__*/React.createElement("div", {
          key: ev.id,
          style: {
            position: "absolute",
            top: (tp.start - minH * 60) * PPM,
            left: 1,
            right: 1,
            height: Math.max((tp.end - tp.start) * PPM, 10),
            borderRadius: 3,
            background: col + "18",
            borderLeft: "2px solid " + col,
            padding: "1px 3px",
            overflow: "hidden",
            boxSizing: "border-box",
            zIndex: 5
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 6.5,
            fontWeight: 700,
            color: col,
            whiteSpace: "nowrap",
            overflow: "hidden"
          }
        }, evLabel(ev)));
      }), data.personal.tasks.filter(function (t) {
        return t.scheduledDate === ds && t.scheduledTime;
      }).map(function (t) {
        var sm = toMins(t.scheduledTime);
        var em = sm + (t.scheduledDuration || 60);
        var isDone = !!t.done;
        return /*#__PURE__*/React.createElement("div", {
          key: "sched_" + t.id,
          title: (isDone ? "✓ Done · " : "") + t.name + " · " + t.scheduledTime + " (" + (t.scheduledDuration || 60) + "min)",
          style: {
            position: "absolute",
            top: Math.max((sm - minH * 60) * PPM, 0),
            left: 1,
            right: 1,
            height: Math.max((em - sm) * PPM, 10),
            borderRadius: 3,
            background: isDone ? "rgba(105,240,174,0.14)" : "rgba(255,159,252,0.18)",
            border: isDone ? "1px solid rgba(105,240,174,0.55)" : "1px dashed rgba(255,159,252,0.65)",
            padding: "1px 3px",
            overflow: "hidden",
            boxSizing: "border-box",
            zIndex: 6,
            cursor: "pointer",
            opacity: isDone ? 0.7 : 1
          },
          onClick: function onClick(e) {
            e.stopPropagation();
            openSchedulePicker(t.id, t.scheduledDate, t.scheduledTime, t.scheduledDuration);
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 6.5,
            fontWeight: 700,
            color: isDone ? T.success : T.accent,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textDecoration: isDone ? "line-through" : "none"
          }
        }, isDone ? "✓ " : "", t.name));
      })));
    })));
  }
  function card(ex) {
    return _objectSpread({
      position: "relative",
      background: cardBg,
      backdropFilter: "blur(24px) saturate(1.4)",
      WebkitBackdropFilter: "blur(24px) saturate(1.4)",
      border: "1px solid rgba(255,255,255,0.10)",
      borderRadius: 20,
      padding: "18px 20px",
      marginBottom: 12,
      boxShadow: cardShadow
    }, ex || {});
  }
  var sT = {
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 12,
    color: "#cdd5e2",
    letterSpacing: "-0.01em"
  };
  var btn = _objectSpread(_objectSpread({}, btnGlass), {}, {
    padding: "5px 12px"
  });
  var btnP = _objectSpread({}, btnGlassP);
  var inp = {
    width: "100%",
    padding: "7px 10px",
    borderRadius: 8,
    border: "0.5px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.05)",
    color: T.text,
    fontSize: 12,
    boxSizing: "border-box"
  };
  // ── Mock design-language helpers (Sapphire glass) ──
  var eyebrow = {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: T.accent
  };
  var sectLabel = {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.42)",
    marginBottom: 14
  };
  var pill = {
    fontSize: 10,
    fontWeight: 700,
    padding: "2px 9px",
    borderRadius: 999,
    background: "rgba(255,159,252,0.16)",
    color: T.accentSoft || "#ffb0f5",
    border: "1px solid rgba(255,150,245,0.4)"
  };
  var glassMini = {
    background: cardBg,
    backdropFilter: "blur(24px) saturate(1.4)",
    WebkitBackdropFilter: "blur(24px) saturate(1.4)",
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: 12,
    boxShadow: cardShadowSoft
  };
  var tagStyle = {
    academic: {
      background: "rgba(55,138,221,0.18)",
      color: "#7eb3e8"
    },
    health: {
      background: "rgba(59,109,17,0.22)",
      color: "#8ac571"
    },
    finance: {
      background: "rgba(186,117,23,0.22)",
      color: "#e8b970"
    },
    career: {
      background: "rgba(127,119,221,0.22)",
      color: "#b3acff"
    },
    personal: {
      background: "rgba(136,135,128,0.22)",
      color: "#b4b3ac"
    }
  };
  function getTagStyle(area) {
    return tagStyle[(area || "personal").toLowerCase()] || tagStyle.personal;
  }

  // Auth loading — minimal loading screen
  if (authLoading) {
    return /*#__PURE__*/React.createElement("div", {
      className: "startup-screen"
    }, /*#__PURE__*/React.createElement("div", {
      className: "startup-loader"
    }), /*#__PURE__*/React.createElement("div", {
      className: "startup-label"
    }, "Loading"));
  }

  // Login screen — shown until Google sign-in completes
  if (!authUser) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(ellipse 70% 55% at 82% 8%,rgba(210,40,190,0.30) 0%,transparent 60%),radial-gradient(ellipse 65% 60% at 12% 92%,rgba(110,15,120,0.34) 0%,transparent 62%),#0a0a0a",
        fontFamily: "'Geist',system-ui,sans-serif"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "0.5px solid rgba(255,255,255,0.16)",
        borderRadius: 20,
        padding: "40px 36px",
        textAlign: "center",
        maxWidth: 340,
        width: "90%",
        boxShadow: "0 8px 40px rgba(0,0,0,0.5)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "center",
        color: T.accent,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement(UIcon, {
      name: "sparkle",
      size: 30
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 700,
        color: T.text,
        marginBottom: 6
      }
    }, "Maya's Dashboard"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: T.text2,
        marginBottom: 28,
        lineHeight: 1.6
      }
    }, "Sign in with Google to access your dashboard and sync your data across devices."), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        var isMobileUA = /iphone|ipad|ipod|android/i.test(navigator.userAgent || "") || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
        if (isMobileUA) {
          _auth.signInWithRedirect(_googleProvider)["catch"](function (e) {
            if (window.ErrorHandler) ErrorHandler.warn("Sign-in failed: " + e.message, "auth");
          });
          return;
        }
        _auth.signInWithPopup(_googleProvider)["catch"](function (e) {
          if (e && (e.code === "auth/popup-blocked" || e.code === "auth/cancelled-popup-request" || e.code === "auth/operation-not-supported-in-this-environment")) {
            _auth.signInWithRedirect(_googleProvider)["catch"](function (e2) {
              if (window.ErrorHandler) ErrorHandler.warn("Sign-in failed: " + e2.message, "auth");
            });
            return;
          }
          if (window.ErrorHandler) ErrorHandler.warn("Sign-in failed: " + e.message, "auth");
        });
      },
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        width: "100%",
        padding: "13px 20px",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.2)",
        background: "rgba(255,255,255,0.1)",
        color: T.text,
        fontSize: 14,
        fontWeight: 600,
        cursor: "pointer",
        transition: "background 0.2s"
      },
      onMouseOver: function onMouseOver(e) {
        e.currentTarget.style.background = "rgba(255,255,255,0.18)";
      },
      onMouseOut: function onMouseOut(e) {
        e.currentTarget.style.background = "rgba(255,255,255,0.1)";
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "18",
      height: "18",
      viewBox: "0 0 48 48"
    }, /*#__PURE__*/React.createElement("path", {
      fill: "#EA4335",
      d: "M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.7 2.5 30.2 0 24 0 14.8 0 6.9 5.4 3 13.3l7.8 6C12.7 13 18 9.5 24 9.5z"
    }), /*#__PURE__*/React.createElement("path", {
      fill: "#4285F4",
      d: "M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17z"
    }), /*#__PURE__*/React.createElement("path", {
      fill: "#FBBC05",
      d: "M10.8 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.8-6A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.5 10.8l8.3-6.1z"
    }), /*#__PURE__*/React.createElement("path", {
      fill: "#34A853",
      d: "M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2 1.4-4.6 2.3-7.7 2.3-6 0-11.1-4-12.9-9.4l-8.3 6.1C6.9 42.6 14.8 48 24 48z"
    })), "Sign in with Google")));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "dashboard-reveal",
    style: {
      fontFamily: "'Geist',system-ui,sans-serif",
      minHeight: "100vh",
      background: "transparent",
      color: T.text,
      position: "relative",
      boxSizing: "border-box",
      paddingLeft: mob ? 0 : navCollapsed ? 80 : 230,
      transition: "padding-left 0.22s cubic-bezier(0.23,1,0.32,1)"
    }
  }, window.LightPillar && /*#__PURE__*/React.createElement("div", {
    className: "light-pillar-bg"
  }, /*#__PURE__*/React.createElement(LightPillar, {
    topColor: "#5227FF",
    bottomColor: "#FF9FFC",
    intensity: 1.0,
    rotationSpeed: 0.3,
    glowAmount: 0.002,
    pillarWidth: 3.7,
    pillarHeight: 0.4,
    noiseIntensity: 0.5,
    pillarRotation: 25,
    interactive: false,
    mixBlendMode: "screen",
    quality: "high"
  })), toast && /*#__PURE__*/React.createElement("div", {
    className: "toast-popup",
    style: {
      position: "fixed",
      bottom: mob ? 90 : 28,
      left: "50%",
      transform: "translateX(-50%)",
      background: toast.type === "success" ? "rgba(105,240,174,0.97)" : toast.type === "warn" ? "rgba(255,209,102,0.97)" : "rgba(255,107,107,0.97)",
      color: "#05071a",
      padding: "10px 20px",
      borderRadius: 10,
      fontSize: 13,
      fontWeight: 600,
      zIndex: 500,
      boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
      maxWidth: 320,
      textAlign: "center",
      pointerEvents: "none",
      whiteSpace: "pre-line"
    }
  }, toast.msg), errLog.length > 0 && !showErrPanel && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setShowErrPanel(true);
    },
    style: {
      position: "fixed",
      bottom: mob ? 160 : 80,
      right: 16,
      zIndex: 498,
      background: "rgba(255,107,107,0.92)",
      border: "none",
      borderRadius: 8,
      padding: "5px 10px",
      cursor: "pointer",
      fontSize: 11,
      fontWeight: 700,
      color: "#fff",
      boxShadow: "0 4px 16px rgba(255,107,107,0.5)",
      display: "flex",
      alignItems: "center",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "warn",
    size: 12
  }), errLog.length, " error", errLog.length !== 1 ? "s" : ""), showErrPanel && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      bottom: mob ? 170 : 80,
      right: 16,
      zIndex: 499,
      width: Math.min(400, window.innerWidth - 32),
      maxHeight: "60vh",
      overflowY: "auto",
      background: "rgba(10,5,5,0.98)",
      border: "1px solid rgba(255,107,107,0.5)",
      borderRadius: 12,
      padding: "12px 14px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.7)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "#ff6b6b",
      display: "inline-flex",
      alignItems: "center",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "warn",
    size: 12
  }), "Error log (", errLog.length, ")"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      padding: "1px 7px",
      borderRadius: 5,
      border: "0.5px solid rgba(255,107,107,0.4)",
      background: "transparent",
      color: "#ff6b6b",
      cursor: "pointer",
      fontSize: 10
    },
    onClick: function onClick() {
      setErrLog([]);
      setShowErrPanel(false);
    }
  }, "Clear all"), /*#__PURE__*/React.createElement("button", {
    style: {
      padding: "1px 7px",
      borderRadius: 5,
      border: "0.5px solid rgba(255,255,255,0.12)",
      background: "transparent",
      color: "#aaa",
      cursor: "pointer",
      fontSize: 10
    },
    onClick: function onClick() {
      setShowErrPanel(false);
    }
  }, "Hide"))), errLog.map(function (e) {
    return /*#__PURE__*/React.createElement("div", {
      key: e.id,
      style: {
        marginBottom: 10,
        paddingBottom: 10,
        borderBottom: "0.5px solid rgba(255,107,107,0.12)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontWeight: 600,
        color: "#ff6b6b",
        marginBottom: 2
      }
    }, e.time, " \xB7 in ", /*#__PURE__*/React.createElement("code", {
      style: {
        background: "rgba(255,107,107,0.15)",
        padding: "0 4px",
        borderRadius: 3
      }
    }, e.fn)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "#ffcdd2",
        marginBottom: e.stack ? 4 : 0,
        wordBreak: "break-word"
      }
    }, e.msg), e.stack && /*#__PURE__*/React.createElement("pre", {
      style: {
        fontSize: 9,
        color: "rgba(255,255,255,0.3)",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        margin: 0,
        lineHeight: 1.4
      }
    }, e.stack));
  })), !mob && /*#__PURE__*/React.createElement("nav", {
    style: {
      position: "fixed",
      left: 0,
      top: 0,
      bottom: 0,
      width: navCollapsed ? 68 : 218,
      zIndex: 50,
      display: "flex",
      flexDirection: "column",
      padding: navCollapsed ? "18px 10px" : "18px 14px",
      gap: 3,
      background: cardBg,
      backdropFilter: "blur(24px) saturate(1.4)",
      WebkitBackdropFilter: "blur(24px) saturate(1.4)",
      borderRight: "1px solid rgba(255,255,255,0.10)",
      boxShadow: "8px 0 32px rgba(0,0,0,0.40),inset 0 1px 0 rgba(255,255,255,0.22)",
      transition: "width 0.22s cubic-bezier(0.23,1,0.32,1)",
      overflowY: "auto",
      overflowX: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: navCollapsed ? "0 0 16px" : "2px 4px 16px",
      borderBottom: "0.5px solid rgba(255,255,255,0.08)",
      marginBottom: 10,
      justifyContent: navCollapsed ? "center" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: "50%",
      flexShrink: 0,
      overflow: "hidden",
      background: "linear-gradient(135deg,#FF9FFC,#b23aa8)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 14,
      fontWeight: 700,
      color: "#fff"
    }
  }, authUser && authUser.photoURL ? /*#__PURE__*/React.createElement("img", {
    src: authUser.photoURL,
    alt: "",
    style: {
      width: 34,
      height: 34,
      borderRadius: "50%"
    }
  }) : "M"), !navCollapsed && /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: T.text,
      letterSpacing: -0.2,
      whiteSpace: "nowrap"
    }
  }, "Maya"), /*#__PURE__*/React.createElement("div", {
    title: syncStatus === "synced" ? "Synced to cloud" : syncStatus === "syncing" ? "Saving..." : syncStatus === "loading" ? "Connecting..." : "Offline — saved locally",
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      flexShrink: 0,
      background: syncStatus === "synced" ? T.success : syncStatus === "syncing" ? T.warn : syncStatus === "loading" ? T.text3 : T.danger,
      boxShadow: syncStatus === "synced" ? "0 0 6px " + T.success : syncStatus === "syncing" ? "0 0 6px " + T.warn : "none",
      transition: "background 0.4s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text3,
      marginTop: 1
    }
  }, "Personal Dashboard"))), syncStatus === "offline" && getLatestBackup() && /*#__PURE__*/React.createElement("button", {
    onClick: restoreFromBackup,
    title: "Restore backup",
    style: {
      fontSize: 10,
      padding: navCollapsed ? "7px 0" : "5px 10px",
      marginBottom: 8,
      borderRadius: 8,
      border: "0.5px solid rgba(255,209,102,0.5)",
      background: "rgba(255,209,102,0.1)",
      color: T.warn,
      cursor: "pointer",
      fontWeight: 600,
      display: "flex",
      alignItems: "center",
      justifyContent: navCollapsed ? "center" : "flex-start",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "restore",
    size: 13
  })), !navCollapsed && "Restore backup"), NAV_PAGES.map(function (s) {
    var active = page === s;
    return /*#__PURE__*/React.createElement("button", {
      key: s,
      title: navCollapsed ? s : undefined,
      onClick: function onClick() {
        setPage(s);
      },
      style: {
        display: "flex",
        alignItems: "center",
        gap: 11,
        width: "100%",
        padding: navCollapsed ? "11px 0" : "10px 12px",
        justifyContent: navCollapsed ? "center" : "flex-start",
        borderRadius: 12,
        border: "none",
        cursor: "pointer",
        background: active ? "rgba(255,159,252,0.14)" : "transparent",
        color: active ? T.text : T.text2,
        fontSize: 13,
        fontWeight: active ? 600 : 500,
        position: "relative",
        textAlign: "left",
        transition: "background 0.15s,color 0.15s"
      },
      onMouseOver: function onMouseOver(e) {
        if (!active) e.currentTarget.style.background = "rgba(225,234,255,0.06)";
      },
      onMouseOut: function onMouseOut(e) {
        if (!active) e.currentTarget.style.background = "transparent";
      }
    }, active && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: 0,
        top: "22%",
        bottom: "22%",
        width: 3,
        borderRadius: "0 3px 3px 0",
        background: T.accent
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        color: active ? T.accent : T.text2
      }
    }, /*#__PURE__*/React.createElement(NavGlyph, {
      name: s
    })), !navCollapsed && /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        whiteSpace: "nowrap"
      }
    }, s));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      paddingTop: 10,
      borderTop: "0.5px solid rgba(255,255,255,0.08)",
      display: "flex",
      flexDirection: "column",
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: exportData,
    title: "Download all your data as JSON backup",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      width: "100%",
      padding: navCollapsed ? "10px 0" : "9px 12px",
      justifyContent: navCollapsed ? "center" : "flex-start",
      borderRadius: 12,
      border: "none",
      cursor: "pointer",
      background: "transparent",
      color: T.text2,
      fontSize: 12.5,
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3v12M7 11l5 4 5-4M5 21h14"
  }))), !navCollapsed && /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: "nowrap"
    }
  }, "Export data")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      _auth.signOut();
    },
    title: "Sign out",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      width: "100%",
      padding: navCollapsed ? "10px 0" : "9px 12px",
      justifyContent: navCollapsed ? "center" : "flex-start",
      borderRadius: 12,
      border: "none",
      cursor: "pointer",
      background: "transparent",
      color: T.text2,
      fontSize: 12.5,
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
  }))), !navCollapsed && /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: "nowrap"
    }
  }, "Sign out")), /*#__PURE__*/React.createElement("button", {
    onClick: toggleNav,
    title: navCollapsed ? "Expand sidebar" : "Collapse sidebar",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      width: "100%",
      padding: navCollapsed ? "10px 0" : "9px 12px",
      justifyContent: navCollapsed ? "center" : "flex-start",
      borderRadius: 12,
      border: "none",
      cursor: "pointer",
      background: "transparent",
      color: T.text3,
      fontSize: 12.5,
      fontWeight: 500,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexShrink: 0,
      transform: navCollapsed ? "rotate(180deg)" : "none",
      transition: "transform 0.22s cubic-bezier(0.23,1,0.32,1)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 6l-6 6 6 6"
  }))), !navCollapsed && /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: "nowrap"
    }
  }, "Collapse")), !navCollapsed && appVersion && /*#__PURE__*/React.createElement("div", {
    onClick: function onClick() {
      trk("version.click");
    },
    title: "Released " + appVersion.date,
    style: {
      fontSize: 9,
      color: T.text3,
      opacity: 0.6,
      padding: "6px 12px 0",
      letterSpacing: 0.3,
      cursor: "pointer",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, appVersion.version))), !mob && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setForceMob(true);
    },
    style: {
      position: "fixed",
      bottom: 24,
      right: 24,
      zIndex: 200,
      padding: "10px 16px",
      borderRadius: 99,
      border: "1px solid rgba(255,159,252,0.5)",
      background: "rgba(14,16,40,0.95)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      color: T.accent,
      cursor: "pointer",
      fontSize: 12,
      fontWeight: 700,
      boxShadow: "0 4px 16px rgba(0,0,0,0.35)",
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "phone",
    size: 14
  })), "Mobile view"), mob && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 16px",
      background: "rgba(5,7,26,0.85)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderBottom: "0.5px solid rgba(255,159,252,0.2)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      boxShadow: "0 2px 20px rgba(0,0,0,0.4)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: T.accent,
      textShadow: "0 0 12px rgba(255,159,252,0.6)"
    }
  }, page), !rawMob && /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setForceMob(false);
    },
    style: _objectSpread(_objectSpread({}, btn), {}, {
      padding: "5px 10px",
      borderRadius: 8,
      display: "flex",
      alignItems: "center",
      gap: 5
    })
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "desktop",
    size: 13
  })), "Desktop view")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: mob ? "10px 12px" : "24px 28px",
      maxWidth: mob ? 430 : 1180,
      margin: "0 auto",
      position: "relative",
      zIndex: 1,
      paddingBottom: mob ? 80 : 40
    }
  }, page === "Dashboard" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: mob ? 20 : 24,
      fontWeight: 800,
      letterSpacing: "-0.02em",
      color: "#eef3fb"
    }
  }, function () {
    var h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  }(), ", Maya"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "#7a85a0",
      marginTop: 4
    }
  }, new Date().toLocaleDateString("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      columnCount: mob ? 1 : 3,
      columnGap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: card({
      columnSpan: "all",
      breakInside: "avoid",
      padding: "16px 20px"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: T.text,
      letterSpacing: "-0.01em"
    }
  }, new Date(dStr(weekDates[0])).toLocaleDateString("en-AU", {
    month: "long",
    year: "numeric"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: T.text3,
      marginTop: 1
    }
  }, fmtDate(dStr(weekDates[0])), " \u2014 ", fmtDate(dStr(weekDates[6])))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      alignItems: "center"
    }
  }, gcalReady && !gcalConnected && /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      fontSize: 10,
      color: "#4285F4",
      border: "0.5px solid rgba(66,133,244,0.35)",
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }),
    onClick: function onClick() {
      window.GCalSync && window.GCalSync.connect();
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "calendar",
    size: 10
  }), "Connect"), gcalConnected && /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      fontSize: 10,
      color: T.text2,
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }),
    onClick: function onClick() {
      setShowCalPicker(true);
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "calendar",
    size: 10
  }), gcalEvents.length), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      padding: "4px 10px",
      fontSize: 13
    }),
    onClick: function onClick() {
      setWkOff(function (o) {
        return o - 1;
      });
    }
  }, "\u2190"), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      padding: "4px 10px",
      color: wkOff === 0 ? T.accent : T.text2,
      border: wkOff === 0 ? "0.5px solid rgba(255,159,252,0.4)" : "0.5px solid rgba(255,255,255,0.12)"
    }),
    onClick: function onClick() {
      setWkOff(0);
      setActiveDay(todayStr());
    }
  }, "Today"), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      padding: "4px 10px",
      fontSize: 13
    }),
    onClick: function onClick() {
      setWkOff(function (o) {
        return o + 1;
      });
    }
  }, "\u2192"))), renderWeek(), gcalCalendars.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap",
      marginTop: 10,
      paddingTop: 8,
      borderTop: "0.5px solid " + T.border
    }
  }, gcalCalendars.slice(0, 6).map(function (cal) {
    return /*#__PURE__*/React.createElement("div", {
      key: cal.id,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 6,
        height: 6,
        borderRadius: 2,
        background: cal.backgroundColor || "#4285F4"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        color: T.text3
      }
    }, cal.summary));
  }))), /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "ShoppingHome"
  }, /*#__PURE__*/React.createElement(ShoppingHomeCard, {
    items: data.shopping || [],
    onUpdate: updateShopping,
    onOpen: function onOpen() {
      setPage("Shopping");
    },
    cardStyle: card({
      breakInside: "avoid"
    }),
    mob: mob
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      breakInside: "avoid",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(WeatherWidget, {
    mob: mob
  })), function () {
    var finMonth = todayStr().slice(0, 7);
    var fin = data.finance || {};
    var finSources = fin.sources || [{
      id: 1,
      name: "Casual role",
      amount: 0
    }];
    var finSrcAmounts = (fin.monthlyIncome || {})[finMonth] || {};
    var finIncome = finSources.reduce(function (a, s) {
      var amt = finSrcAmounts[s.id] !== undefined ? Number(finSrcAmounts[s.id]) : Number(s.amount) || 0;
      return a + amt;
    }, 0);
    var finMonthOverrides = (fin.monthlyRecurringOverrides || {})[finMonth] || {};
    var finRecurring = (fin.recurringTemplates || []).filter(function (t) {
      return !(finMonthOverrides[t.id] && finMonthOverrides[t.id].excluded);
    }).map(function (t) {
      var ov = finMonthOverrides[t.id];
      return _objectSpread(_objectSpread({}, t), {}, {
        amount: ov && ov.amount !== undefined ? ov.amount : t.amount,
        isRecurring: true
      });
    });
    var finOneOff = (fin.expenses || []).filter(function (e) {
      return e.month === finMonth;
    });
    var finAll = finRecurring.concat(finOneOff);
    var finExpenses = finAll.reduce(function (a, e) {
      return a + Number(e.amount);
    }, 0);
    var finTop = finAll.slice().sort(function (a, b) {
      return Number(b.amount) - Number(a.amount);
    }).slice(0, 3);
    var finBills = finRecurring.slice().sort(function (a, b) {
      return (a.dueDay || 99) - (b.dueDay || 99);
    }).slice(0, 3);
    var finBillsTotal = finRecurring.reduce(function (a, e) {
      return a + Number(e.amount);
    }, 0);
    var finCatCol = {
      Bills: T.accent,
      Food: T.success,
      Fun: "#b3acff",
      Other: T.warn
    };
    var finPct = finIncome > 0 ? Math.min(100, Math.round(finExpenses / finIncome * 100)) : 0;
    return /*#__PURE__*/React.createElement("div", {
      className: "card-rim",
      ref: glassAttach,
      style: card({
        breakInside: "avoid"
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: sT
    }, "Finance"), /*#__PURE__*/React.createElement("button", {
      style: editPill,
      onClick: function onClick() {
        setPage("Finance");
      }
    }, "View \u2192")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: T.text3
      }
    }, "Spent this month"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text2
      }
    }, "$", finExpenses.toLocaleString("en-AU"), " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: T.text3
      }
    }, "/ $", finIncome.toLocaleString("en-AU")))), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        borderRadius: 99,
        background: T.bg3,
        overflow: "hidden",
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: finPct + "%",
        height: "100%",
        borderRadius: 99,
        background: "linear-gradient(90deg," + T.accent + ",#bf10fe)"
      }
    })), finTop.length === 0 && finBills.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: T.text2
      }
    }, "Nothing logged yet \u2014 add it on the Finance tab"), finTop.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: T.text3,
        fontWeight: 700,
        marginBottom: 6,
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, "Top expenses"), finTop.map(function (e) {
      return /*#__PURE__*/React.createElement("div", {
        key: e.id || e.name,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "5px 0"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: finCatCol[e.cat] || T.text3,
          flexShrink: 0
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          fontSize: 11,
          color: T.text,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      }, e.name), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: T.text2,
          fontWeight: 600
        }
      }, "$", Number(e.amount).toLocaleString("en-AU")));
    })), finBills.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: T.text3,
        fontWeight: 700,
        margin: "12px 0 6px",
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, "Upcoming bills"), finBills.map(function (b) {
      return /*#__PURE__*/React.createElement("div", {
        key: b.id,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "5px 0"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: T.accent,
          flexShrink: 0
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          fontSize: 11,
          color: T.text,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      }, b.name), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: T.text2,
          fontWeight: 600
        }
      }, "$", Number(b.amount).toLocaleString("en-AU")));
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: 10,
        paddingTop: 10,
        borderTop: "0.5px solid " + T.border
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: T.text3
      }
    }, "Total bills"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: T.text,
        fontWeight: 700
      }
    }, "$", finBillsTotal.toLocaleString("en-AU"), "/mo"))));
  }(), /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: card({
      breakInside: "avoid"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: sT
  }, "Upcoming assessments"), upcoming.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text2
    }
  }, "All clear \u2713") : upcoming.map(function (a) {
    var days = daysBetween(a.date);
    var col = SCOL[a.subject] || T.accent;
    var dayLabel = days === 0 ? "Today" : days === 1 ? "Tomorrow" : days <= 13 ? WX_DAYS[new Date(a.date + "T00:00").getDay()] + " · " + days + " days" : fmtDate(a.date);
    return /*#__PURE__*/React.createElement("div", {
      key: a.id,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 10px",
        borderRadius: 8,
        background: T.bg3,
        border: "0.5px solid " + T.border,
        marginBottom: 6,
        cursor: "pointer"
      },
      onClick: function onClick() {
        setPage("Uni");
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: col,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 12,
        color: T.text,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: col,
        fontWeight: 700
      }
    }, a.subject), " — ", a.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: days <= 3 ? T.danger : T.text2,
        fontWeight: 600,
        flexShrink: 0,
        whiteSpace: "nowrap"
      }
    }, dayLabel));
  })), /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: card({
      breakInside: "avoid"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: sT
  }, "Tasks"), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, editPill), {}, {
      fontSize: 14,
      padding: "2px 12px"
    }),
    onClick: function onClick() {
      setModal("add_task");
      setMForm({
        priority: "normal",
        cat: "Errands"
      });
    }
  }, "+")), urgTasks.length === 0 && normTasks.length === 0 && doneTasks.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text2
    }
  }, "All clear \u2713"), scheduleTaskId && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.accent,
      marginBottom: 6,
      padding: "3px 8px",
      borderRadius: 6,
      background: T.accentBg,
      border: "0.5px solid rgba(255,159,252,0.3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", null, "Tap a calendar day to schedule (or ESC)"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setScheduleTaskId(null);
    },
    title: "Cancel scheduling",
    style: {
      background: "none",
      border: "none",
      color: T.accent,
      cursor: "pointer",
      fontSize: 14,
      padding: "0 4px",
      lineHeight: 1,
      fontWeight: 700
    }
  }, "\xD7")), urgTasks.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.danger,
      fontWeight: 700,
      marginBottom: 6,
      textTransform: "uppercase",
      letterSpacing: 0.5
    }
  }, "Urgent"), urgTasks.map(function (t) {
    var urg = taskUrg(t);
    var isActive = scheduleTaskId === t.id;
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "glow-item",
      style: {
        display: "flex",
        gap: 9,
        marginBottom: 7,
        alignItems: "flex-start",
        padding: "10px 12px",
        borderRadius: 12,
        background: isActive ? "rgba(255,159,252,0.12)" : "rgba(225,234,255,0.04)",
        border: "1px solid " + (isActive ? "rgba(255,159,252,0.5)" : "rgba(255,255,255,0.07)"),
        boxShadow: "inset 10px 0 9px -8px " + TUC[urg],
        cursor: "default",
        transition: "background 0.15s"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: t.done,
      onChange: function onChange() {
        toggleTask(t.id);
      },
      style: {
        accentColor: T.accent,
        marginTop: 2,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        fontWeight: 500,
        color: T.text,
        textDecoration: t.done ? "line-through" : "none"
      }
    }, t.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: TUC[urg]
      }
    }, taskLabel(t))), /*#__PURE__*/React.createElement("button", {
      style: {
        background: "none",
        border: "none",
        padding: "2px 4px",
        cursor: "pointer",
        color: scheduleTaskId === t.id ? T.accent : T.text3,
        fontSize: 14,
        flexShrink: 0,
        lineHeight: 1,
        opacity: scheduleTaskId === t.id ? 1 : 0.45,
        transition: "opacity 0.15s,color 0.15s"
      },
      title: "Schedule",
      onClick: function onClick(e) {
        e.stopPropagation();
        if (scheduleTaskId === t.id) {
          setScheduleTaskId(null);
        } else {
          trk("task.schedule");
          setScheduleTaskId(t.id);
          showToast("Tap a calendar day to schedule (or ESC)", "warn");
        }
      }
    }, "\u283F"));
  })), normTasks.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.text3,
      fontWeight: 700,
      marginBottom: 6,
      marginTop: 8,
      textTransform: "uppercase",
      letterSpacing: 0.5
    }
  }, "Normal"), normTasks.map(function (t) {
    var urg = taskUrg(t);
    var isActive = scheduleTaskId === t.id;
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "glow-item",
      style: {
        display: "flex",
        gap: 9,
        marginBottom: 7,
        alignItems: "flex-start",
        padding: "10px 12px",
        borderRadius: 12,
        background: isActive ? "rgba(255,159,252,0.12)" : "rgba(225,234,255,0.04)",
        border: "1px solid " + (isActive ? "rgba(255,159,252,0.5)" : "rgba(255,255,255,0.07)"),
        boxShadow: "inset 10px 0 9px -8px " + TUC[urg],
        cursor: "default",
        transition: "background 0.15s"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: t.done,
      onChange: function onChange() {
        toggleTask(t.id);
      },
      style: {
        accentColor: T.accent,
        marginTop: 2,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        fontWeight: 500,
        color: T.text,
        textDecoration: t.done ? "line-through" : "none"
      }
    }, t.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: TUC[urg]
      }
    }, taskLabel(t))), /*#__PURE__*/React.createElement("button", {
      style: {
        background: "none",
        border: "none",
        padding: "2px 4px",
        cursor: "pointer",
        color: scheduleTaskId === t.id ? T.accent : T.text3,
        fontSize: 14,
        flexShrink: 0,
        lineHeight: 1,
        opacity: scheduleTaskId === t.id ? 1 : 0.45,
        transition: "opacity 0.15s,color 0.15s"
      },
      title: "Schedule",
      onClick: function onClick(e) {
        e.stopPropagation();
        if (scheduleTaskId === t.id) {
          setScheduleTaskId(null);
        } else {
          trk("task.schedule");
          setScheduleTaskId(t.id);
          showToast("Tap a calendar day to schedule (or ESC)", "warn");
        }
      }
    }, "\u283F"));
  })), doneTasks.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.text3,
      fontWeight: 700,
      marginBottom: 6,
      marginTop: 8,
      textTransform: "uppercase",
      letterSpacing: 0.5
    }
  }, "Done"), doneTasks.map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        display: "flex",
        gap: 7,
        marginBottom: 5,
        alignItems: "center",
        opacity: 0.45
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: true,
      onChange: function onChange() {
        toggleTask(t.id);
      },
      style: {
        accentColor: T.accent,
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text3,
        textDecoration: "line-through"
      }
    }, t.name));
  })))), appVersion && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "10px 0 2px",
      fontSize: 10,
      color: T.text3,
      opacity: 0.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: function onClick() {
      trk("version.click");
    },
    title: "Released " + appVersion.date,
    style: {
      cursor: "pointer"
    }
  }, appVersion.version), " · ", /*#__PURE__*/React.createElement("a", {
    href: "https://github.com/jaydenpineda30-glitch/Main/releases",
    target: "_blank",
    rel: "noreferrer",
    style: {
      color: T.text3,
      textDecoration: "none"
    }
  }, "patch notes \u2197"))), page === "Uni" && /*#__PURE__*/React.createElement("div", null, function () {
    var assessments = data.uni.assessments || SYLLABUS_ASSESSMENTS;
    var totalA = assessments.length;
    var doneA = assessments.filter(function (a) {
      return a.done;
    }).length;
    var UNI_KEYS = ["uni", "tafe", "rmit", "university", "curtin", "monash", "deakin", "uts", "usyd", "uq", "uwa", "anu", "unsw", "federation"];
    function isUniCalEv(ev) {
      return ev.calName && UNI_KEYS.some(function (k) {
        return ev.calName.toLowerCase().includes(k);
      });
    }
    var uc28 = new Date();
    uc28.setDate(uc28.getDate() + 28);
    var ucEnd = dStr(uc28);
    var upcomingClasses = dedupedEvents.filter(function (ev) {
      return isUniCalEv(ev) && !isAssessmentEvent(ev) && !ev.allDay && ev.date >= todayStr() && ev.date <= ucEnd;
    }).sort(function (a, b) {
      return a.date.localeCompare(b.date) || (a.time || "").localeCompare(b.time || "");
    });
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "card-rim",
      style: card()
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: sT
    }, "Subjects"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: T.text3,
        marginTop: 2
      }
    }, subjectDefs.length === 0 ? "None yet — add your units to colour-code everything" : subjectDefs.length + (subjectDefs.length === 1 ? " subject" : " subjects"))), /*#__PURE__*/React.createElement("button", {
      style: editPill,
      onClick: function onClick() {
        setShowSubjects(function (v) {
          return !v;
        });
      }
    }, showSubjects ? "Hide ▲" : subjectDefs.length === 0 ? "Add ▼" : "Manage ▼")), !showSubjects && subjectDefs.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 6,
        marginTop: 12
      }
    }, subjectDefs.map(function (s) {
      return /*#__PURE__*/React.createElement("div", {
        key: s.code,
        title: s.name,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "4px 10px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.04)",
          border: "0.5px solid " + s.color + "55"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: s.color,
          boxShadow: "0 0 7px " + s.color
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 600,
          color: T.text2
        }
      }, s.code));
    })), showSubjects && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14
      }
    }, subjectDefs.map(function (s) {
      var isEd = editSubjCode === s.code;
      return /*#__PURE__*/React.createElement("div", {
        key: s.code,
        style: {
          padding: "9px 11px",
          borderRadius: 10,
          background: T.bg3,
          border: "0.5px solid " + (isEd ? s.color + "66" : T.border),
          marginBottom: 6
        }
      }, isEd ? /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 6
        }
      }, /*#__PURE__*/React.createElement("input", {
        style: _objectSpread(_objectSpread({}, inp), {}, {
          padding: "7px 10px",
          fontSize: 12
        }),
        placeholder: "Full subject name",
        value: s.name,
        onChange: function onChange(ev) {
          updateSubject(s.code, {
            name: ev.target.value
          });
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexWrap: "wrap",
          gap: 5
        }
      }, SUBJ_SWATCHES.map(function (c) {
        return /*#__PURE__*/React.createElement("button", {
          key: c,
          title: c,
          onClick: function onClick() {
            updateSubject(s.code, {
              color: c
            });
          },
          style: {
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: c,
            cursor: "pointer",
            border: s.color === c ? "2px solid #fff" : "1px solid rgba(255,255,255,0.18)",
            boxShadow: s.color === c ? "0 0 9px " + c : "none",
            padding: 0
          }
        });
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 6
        }
      }, /*#__PURE__*/React.createElement("button", {
        style: _objectSpread(_objectSpread({}, editPill), {}, {
          flex: 1,
          justifyContent: "center"
        }),
        onClick: function onClick() {
          setEditSubjCode(null);
        }
      }, "Done"), /*#__PURE__*/React.createElement("button", {
        style: _objectSpread(_objectSpread({}, editPill), {}, {
          color: T.danger,
          border: "1px solid rgba(255,107,107,0.35)"
        }),
        onClick: function onClick() {
          deleteSubject(s.code);
          setEditSubjCode(null);
        }
      }, "Delete"))) : /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 9,
          cursor: "pointer"
        },
        onClick: function onClick() {
          setEditSubjCode(s.code);
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: s.color,
          boxShadow: "0 0 7px " + s.color,
          flexShrink: 0
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          fontWeight: 700,
          color: T.text,
          flexShrink: 0
        }
      }, s.code), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: T.text3,
          flex: 1,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      }, s.name), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: T.text3,
          flexShrink: 0
        }
      }, "Edit")));
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "10px 11px",
        borderRadius: 10,
        background: "rgba(255,159,252,0.05)",
        border: "0.5px dashed rgba(255,159,252,0.3)",
        marginTop: subjectDefs.length ? 8 : 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginBottom: 7
      }
    }, /*#__PURE__*/React.createElement("input", {
      style: _objectSpread(_objectSpread({}, inp), {}, {
        padding: "7px 10px",
        fontSize: 12,
        flex: "0 0 34%"
      }),
      placeholder: "Code",
      value: subjForm.code,
      onChange: function onChange(ev) {
        setSubjForm(function (f) {
          return _objectSpread(_objectSpread({}, f), {}, {
            code: ev.target.value
          });
        });
      }
    }), /*#__PURE__*/React.createElement("input", {
      style: _objectSpread(_objectSpread({}, inp), {}, {
        padding: "7px 10px",
        fontSize: 12,
        flex: 1,
        minWidth: 0
      }),
      placeholder: "Full name",
      value: subjForm.name,
      onChange: function onChange(ev) {
        setSubjForm(function (f) {
          return _objectSpread(_objectSpread({}, f), {}, {
            name: ev.target.value
          });
        });
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 5,
        marginBottom: 8
      }
    }, SUBJ_SWATCHES.map(function (c) {
      return /*#__PURE__*/React.createElement("button", {
        key: c,
        title: c,
        onClick: function onClick() {
          setSubjForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              color: c
            });
          });
        },
        style: {
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: c,
          cursor: "pointer",
          border: subjForm.color === c ? "2px solid #fff" : "1px solid rgba(255,255,255,0.18)",
          boxShadow: subjForm.color === c ? "0 0 9px " + c : "none",
          padding: 0
        }
      });
    })), /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, btnGlassP), {}, {
        width: "100%",
        justifyContent: "center",
        padding: "8px 10px",
        opacity: subjForm.code.trim() ? 1 : 0.45
      }),
      onClick: function onClick() {
        if (!subjForm.code.trim()) return;
        if (addSubject(subjForm.code, subjForm.name, subjForm.color)) {
          setSubjForm({
            code: "",
            name: "",
            color: SUBJ_SWATCHES[(subjectDefs.length + 1) % SUBJ_SWATCHES.length]
          });
        } else if (window.showToast) {
          showToast("That subject code already exists", "error");
        }
      }
    }, "+ Add subject")), typeDefs.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14,
        paddingTop: 12,
        borderTop: "0.5px solid " + T.border
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9.5,
        fontWeight: 700,
        color: T.text3,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        marginBottom: 7
      }
    }, "Your assessment types"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 6
      }
    }, typeDefs.map(function (t) {
      return /*#__PURE__*/React.createElement("div", {
        key: t,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "3px 7px 3px 9px",
          borderRadius: 999,
          background: "rgba(179,172,255,0.10)",
          border: "0.5px solid rgba(179,172,255,0.28)"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          fontWeight: 700,
          color: "#c9c3ff",
          letterSpacing: "0.03em"
        }
      }, t), /*#__PURE__*/React.createElement("button", {
        title: "Remove " + t,
        onClick: function onClick() {
          deleteTypeDef(t);
        },
        style: {
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
          color: T.text3,
          fontSize: 11,
          lineHeight: 1
        }
      }, "\u2715"));
    }))))), /*#__PURE__*/React.createElement("div", {
      className: "card-rim",
      ref: glassAttach,
      style: card()
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: totalA > 0 ? 10 : 0
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: sT
    }, "Assessments"), totalA > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: T.text3,
        marginTop: 2
      }
    }, doneA, " of ", totalA, " complete")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, btn), {}, {
        fontSize: 10
      }),
      onClick: function onClick() {
        setShowAddAssess(true);
      }
    }, "+ Add"), /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, editPill), {}, {
        borderColor: "rgba(255,159,252,0.4)"
      }),
      onClick: function onClick() {
        setShowSyllabusImport(true);
      }
    }, /*#__PURE__*/React.createElement(UIcon, {
      name: "upload",
      size: 11
    }), "Import"))), totalA > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        height: 2,
        borderRadius: 1,
        background: "rgba(255,255,255,0.06)",
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "bar-reveal",
      style: {
        height: "100%",
        borderRadius: 1,
        background: doneA === totalA ? "#69f0ae" : "#FF9FFC",
        width: Math.round(doneA / totalA * 100) + "%",
        transition: "width 0.4s cubic-bezier(0.23,1,0.32,1)"
      }
    })), assessments.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        padding: "36px 0 24px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: T.text2,
        marginBottom: 14
      }
    }, "No assessments this semester"), /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, editPill), {}, {
        borderColor: "rgba(255,159,252,0.4)",
        padding: "6px 16px"
      }),
      onClick: function onClick() {
        setShowSyllabusImport(true);
      }
    }, /*#__PURE__*/React.createElement(UIcon, {
      name: "upload",
      size: 11
    }), " Import syllabus")) : function () {
      var upcoming2 = assessments.filter(function (a) {
        return !a.done && daysBetween(a.date) >= 0;
      }).sort(function (a, b) {
        return a.date.localeCompare(b.date);
      });
      var overdue = assessments.filter(function (a) {
        return !a.done && daysBetween(a.date) < 0;
      }).sort(function (a, b) {
        return b.date.localeCompare(a.date);
      });
      var done2 = assessments.filter(function (a) {
        return a.done;
      }).sort(function (a, b) {
        return b.date.localeCompare(a.date);
      });
      return upcoming2.concat(overdue).concat(done2).map(function (a) {
        var days = daysBetween(a.date);
        var badge = typeBadge(a.type);
        var isUrg = !a.done && days >= 0 && days <= 3;
        var isPast = !a.done && days < 0;
        var dayLabel = days === 0 ? "Today" : days === 1 ? "Tomorrow" : days <= 13 ? WX_DAYS[new Date(a.date + "T00:00").getDay()] + " · " + days + "d" : fmtDate(a.date);
        var dotCol = a.done ? "#69f0ae" : isPast ? "#ff6b6b" : isUrg ? "#ffd166" : "#FF9FFC";
        var dotGlow = a.done ? "0 0 6px #69f0ae" : isPast ? "0 0 6px #ff6b6b" : isUrg ? "0 0 5px #ffd166" : "0 0 6px #FF9FFC";
        var barCol = isPast ? T.danger : a.done ? "#69f0ae" : "#FF9FFC";
        return /*#__PURE__*/React.createElement("div", {
          key: a.id,
          style: {
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 12px",
            paddingLeft: 14,
            borderRadius: 8,
            background: T.bg3,
            border: "0.5px solid " + (isPast && !a.done ? "rgba(255,107,107,0.2)" : T.border),
            marginBottom: 5,
            opacity: a.done ? 0.5 : 1,
            overflow: "hidden",
            transition: "all 0.15s"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 5,
            bottom: 5,
            width: 2,
            borderRadius: 1,
            background: barCol,
            opacity: a.done ? 0.35 : isPast ? 1 : 0.7
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            width: 18,
            height: 18,
            borderRadius: 5,
            border: "1.5px solid " + (a.done ? "#69f0ae" : T.border2),
            background: a.done ? "#69f0ae" : "transparent",
            cursor: "pointer",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          },
          onClick: function onClick() {
            toggleAssessmentDone(a.id);
          }
        }, a.done && /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 10,
            color: "#05071a",
            fontWeight: 700
          }
        }, "\u2713")), /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1,
            minWidth: 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 9,
            fontWeight: 700,
            color: T.text3,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            marginRight: 6
          }
        }, a.subject), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 12,
            color: a.done ? T.text3 : T.text,
            textDecoration: a.done ? "line-through" : "none"
          }
        }, a.name)), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 9,
            fontWeight: 600,
            color: T.text3,
            background: "rgba(255,255,255,0.05)",
            border: "0.5px solid rgba(255,255,255,0.10)",
            padding: "2px 7px",
            borderRadius: 999,
            flexShrink: 0,
            whiteSpace: "nowrap"
          }
        }, badge.label), /*#__PURE__*/React.createElement("div", {
          style: {
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: dotCol,
            boxShadow: dotGlow,
            flexShrink: 0
          }
        }), /*#__PURE__*/React.createElement("span", {
          style: {
            fontSize: 10,
            color: T.text3,
            flexShrink: 0,
            whiteSpace: "nowrap",
            minWidth: 56,
            textAlign: "right"
          }
        }, a.done ? fmtDate(a.date) : isPast ? Math.abs(days) + "d overdue" : dayLabel), /*#__PURE__*/React.createElement("button", {
          style: {
            background: "none",
            border: "none",
            color: T.text3,
            cursor: "pointer",
            fontSize: 13,
            padding: "0 2px",
            flexShrink: 0,
            opacity: 0.4,
            lineHeight: 1
          },
          onClick: function onClick() {
            removeAssessment(a.id);
          }
        }, "\xD7"));
      });
    }()), /*#__PURE__*/React.createElement("div", {
      className: "card-rim",
      ref: glassAttach,
      style: card()
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: sT
    }, "Upcoming Classes"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: T.text3
      }
    }, "next 28 days")), upcomingClasses.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: T.text2
      }
    }, gcalConnected ? "No upcoming classes in the next 28 days." : "Connect Google Calendar to see your schedule.") : function () {
      var lastDate2 = "";
      return upcomingClasses.map(function (ev) {
        var showDate = ev.date !== lastDate2;
        lastDate2 = ev.date;
        var col = evColor(ev);
        var isToday = ev.date === todayStr();
        return /*#__PURE__*/React.createElement("div", {
          key: ev.id
        }, showDate && /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 10,
            fontWeight: 600,
            color: isToday ? T.accent : T.text2,
            marginTop: 10,
            marginBottom: 6,
            paddingTop: 8,
            borderTop: "0.5px solid " + T.border
          }
        }, isToday ? "Today — " : "", new Date(ev.date + "T12:00:00").toLocaleDateString("en-AU", {
          weekday: "long",
          day: "numeric",
          month: "short"
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            gap: 10,
            marginBottom: 10,
            alignItems: "flex-start"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            width: 2,
            borderRadius: 2,
            background: col,
            alignSelf: "stretch",
            minHeight: 28,
            flexShrink: 0
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 10,
            fontWeight: 700,
            color: T.text2,
            marginBottom: 1
          }
        }, evLabel(ev)), /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 12,
            color: T.text,
            lineHeight: 1.5
          }
        }, ev.title), ev.description && /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 10,
            color: T.text3,
            marginTop: 2,
            lineHeight: 1.4
          }
        }, ev.description.slice(0, 120), ev.description.length > 120 ? "…" : ""), /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 10,
            color: T.text3,
            marginTop: 2
          }
        }, ev.time))));
      });
    }()));
  }()), page === "Personal" && /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: card()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: sT
  }, "Tasks"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, doneTasks.length > 0 && /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      color: T.success,
      borderColor: T.success + "50"
    }),
    onClick: archiveDone
  }, "Archive done"), /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: function onClick() {
      setModal("add_task");
      setMForm({
        priority: "normal",
        cat: "Errands"
      });
    }
  }, "+ Task"))), editTaskId && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14,
      padding: "10px 12px",
      background: T.bg3,
      borderRadius: 8,
      border: "0.5px solid " + T.accent + "40"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.accent,
      marginBottom: 8,
      fontWeight: 500
    }
  }, "Editing task"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    style: inp,
    value: editTaskForm.name || "",
    onChange: function onChange(ev) {
      setEditTaskForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          name: ev.target.value
        });
      });
    },
    placeholder: "Task name"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("select", {
    style: inp,
    value: editTaskForm.cat || "Errands",
    onChange: function onChange(ev) {
      setEditTaskForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          cat: ev.target.value
        });
      });
    }
  }, TASK_CATS.map(function (c) {
    return /*#__PURE__*/React.createElement("option", {
      key: c
    }, c);
  })), /*#__PURE__*/React.createElement("select", {
    style: inp,
    value: editTaskForm.priority || "normal",
    onChange: function onChange(ev) {
      setEditTaskForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          priority: ev.target.value
        });
      });
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "normal"
  }, "Normal"), /*#__PURE__*/React.createElement("option", {
    value: "urgent"
  }, "Urgent")), /*#__PURE__*/React.createElement("input", {
    type: "date",
    style: inp,
    value: editTaskForm.due || "",
    onChange: function onChange(ev) {
      setEditTaskForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          due: ev.target.value
        });
      });
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: function onClick() {
      setEditTaskId(null);
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    style: btnP,
    onClick: saveEditTask
  }, "Save")))), data.personal.tasks.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text2
    }
  }, "No tasks yet."), ["urgent", "normal"].map(function (pri) {
    var tasks = data.personal.tasks.filter(function (t) {
      return t.priority === pri;
    }).sort(function (a, b) {
      return new Date(a.due || "9999") - new Date(b.due || "9999");
    });
    if (tasks.length === 0) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: pri,
      style: {
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        fontWeight: 700,
        color: pri === "urgent" ? T.danger : T.text3,
        marginBottom: 8,
        textTransform: "uppercase",
        letterSpacing: 0.5
      }
    }, pri), tasks.map(function (t) {
      var urg = taskUrg(t);
      var col = TUC[urg];
      return /*#__PURE__*/React.createElement("div", {
        key: t.id,
        style: {
          display: "flex",
          alignItems: "flex-start",
          gap: 9,
          marginBottom: 8,
          padding: "11px 13px",
          borderRadius: 12,
          background: "rgba(225,234,255,0.04)",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "inset 10px 0 9px -8px " + col
        }
      }, /*#__PURE__*/React.createElement("input", {
        type: "checkbox",
        checked: t.done,
        onChange: function onChange() {
          toggleTask(t.id);
        },
        style: {
          accentColor: T.accent,
          marginTop: 2,
          flexShrink: 0
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          fontWeight: 500,
          color: T.text,
          textDecoration: t.done ? "line-through" : "none"
        }
      }, t.name), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 10,
          color: col,
          marginTop: 1
        }
      }, t.cat, " \xB7 ", taskLabel(t))), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick() {
          setEditTaskId(t.id);
          setEditTaskForm({
            name: t.name,
            cat: t.cat,
            priority: t.priority,
            due: t.due
          });
        },
        style: _objectSpread(_objectSpread({}, btn), {}, {
          fontSize: 10,
          padding: "2px 7px"
        })
      }, "Edit"));
    }));
  })), (data.personal.archived || []).length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card-rim",
    ref: glassAttach,
    style: card()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: T.text3
    }
  }, "Archived (", (data.personal.archived || []).length, ")"), /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: function onClick() {
      setShowArch(function (a) {
        return !a;
      });
    }
  }, showArch ? "Hide" : "Show")), showArch && (data.personal.archived || []).slice().reverse().map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 12,
        padding: "6px 0",
        borderBottom: "0.5px solid " + T.border
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      style: {
        color: T.text3,
        textDecoration: "line-through"
      }
    }, t.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: T.text3,
        marginLeft: 8
      }
    }, fmtDate(t.archivedAt))), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        restoreTask(t.id);
      },
      style: _objectSpread(_objectSpread({}, btn), {}, {
        fontSize: 10,
        padding: "2px 8px",
        color: T.accent,
        borderColor: T.accent + "50"
      })
    }, "Restore"));
  }))), page === "Finance" && /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: mob ? undefined : 900
    }
  }, /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Finance"
  }, /*#__PURE__*/React.createElement(FinanceSection, {
    mob: mob,
    data: data.finance || {},
    onUpdate: updateFinance
  }))), page === "Shopping" && /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: mob ? undefined : 640
    }
  }, /*#__PURE__*/React.createElement(ErrorBoundary, {
    name: "Shopping"
  }, /*#__PURE__*/React.createElement(ShoppingSection, {
    mob: mob,
    data: data.shopping || [],
    onUpdate: updateShopping
  })))), modal && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(5,7,26,0.82)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      display: "flex",
      alignItems: mob ? "flex-end" : "center",
      justifyContent: "center",
      zIndex: 200,
      padding: mob ? "0" : "16px"
    },
    onClick: function onClick() {
      setModal(null);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(14,16,40,0.97)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      borderRadius: mob ? "20px 20px 0 0" : "16px",
      padding: mob ? "24px 20px 32px" : "22px",
      width: mob ? "100%" : "340px",
      maxWidth: "100%",
      border: "0.5px solid rgba(255,159,252,0.25)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.1)"
    },
    onClick: function onClick(ev) {
      ev.stopPropagation();
    }
  }, mob && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 2,
      background: "rgba(255,255,255,0.2)",
      margin: "0 auto 20px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      marginBottom: 16,
      color: T.text
    }
  }, modal === "add_subject" && "Add subject", modal === "add_task" && "Add task"), (modal === "add_subject" || modal === "add_task") && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 6
    }
  }, "Name"), /*#__PURE__*/React.createElement("input", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "10px 12px",
      fontSize: 14
    }),
    value: mForm.name || "",
    onChange: function onChange(ev) {
      setMForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          name: ev.target.value
        });
      });
    },
    placeholder: "Enter name..."
  })), modal === "add_task" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 6
    }
  }, "Category"), /*#__PURE__*/React.createElement("select", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "10px 12px",
      fontSize: 14
    }),
    value: mForm.cat || "Errands",
    onChange: function onChange(ev) {
      setMForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          cat: ev.target.value
        });
      });
    }
  }, TASK_CATS.map(function (c) {
    return /*#__PURE__*/React.createElement("option", {
      key: c
    }, c);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 6
    }
  }, "Priority"), /*#__PURE__*/React.createElement("select", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "10px 12px",
      fontSize: 14
    }),
    value: mForm.priority || "normal",
    onChange: function onChange(ev) {
      setMForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          priority: ev.target.value
        });
      });
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "normal"
  }, "Normal"), /*#__PURE__*/React.createElement("option", {
    value: "urgent"
  }, "Urgent"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 6
    }
  }, "Due date"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 5,
      flexWrap: "wrap",
      marginBottom: 8
    }
  }, [["Today", 0], ["3 days", 3], ["7 days", 7], ["14 days", 14]].map(function (item) {
    var label = item[0];
    var n = item[1];
    var val = futureDateStr(n);
    var active = mForm.due === val;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      type: "button",
      onClick: function onClick() {
        setMForm(function (f) {
          return _objectSpread(_objectSpread({}, f), {}, {
            due: val
          });
        });
      },
      style: {
        padding: "5px 10px",
        borderRadius: 99,
        border: active ? "1px solid " + T.accent : "0.5px solid " + T.border,
        background: active ? T.accentBg : "transparent",
        color: active ? T.accent : T.text2,
        fontSize: 11,
        cursor: "pointer",
        fontWeight: active ? 600 : 400
      }
    }, label);
  })), /*#__PURE__*/React.createElement("input", {
    type: "date",
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "10px 12px",
      fontSize: 14
    }),
    value: mForm.due || "",
    onChange: function onChange(ev) {
      setMForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          due: ev.target.value
        });
      });
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 16,
      flexDirection: mob ? "column" : "row",
      justifyContent: "flex-end"
    }
  }, mob ? /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btnP), {}, {
      padding: "13px",
      fontSize: 14,
      width: "100%",
      borderRadius: 10
    }),
    onClick: saveModal
  }, "Save") : /*#__PURE__*/React.createElement("button", {
    style: btnP,
    onClick: saveModal
  }, "Save"), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread({}, mob ? _objectSpread(_objectSpread({}, btn), {}, {
      padding: "11px",
      fontSize: 13,
      width: "100%",
      borderRadius: 10,
      textAlign: "center"
    }) : btn),
    onClick: function onClick() {
      setModal(null);
    }
  }, "Cancel")))), showTimePicker && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(5,7,26,0.82)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      display: "flex",
      alignItems: mob ? "flex-end" : "center",
      justifyContent: "center",
      zIndex: 250,
      padding: mob ? "0" : "16px"
    },
    onClick: function onClick() {
      setShowTimePicker(false);
      setScheduleTaskId(null);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(14,16,40,0.97)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      borderRadius: mob ? "20px 20px 0 0" : "16px",
      padding: mob ? "24px 20px 32px" : "22px",
      width: mob ? "100%" : "320px",
      maxWidth: "100%",
      border: "0.5px solid rgba(255,159,252,0.25)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.08)"
    },
    onClick: function onClick(e) {
      e.stopPropagation();
    }
  }, mob && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 2,
      background: "rgba(255,255,255,0.2)",
      margin: "0 auto 20px"
    }
  }), function () {
    var editingBlock = !!(data.personal.tasks.find(function (tt) {
      return tt.id === scheduleTaskId;
    }) || {}).scheduledDate;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 600,
        color: T.text,
        marginBottom: 14
      }
    }, editingBlock ? "Edit time block" : "Schedule task"), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text2,
        marginBottom: 6
      }
    }, "Date"), /*#__PURE__*/React.createElement("input", {
      type: "date",
      style: _objectSpread(_objectSpread({}, inp), {}, {
        padding: "10px 12px",
        fontSize: 14
      }),
      value: scheduleForDay || "",
      onChange: function onChange(ev) {
        setScheduleForDay(ev.target.value);
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text2,
        marginBottom: 6
      }
    }, "Start time"), /*#__PURE__*/React.createElement("input", {
      type: "time",
      style: _objectSpread(_objectSpread({}, inp), {}, {
        padding: "10px 12px",
        fontSize: 14
      }),
      value: scheduleTime,
      onChange: function onChange(ev) {
        setScheduleTime(ev.target.value);
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text2,
        marginBottom: 6
      }
    }, "Duration"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, [30, 60, 90, 120].map(function (d) {
      var active = scheduleDuration === d;
      return /*#__PURE__*/React.createElement("button", {
        key: d,
        style: {
          flex: 1,
          padding: "8px 0",
          borderRadius: 8,
          border: active ? "1px solid " + T.accent : "0.5px solid " + T.border,
          background: active ? T.accentBg : "rgba(255,255,255,0.04)",
          color: active ? T.accent : T.text2,
          cursor: "pointer",
          fontSize: 12,
          fontWeight: active ? 600 : 400
        },
        onClick: function onClick() {
          setScheduleDuration(d);
        }
      }, d < 60 ? d + "m" : d === 60 ? "1h" : d === 90 ? "1.5h" : "2h");
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, btnP), {}, {
        padding: "12px",
        fontSize: 14,
        width: "100%",
        borderRadius: 10
      }),
      onClick: function onClick() {
        confirmSchedule(false);
      }
    }, editingBlock ? "Update block →" : "Schedule block →"), /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, btn), {}, {
        padding: "10px",
        fontSize: 12,
        width: "100%",
        borderRadius: 10,
        textAlign: "center"
      }),
      onClick: function onClick() {
        confirmSchedule(true);
      }
    }, "Just set due date"), /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, btn), {}, {
        padding: "10px",
        fontSize: 12,
        width: "100%",
        borderRadius: 10,
        textAlign: "center",
        opacity: 0.6
      }),
      onClick: function onClick() {
        setShowTimePicker(false);
        setScheduleTaskId(null);
      }
    }, "Cancel"), editingBlock && /*#__PURE__*/React.createElement("button", {
      style: _objectSpread(_objectSpread({}, btn), {}, {
        padding: "10px",
        fontSize: 12,
        width: "100%",
        borderRadius: 10,
        textAlign: "center",
        color: T.danger,
        borderColor: T.danger + "40",
        marginTop: 4
      }),
      onClick: unscheduleTask
    }, "Remove from calendar")));
  }())), showCalPicker && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(5,7,26,0.82)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      display: "flex",
      alignItems: mob ? "flex-end" : "center",
      justifyContent: "center",
      zIndex: 200,
      padding: mob ? "0" : "16px"
    },
    onClick: function onClick() {
      setShowCalPicker(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(14,16,40,0.97)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      borderRadius: mob ? "20px 20px 0 0" : "16px",
      padding: mob ? "24px 20px 32px" : "22px",
      width: mob ? "100%" : "380px",
      maxWidth: "100%",
      border: "0.5px solid rgba(255,159,252,0.25)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.6)"
    },
    onClick: function onClick(e) {
      e.stopPropagation();
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: T.text
    }
  }, "Google Calendars"), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      fontSize: 10,
      color: "#4285F4",
      border: "0.5px solid #4285F440"
    }),
    onClick: function onClick() {
      if (window.GCalSync) window.GCalSync.connect();
    }
  }, "+ Add account")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text3,
      marginBottom: 8,
      display: "flex",
      alignItems: "center",
      gap: 4,
      flexWrap: "wrap"
    }
  }, "Tap a calendar to toggle. ", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "eye",
    size: 12
  })), " to hide from all views."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: T.text3,
      marginBottom: 12,
      padding: "5px 8px",
      borderRadius: 6,
      background: "rgba(255,159,252,0.06)",
      border: "0.5px solid rgba(255,159,252,0.15)"
    }
  }, "Duplicate events (same title, date, time) are merged automatically."), gcalCalendars.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: T.text2,
      marginBottom: 16
    }
  }, "No calendars found. Connect a Google account above.") : function () {
    var byAccount = {};
    gcalCalendars.forEach(function (cal) {
      var e = cal._email || "Google";
      (byAccount[e] = byAccount[e] || []).push(cal);
    });
    var accountEmails = Object.keys(byAccount);
    var multiAccount = accountEmails.length > 1;
    return accountEmails.map(function (email) {
      var accountCalIds = byAccount[email].map(function (c) {
        return c.id;
      });
      var allSelected = gcalSelectedIds.length === 0 || accountCalIds.every(function (id) {
        return gcalSelectedIds.indexOf(id) !== -1;
      });
      var isSolo = multiAccount && gcalSelectedIds.length > 0 && accountCalIds.every(function (id) {
        return gcalSelectedIds.indexOf(id) !== -1;
      }) && accountEmails.filter(function (e) {
        return e !== email;
      }).every(function (e) {
        return byAccount[e].every(function (c) {
          return gcalSelectedIds.indexOf(c.id) === -1;
        });
      });
      return /*#__PURE__*/React.createElement("div", {
        key: email,
        style: {
          marginBottom: 12
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 6
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 10,
          color: T.text3,
          fontWeight: 600
        }
      }, email), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 6,
          alignItems: "center"
        }
      }, multiAccount && /*#__PURE__*/React.createElement("button", {
        style: {
          fontSize: 9,
          color: isSolo ? T.accent : T.text3,
          background: isSolo ? "rgba(255,159,252,0.1)" : "none",
          border: isSolo ? "0.5px solid rgba(255,159,252,0.3)" : "none",
          cursor: "pointer",
          padding: "2px 7px",
          borderRadius: 5,
          fontWeight: isSolo ? 700 : 400
        },
        onClick: function onClick() {
          if (window.GCalSync) window.GCalSync.setSingleAccountMode(isSolo ? null : email);
        }
      }, "Solo"), /*#__PURE__*/React.createElement("button", {
        style: {
          fontSize: 9,
          color: allSelected ? T.warn : T.success,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "2px 6px"
        },
        onClick: function onClick() {
          trk("settings.gcal_change");
          var next = allSelected ? gcalSelectedIds.filter(function (id) {
            return accountCalIds.indexOf(id) === -1;
          }) : [].concat(gcalSelectedIds, accountCalIds.filter(function (id) {
            return gcalSelectedIds.indexOf(id) === -1;
          }));
          if (window.GCalSync) window.GCalSync.setSelectedIds(next);
        }
      }, allSelected ? "Mute all" : "Enable all"), /*#__PURE__*/React.createElement("button", {
        style: {
          fontSize: 9,
          color: T.danger,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "2px 6px"
        },
        onClick: function onClick() {
          if (window.GCalSync) window.GCalSync.disconnect(email);
        }
      }, "Remove"))), byAccount[email].map(function (cal) {
        var sel = gcalSelectedIds.indexOf(cal.id) !== -1;
        var excl = gcalExcludedIds.indexOf(cal.id) !== -1;
        return /*#__PURE__*/React.createElement("div", {
          key: cal.id,
          style: {
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 10px",
            borderRadius: 8,
            background: excl ? "rgba(247,111,111,0.04)" : sel ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
            marginBottom: 4,
            border: "0.5px solid " + (excl ? "rgba(247,111,111,0.2)" : sel ? "rgba(255,255,255,0.1)" : "transparent"),
            transition: "all 0.15s"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            width: 12,
            height: 12,
            borderRadius: 3,
            background: cal.backgroundColor || "#4285F4",
            flexShrink: 0,
            opacity: excl ? 0.2 : sel ? 1 : 0.35,
            cursor: "pointer"
          },
          onClick: function onClick() {
            trk("settings.gcal_change");
            var next = sel ? gcalSelectedIds.filter(function (id) {
              return id !== cal.id;
            }) : [].concat(gcalSelectedIds, [cal.id]);
            if (window.GCalSync) window.GCalSync.setSelectedIds(next);
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            flex: 1,
            fontSize: 13,
            color: excl ? T.text3 : sel ? T.text : T.text2,
            textDecoration: excl ? "line-through" : "none",
            cursor: "pointer"
          },
          onClick: function onClick() {
            trk("settings.gcal_change");
            var next = sel ? gcalSelectedIds.filter(function (id) {
              return id !== cal.id;
            }) : [].concat(gcalSelectedIds, [cal.id]);
            if (window.GCalSync) window.GCalSync.setSelectedIds(next);
          }
        }, cal.summary), /*#__PURE__*/React.createElement("button", {
          style: {
            display: "flex",
            alignItems: "center",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: excl ? T.danger : T.text3,
            padding: "2px 4px",
            opacity: excl ? 1 : 0.5,
            flexShrink: 0
          },
          title: excl ? "Show calendar" : "Hide calendar",
          onClick: function onClick(e) {
            e.stopPropagation();
            toggleExclude(cal.id);
          }
        }, /*#__PURE__*/React.createElement(UIcon, {
          name: "eye",
          size: 13
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            width: 18,
            height: 18,
            borderRadius: "50%",
            border: "1.5px solid " + (sel && !excl ? "#34A853" : "rgba(255,255,255,0.2)"),
            background: sel && !excl ? "#34A853" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            cursor: "pointer"
          },
          onClick: function onClick() {
            trk("settings.gcal_change");
            var next = sel ? gcalSelectedIds.filter(function (id) {
              return id !== cal.id;
            }) : [].concat(gcalSelectedIds, [cal.id]);
            if (window.GCalSync) window.GCalSync.setSelectedIds(next);
          }
        }, sel && !excl && /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: 9,
            color: "#fff",
            fontWeight: 700
          }
        }, "\u2713")));
      }));
    });
  }(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 14,
      paddingTop: 12,
      borderTop: "0.5px solid " + T.border,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      flex: 1
    }),
    onClick: function onClick() {
      if (window.GCalSync) window.GCalSync.refresh();
      setShowCalPicker(false);
    }
  }, "Sync & close"), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btn), {}, {
      padding: "6px 11px",
      borderRadius: 8
    }),
    onClick: function onClick() {
      try {
        localStorage.removeItem('__gcal_selected__');
        localStorage.removeItem('__gcal_excluded__');
      } catch (_) {}
      setGcalExcludedIds([]);
      if (window.GCalSync) {
        window.GCalSync.setSelectedIds([]);
        window.GCalSync.refresh();
      }
      setShowCalPicker(false);
    }
  }, "\u21BA Reset to all"), /*#__PURE__*/React.createElement("button", {
    style: {
      padding: "6px 13px",
      borderRadius: 8,
      border: "1px solid rgba(247,111,111,0.4)",
      background: "rgba(247,111,111,0.1)",
      color: T.danger,
      cursor: "pointer",
      fontSize: 12
    },
    onClick: function onClick() {
      if (window.GCalSync) window.GCalSync.disconnect();
      setShowCalPicker(false);
    }
  }, "Disconnect all")))), showAddAssess && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(5,7,26,0.82)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      display: "flex",
      alignItems: mob ? "flex-end" : "center",
      justifyContent: "center",
      zIndex: 210,
      padding: mob ? "0" : "16px"
    },
    onClick: function onClick() {
      setShowAddAssess(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(14,16,40,0.97)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      borderRadius: mob ? "20px 20px 0 0" : "16px",
      padding: mob ? "24px 20px 32px" : "22px",
      width: mob ? "100%" : "360px",
      maxWidth: "100%",
      border: "0.5px solid rgba(255,159,252,0.25)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.6)"
    },
    onClick: function onClick(e) {
      e.stopPropagation();
    }
  }, mob && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 2,
      background: "rgba(255,255,255,0.2)",
      margin: "0 auto 20px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      marginBottom: 16,
      color: T.text
    }
  }, "Add Assessment"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 5
    }
  }, "Subject"), /*#__PURE__*/React.createElement("select", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "9px 11px"
    }),
    value: addAssessForm.subject,
    onChange: function onChange(ev) {
      setAddAssessForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          subject: ev.target.value
        });
      });
    }
  }, Object.keys(SUBJ).map(function (s) {
    return /*#__PURE__*/React.createElement("option", {
      key: s,
      value: s
    }, s);
  }), /*#__PURE__*/React.createElement("option", {
    value: "Other"
  }, "Other"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 5
    }
  }, "Assessment name"), /*#__PURE__*/React.createElement("input", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "9px 11px"
    }),
    placeholder: "e.g. Assignment 1",
    value: addAssessForm.name,
    onChange: function onChange(ev) {
      setAddAssessForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          name: ev.target.value
        });
      });
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 5
    }
  }, "Type"), /*#__PURE__*/React.createElement("select", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "9px 11px"
    }),
    value: newTypeOpen ? "__new__" : addAssessForm.type,
    onChange: function onChange(ev) {
      var v = ev.target.value;
      if (v === "__new__") {
        setNewTypeOpen(true);
        return;
      }
      setNewTypeOpen(false);
      setAddAssessForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          type: v
        });
      });
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "SUBMISSION"
  }, "Submission"), /*#__PURE__*/React.createElement("option", {
    value: "IN-CLASS"
  }, "In-Class / Supervised"), /*#__PURE__*/React.createElement("option", {
    value: "EXAM"
  }, "Exam"), typeDefs.filter(function (t) {
    return BUILTIN_TYPES.indexOf(t) === -1;
  }).map(function (t) {
    return /*#__PURE__*/React.createElement("option", {
      key: t,
      value: t
    }, t.charAt(0) + t.slice(1).toLowerCase());
  }), /*#__PURE__*/React.createElement("option", {
    value: "__new__"
  }, "+ New type\u2026")), newTypeOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "8px 11px"
    }),
    placeholder: "e.g. Presentation",
    value: newTypeText,
    onChange: function onChange(ev) {
      setNewTypeText(ev.target.value);
    },
    onKeyDown: function onKeyDown(ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        var v = addTypeDef(newTypeText);
        if (v) {
          setAddAssessForm(function (f) {
            return _objectSpread(_objectSpread({}, f), {}, {
              type: v
            });
          });
          setNewTypeText("");
          setNewTypeOpen(false);
        }
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btnGlassP), {}, {
      padding: "8px 14px",
      flexShrink: 0
    }),
    onClick: function onClick() {
      var v = addTypeDef(newTypeText);
      if (v) {
        setAddAssessForm(function (f) {
          return _objectSpread(_objectSpread({}, f), {}, {
            type: v
          });
        });
        setNewTypeText("");
        setNewTypeOpen(false);
      }
    }
  }, "Save"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 5
    }
  }, "Due date"), /*#__PURE__*/React.createElement("input", {
    type: "date",
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "9px 11px"
    }),
    value: addAssessForm.date,
    onChange: function onChange(ev) {
      setAddAssessForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, {
          date: ev.target.value
        });
      });
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 18,
      flexDirection: mob ? "column" : "row",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: btnP,
    onClick: addAssessment,
    disabled: !addAssessForm.name || !addAssessForm.date
  }, "Save"), /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: function onClick() {
      setShowAddAssess(false);
    }
  }, "Cancel")))), showSyllabusImport && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(5,7,26,0.82)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      display: "flex",
      alignItems: mob ? "flex-end" : "center",
      justifyContent: "center",
      zIndex: 210,
      padding: mob ? "0" : "16px"
    },
    onClick: function onClick() {
      setShowSyllabusImport(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(14,16,40,0.97)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      borderRadius: mob ? "20px 20px 0 0" : "16px",
      padding: mob ? "24px 20px 32px" : "22px",
      width: mob ? "100%" : "520px",
      maxWidth: "100%",
      maxHeight: mob ? "90vh" : "85vh",
      overflowY: "auto",
      border: "0.5px solid rgba(255,159,252,0.25)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.6)"
    },
    onClick: function onClick(e) {
      e.stopPropagation();
    }
  }, mob && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 2,
      background: "rgba(255,255,255,0.2)",
      margin: "0 auto 20px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: T.text,
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: "upload",
    size: 16
  }), "Import Syllabus via Gemini AI")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text3,
      marginBottom: 16,
      lineHeight: 1.5
    }
  }, "Paste your unit outline or assessment schedule below. Gemini AI will extract all assessment due dates and add them to your hub."), !geminiKey.trim() && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 5
    }
  }, "Gemini API key ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: T.text3,
      fontWeight: 400
    }
  }, "(free at aistudio.google.com \u2014 saved to this account)")), /*#__PURE__*/React.createElement("input", {
    type: "password",
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "9px 11px"
    }),
    placeholder: "Paste your Gemini API key",
    value: geminiKey,
    onChange: function onChange(ev) {
      var k = ev.target.value;
      setGeminiKey(k);
      try {
        localStorage.setItem('__gemini_key__', k.trim());
      } catch (_) {}
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 5
    }
  }, "Semester start date ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: T.text3,
      fontWeight: 400
    }
  }, "(used to calculate week dates)")), /*#__PURE__*/React.createElement("input", {
    type: "date",
    style: _objectSpread(_objectSpread({}, inp), {}, {
      padding: "9px 11px"
    }),
    value: syllabusStart,
    onChange: function onChange(ev) {
      setSyllabusStart(ev.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: T.text2,
      marginBottom: 5
    }
  }, "Syllabus / unit outline text"), /*#__PURE__*/React.createElement("textarea", {
    style: _objectSpread(_objectSpread({}, inp), {}, {
      resize: "vertical",
      fontFamily: "monospace",
      fontSize: 11,
      lineHeight: 1.5
    }),
    rows: 8,
    placeholder: "Paste your subject outline here...\nE.g.:\nWeek 5 — Assessment 1 due\nWeek 7 — Supervised exam (AT2)\n...",
    value: syllabusText,
    onChange: function onChange(ev) {
      setSyllabusText(ev.target.value);
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btnP), {}, {
      width: "100%",
      padding: "11px",
      marginBottom: 12,
      opacity: geminiLoading ? 0.6 : 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 7
    }),
    onClick: parseWithGemini,
    disabled: geminiLoading || !syllabusText.trim()
  }, /*#__PURE__*/React.createElement(UIcon, {
    name: geminiLoading ? "clock" : "sparkle",
    size: 14
  }), geminiLoading ? "Parsing with Gemini AI..." : "Parse with Gemini AI"), geminiPreview && geminiPreview.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: T.success,
      marginBottom: 8
    }
  }, "\u2713 ", geminiPreview.length, " assessments found \u2014 review before saving:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      maxHeight: 240,
      overflowY: "auto",
      paddingRight: 2
    }
  }, geminiPreview.map(function (a, i) {
    var badge = typeBadge(a.type || "SUBMISSION");
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "7px 10px",
        borderRadius: 7,
        background: T.bg3,
        border: "0.5px solid " + T.border
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: T.text,
        fontWeight: 500
      }
    }, a.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: T.text3,
        marginTop: 1
      }
    }, a.subject, " \xB7 ", fmtDate(a.date))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 7,
        fontWeight: 700,
        color: "#fff",
        background: badge.color,
        padding: "2px 5px",
        borderRadius: 3,
        flexShrink: 0
      }
    }, badge.label));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: _objectSpread(_objectSpread({}, btnP), {}, {
      flex: 1
    }),
    onClick: saveGeminiPreview
  }, "Save all to Assessment Hub"), /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: function onClick() {
      setGeminiPreview(null);
    }
  }, "Discard"))), !geminiPreview && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      justifyContent: "flex-end",
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: btn,
    onClick: function onClick() {
      setShowSyllabusImport(false);
      setSyllabusText("");
      setGeminiPreview(null);
    }
  }, "Close")))), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      trk("task.quick_open");
      setMForm({
        priority: "normal",
        cat: "Errands"
      });
      setModal("add_task");
    },
    style: _objectSpread(_objectSpread({}, whitePill), {}, {
      position: "fixed",
      bottom: mob ? 108 : 122,
      right: 20,
      zIndex: 150,
      padding: "7px 14px",
      fontSize: 12,
      background: "linear-gradient(135deg,rgba(199,125,255,0.92),rgba(150,80,220,0.94))",
      border: "1px solid rgba(199,125,255,0.55)",
      color: "#fff",
      boxShadow: "0 4px 18px rgba(150,80,220,0.45),inset 0 1px 0 rgba(255,255,255,0.20)"
    })
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      fontSize: 15,
      lineHeight: 1,
      fontWeight: 800
    }
  }, "+"), "Task"), mob && /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: "rgba(5,7,26,0.97)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderTop: "0.5px solid rgba(255,159,252,0.18)",
      justifyContent: "space-around",
      alignItems: "stretch",
      boxShadow: "0 -4px 24px rgba(0,0,0,0.5)"
    }
  }, NAV_PAGES.map(function (name) {
    var active = page === name;
    return /*#__PURE__*/React.createElement("button", {
      key: name,
      onClick: function onClick() {
        setPage(name);
      },
      style: {
        background: "none",
        border: "none",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        padding: "8px 4px",
        color: active ? T.accent : T.text3,
        flex: 1,
        minHeight: 54,
        position: "relative"
      }
    }, active && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 24,
        height: 2,
        borderRadius: 1,
        background: T.accent
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: 1
      }
    }, /*#__PURE__*/React.createElement(NavGlyph, {
      name: name,
      size: 18
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        fontWeight: active ? 700 : 400,
        letterSpacing: 0.2
      }
    }, name));
  })));
}
var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ErrorBoundary, null, React.createElement(App)));