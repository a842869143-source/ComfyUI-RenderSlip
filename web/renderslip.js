/*! RenderSlip for ComfyUI v1.0.1 | MIT | Built from src/ | Preact and uqr licenses in NOTICE */
import { app } from '../../scripts/app.js'
import { api } from '../../scripts/api.js'

// node_modules/preact/dist/preact.mjs
var n;
var t;
var r;
var i;
var f;
var u;
var o;
var e;
var l;
var c;
var a;
var s;
var h = /* @__PURE__ */ Symbol.for("pv");
var p = {};
var y = [];
var v = /^m(i|n|o|s|text|space)$/;
var w = Array.isArray;
var d = y.slice;
var _ = Object.assign;
function g(n2) {
  n2 && n2.parentNode && n2.remove();
}
function m(r3, i3, f4, u3, o4) {
  var e3 = { type: r3, props: i3, key: f4, ref: u3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o4 || ++t, __i: -1, __u: 0 };
  return !o4 && n.vnode && n.vnode(e3), e3;
}
function $(n2) {
  return n2.children;
}
function x(n2, t3) {
  this.props = n2, this.context = t3, this.__g = 0;
}
function S(n2, t3) {
  if (null != t3) {
    for (var r3; t3 < n2.__k.length; t3++) if ((r3 = n2.__k[t3]) && r3.__e) return r3.__e;
    if ("function" != typeof n2.type || n2.props.__P) return null;
  }
  return n2.__ && S(n2.__, n2.__i + 1);
}
function C(t3) {
  (8 & t3.__g || (t3.__g |= 8, i.push(t3), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
}
function j() {
  try {
    for (var t3, r3, e3, l3, c3, a4, s3, p3 = 1; i.length; ) if (n.__k && n.__k(), i.length > p3 && i.sort(o), t3 = i.shift(), p3 = i.length, t3 && 8 & t3.__g && (c3 = t3.__P) && (l3 = (r3 = t3.__v).__e, a4 = [], s3 = [], (e3 = _({ constructor: h }, r3)).__v = r3.__v + 1, n.vnode && n.vnode(e3), N(c3, e3, r3, t3.__n, c3.namespaceURI, 32 & r3.__u ? [l3] : null, a4, l3 || S(r3), 32 & r3.__u, s3), e3.__v = r3.__v, e3.__.__k[e3.__i] = e3, B(a4, e3, s3), r3.__ = r3.__e = null, e3.__e != l3)) for (; (e3 = e3.__) && e3.__c && !e3.props.__P; ) e3.__e = null, e3.__k.some(function(n2) {
      return n2 && (e3.__e = n2.__e);
    });
  } finally {
    (u = i.length) && (f || queueMicrotask)(j);
  }
}
function L(n2, t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, h3, v3, d3, _3, g3, k2, b = i3.__k || y;
  for (w(t3) || (t3 = [t3]), l3 = H(r3, t3, b, l3, g3 = t3.length), s3 = 0; s3 < g3; s3++) null != (v3 = r3.__k[s3]) && (h3 = ~v3.__i && b[v3.__i] || p, v3.__i = s3, k2 = N(n2, v3, h3, f4, u3, o4, e3, l3, c3, a4), d3 = v3.__e, (h3.ref != v3.ref || 8 & h3.__u) && (h3.ref && E(h3.ref, null, v3, h3), v3.ref && a4.push(v3.ref, v3.__c || d3, v3)), _3 = _3 || d3, !(4 & v3.__u) || v3.__v && l3 && l3 == h3.__e && "function" == typeof v3.type ? "function" == typeof v3.type && void 0 !== k2 ? l3 = k2 : d3 && (l3 = d3.nextSibling) : l3 = I(v3, l3, n2, !h3.__v), h3.__ && (h3.__ = h3.__e = null), v3.__u &= -21);
  return r3.__e = _3, l3;
}
function H(n2, t3, r3, i3, f4) {
  var u3, o4, e3, l3, c3, a4, s3, p3, y3, v3 = r3.length, d3 = v3, _3 = 0, g3 = 0, k2 = n2.__k = Array(f4);
  for (u3 = 0; u3 < f4; u3++) null != (o4 = t3[u3]) && "boolean" != typeof o4 && "function" != typeof o4 ? ("object" != typeof o4 || o4.constructor === String ? o4 = k2[u3] = m(null, o4) : w(o4) ? o4 = k2[u3] = m($, { children: o4 }) : o4.constructor === h && o4.__b ? o4 = k2[u3] = m(o4.type, o4.props, o4.key, o4.ref, o4.__v) : k2[u3] = o4, l3 = u3 + _3, o4.__ = n2, o4.__b = n2.__b + 1, e3 = null, ~(c3 = o4.__i = A(o4, r3, l3, d3)) && (d3--, (e3 = r3[c3]) && (e3.__u |= 2)), e3 && e3.__v ? (o4.__u |= 16, c3 == l3 - 1 ? _3-- : c3 == l3 + 1 ? _3++ : c3 != l3 && (c3 > l3 ? _3-- : _3++, g3 = 1)) : (~c3 || (f4 > v3 ? _3-- : f4 < v3 && _3++), "function" != typeof o4.type && (o4.__u |= 4))) : k2[u3] = null;
  if (g3) {
    for (a4 = [], s3 = [], u3 = 0; u3 < f4; u3++) if ((o4 = k2[u3]) && 16 & o4.__u) {
      for (_3 = 0, p3 = a4.length; _3 < p3; ) a4[y3 = _3 + p3 >> 1] < o4.__i ? _3 = y3 + 1 : p3 = y3;
      a4[_3] = o4.__i, s3[u3] = _3 + 1;
    }
    for (_3 = a4.length; u3--; ) s3[u3] && (s3[u3] == _3 ? _3-- : k2[u3].__u |= 4);
  }
  if (d3) for (u3 = 0; u3 < v3; u3++) !(e3 = r3[u3]) || 2 & e3.__u || (e3.__e == i3 && (i3 = S(e3)), F(e3, e3));
  return i3;
}
function I(n2, t3, r3, i3) {
  var f4, u3, o4, e3, l3;
  if ("function" == typeof n2.type) {
    if (n2.props.__P) return t3;
    if (f4 = n2.__k) for (u3 = 0; u3 < f4.length; u3++) (o4 = f4[u3]) && (o4.__ = n2, t3 = I(o4, t3, r3, false));
    return t3;
  }
  for (t3 && !t3.parentNode && (t3 = S(n2)) && !t3.parentNode && (t3 = null), e3 = n2.__e, l3 = t3; l3 && 8 == l3.nodeType; ) l3 = l3.nextSibling;
  for (e3 != l3 && (!i3 && r3.moveBefore && e3.parentNode ? r3.moveBefore(e3, t3) : r3.insertBefore(e3, t3 || null)), t3 = e3; (t3 = t3 && t3.nextSibling) && 8 == t3.nodeType && !t3.data.startsWith("$s"); ) ;
  return t3;
}
function A(n2, t3, r3, i3) {
  var f4, u3 = n2.key, o4 = n2.type, e3 = t3[r3], l3 = e3 && !(2 & e3.__u);
  if (null === e3 && null == u3 || l3 && u3 == e3.key && o4 == e3.type) return r3;
  if (i3 > (l3 ? 1 : 0)) {
    for (f4 = r3 - 1; f4 >= 0; f4--) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
    for (f4 = r3 + 1; f4 < t3.length; f4++) if ((e3 = t3[f4]) && !(2 & e3.__u) && u3 == e3.key && o4 == e3.type) return f4;
  }
  return -1;
}
function O(n2, t3, r3) {
  null == r3 && (r3 = ""), "-" == t3[0] ? n2.setProperty(t3, r3) : n2[t3] = r3;
}
function P(n2, t3, r3, i3, f4) {
  var u3, o4;
  if ("style" == t3) if ("string" == typeof r3) n2.style.cssText = r3;
  else {
    if ("string" == typeof i3 && (n2.style.cssText = i3 = ""), i3) for (t3 in i3) r3 && t3 in r3 || O(n2.style, t3);
    if (r3) for (t3 in r3) i3 && r3[t3] === i3[t3] || O(n2.style, t3, r3[t3]);
  }
  else if ("o" == t3[0] && "n" == t3[1]) "function" != typeof r3 && (r3 = null), (n2.__e || (n2.__e = {}))[t3] = r3, r3 && "function" == typeof i3 || (o4 = a[t3] || (a[t3] = T(t3)), (n2.__a || (n2.__a = {}))[t3] = c, u3 = t3 != (t3 = t3.replace(l, "$1")), (t3 = t3.slice(2))[0] < "a" && (t3 = t3.toLowerCase()), r3 ? n2.addEventListener(t3, o4, u3) : n2.removeEventListener(t3, o4, u3));
  else {
    if ("http://www.w3.org/2000/svg" == f4) t3 = t3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != t3 && "height" != t3 && "href" != t3 && "list" != t3 && "form" != t3 && "tabIndex" != t3 && "download" != t3 && "rowSpan" != t3 && "colSpan" != t3 && "role" != t3 && "popover" != t3 && t3 in n2) try {
      return void (n2[t3] = null == r3 ? "" : r3);
    } catch (n3) {
    }
    if ("function" == typeof r3) return;
    null == r3 || false === r3 && "-" != t3[4] ? n2.removeAttribute(t3) : n2.setAttribute(t3, "popover" == t3 && 1 == r3 ? "" : r3);
  }
}
function T(t3) {
  return function(r3) {
    var i3 = this.__e;
    if (i3) {
      if (i3 = i3[t3], null == r3[e]) r3[e] = c++;
      else if (r3[e] < this.__a[t3]) return;
      return i3(n.event ? n.event(r3) : r3);
    }
  };
}
function N(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, p3, v3, w2, d3, k2, b, m3, M, C3, j2, H2, I2, q, A3, O3, P3, T2, N2 = r3.type;
  if (r3.constructor !== h) return null;
  128 & i3.__u && (c3 = 32 & i3.__u, s3 = i3.__c.__z) && (r3.__u |= c3, p3 = o4 = [], 8 == s3.nodeType ? l3 = V(s3, o4) : o4.push(s3), l3 = o4[0] || l3), (s3 = n.__b) && s3(r3);
  n: if ("function" == typeof N2) {
    v3 = e3.length;
    try {
      if (m3 = r3.props, M = (s3 = N2.prototype) && s3.render, C3 = (s3 = N2.contextType) && f4[s3.__c], j2 = s3 ? C3 ? C3.props.value : s3.__ : f4, (w2 = i3.__c) ? (r3.__c = w2, 2 & w2.__g && (w2.__g |= 1)) : (M ? r3.__c = w2 = new N2(m3, j2) : (r3.__c = w2 = new x(m3, j2), w2.constructor = N2, w2.render = G), C3 && C3.sub(w2), w2.state || (w2.state = {}), w2.__n = f4, w2.__g |= 8, w2.__h = [], w2.__k = []), M && (w2.__s || (w2.__s = w2.state), N2.getDerivedStateFromProps && (w2.__s == w2.state && (w2.__s = _({}, w2.__s)), _(w2.__s, N2.getDerivedStateFromProps(m3, w2.__s)))), d3 = w2.props, k2 = w2.state, w2.__v = r3, i3.__c) {
        if (m3 !== d3 && M && !N2.getDerivedStateFromProps && w2.componentWillReceiveProps && w2.componentWillReceiveProps(m3, j2), r3.__v == i3.__v && !(8 & w2.__g) || !(4 & w2.__g) && w2.shouldComponentUpdate && false === w2.shouldComponentUpdate(m3, w2.__s, j2)) {
          r3.__v != i3.__v && (w2.props = m3, w2.state = w2.__s, w2.__g &= -9), r3.__e = i3.__e, r3.__k = i3.__k, r3.__k.some(function(n2) {
            n2 && (n2.__ = r3);
          }), y.push.apply(w2.__h, w2.__k), w2.__k = [], w2.__h.length && e3.push(w2), l3 = S(i3);
          break n;
        }
        w2.componentWillUpdate && w2.componentWillUpdate(m3, w2.__s, j2), M && w2.componentDidUpdate && w2.__h.push(function() {
          w2.componentDidUpdate(d3, k2, b);
        });
      } else M && !N2.getDerivedStateFromProps && w2.componentWillMount && w2.componentWillMount(), M && w2.componentDidMount && w2.__h.push(w2.componentDidMount);
      w2.context = j2, w2.props = m3, w2.__P = t3, w2.__g &= -5, H2 = n.__r, I2 = M ? 1 : 25;
      do {
        w2.__g &= -9, H2 && H2(r3), s3 = w2.render(w2.props, w2.state = w2.__s, w2.context);
      } while (8 & w2.__g && --I2);
      M && (y.push.apply(w2.__h, w2.__k), w2.__k = []), w2.state = w2.__s, w2.getChildContext && (f4 = _({}, f4, w2.getChildContext())), M && i3.__c && w2.getSnapshotBeforeUpdate && (b = w2.getSnapshotBeforeUpdate(d3, k2)), q = s3 && s3.type === $ && null == s3.key ? s3.props.children : s3, m3.__P && (s3 = l3, u3 = (t3 = m3.__P).namespaceURI, c3 = o4 = null, i3.props && i3.props.__P != t3 && (i3.__k.some(function(n2) {
        n2 && F(n2, n2);
      }), i3.__k = null), l3 = i3.__k && S(i3, 0)), l3 = L(t3, q, r3, i3, f4, u3, o4, e3, l3, c3, a4), m3.__P && (r3.__e = null, l3 = s3), r3.__u &= -161, p3 && p3.some(g), w2.__h.length && e3.push(w2), 1 & w2.__g && (w2.__g &= -4);
    } catch (t4) {
      if (e3.length = v3, r3.__v = null, c3 || o4) if (t4 && t4.then) {
        if (r3.__u |= 128 | c3, o4) {
          for (~(P3 = o4.indexOf(l3 || void 0)) || (P3 = o4.length); (T2 = o4[P3 - 1]) && 8 == T2.nodeType; ) P3--;
          for (; P3 < o4.length; P3++) if (T2 = o4[P3]) if (o4[P3] = null, A3) {
            if (T2 == O3) break;
          } else {
            if (8 != T2.nodeType) break;
            T2.data.startsWith("$s") && (O3 = V(A3 = T2));
          }
        }
        if (!A3) {
          for (; l3 && 8 == l3.nodeType && l3.nextSibling; ) l3 = l3.nextSibling;
          A3 = l3;
        }
        (s3 = V(A3 = r3.__c.__z || (r3.__c.__z = A3))) ? (r3.__e = A3, l3 = s3) : r3.__e = l3, l3 = l3 && l3.nextSibling;
      } else o4 && o4.some(g);
      else r3.__e = i3.__e;
      r3.__k || (r3.__k = i3.__k || []), r3.__k.some(function(n2) {
        n2 && (n2.__ = r3);
      }), t4 && t4.then || z(r3), (s3 = i3.__c) && s3.__v != r3 && ((r3.__c = s3).__v = r3), n.__e(t4, r3, i3);
    }
  } else l3 = r3.__e = D(i3.__e, r3, i3, f4, u3, o4, e3, c3, a4, t3);
  return (s3 = n.diffed) && s3(r3), l3;
}
function V(n2, t3) {
  if (n2 && 8 == n2.nodeType && n2.data.startsWith("$s")) for (var r3 = 1; n2 = n2.nextSibling; ) {
    if (8 == n2.nodeType) {
      if (n2.data.startsWith("$s")) r3++;
      else if (n2.data.startsWith("/$s") && !--r3) return n2;
    }
    t3 && t3.push(n2);
  }
}
function z(n2) {
  n2 && (n2.__c && (n2.__c.__g |= 4), n2.__k && n2.__k.some(z));
}
function B(t3, r3, i3) {
  for (var f4 = 0; f4 < i3.length; ) E(i3[f4++], i3[f4++], i3[f4++]);
  n.__c && n.__c(r3, t3), t3.some(function(r4) {
    try {
      t3 = r4.__h, r4.__h = [], t3.some(function(n2) {
        n2.call(r4);
      });
    } catch (t4) {
      n.__e(t4, r4.__v);
    }
  });
}
function D(t3, r3, i3, f4, u3, o4, e3, l3, c3, a4) {
  var s3, h3, y3, w2, _3, k2, b, m3, M = i3.props || p, $2 = r3.props, x3 = r3.type;
  if ("svg" == x3 ? u3 = "http://www.w3.org/2000/svg" : "math" == x3 ? u3 = "http://www.w3.org/1998/Math/MathML" : u3 || (u3 = "http://www.w3.org/1999/xhtml"), o4) {
    for (s3 = 0; s3 < o4.length; s3++) if ((_3 = o4[s3]) && (x3 ? _3.localName == x3 : 3 == _3.nodeType)) {
      t3 = _3, o4[s3] = null;
      break;
    }
  }
  if (!t3) {
    if (m3 = a4.ownerDocument || document, !x3) return m3.createTextNode($2);
    t3 = m3.createElementNS(u3, x3, $2.is ? $2 : a4), l3 && (n.__m && n.__m(r3, o4), l3 = false), o4 = null;
  }
  if (x3) {
    if (a4 = "template" == x3 && t3.content || t3, o4 = "textarea" == x3 && null != $2.defaultValue ? null : o4 && d.call(a4.childNodes), !l3 && o4) for (M = {}, s3 = 0; s3 < t3.attributes.length; s3++) M[(_3 = t3.attributes[s3]).name] = _3.value;
    for (s3 in M) _3 = M[s3], "dangerouslySetInnerHTML" == s3 ? y3 = _3 : "children" == s3 || s3 in $2 || "value" == s3 && "defaultValue" in $2 || "checked" == s3 && "defaultChecked" in $2 || P(t3, s3, null, _3, u3);
    for (s3 in $2) _3 = $2[s3], "children" == s3 ? w2 = _3 : "dangerouslySetInnerHTML" == s3 ? h3 = _3 : "value" == s3 ? k2 = _3 : "checked" == s3 ? b = _3 : l3 && "function" != typeof _3 || M[s3] === _3 || P(t3, s3, _3, M[s3], u3);
    h3 ? (l3 || y3 && (h3.__html == y3.__html || h3.__html == t3.innerHTML) || (t3.innerHTML = h3.__html), r3.__k = []) : (y3 && (t3.textContent = ""), ("foreignObject" == x3 || "http://www.w3.org/1998/Math/MathML" == u3 && v.test(x3)) && (u3 = "http://www.w3.org/1999/xhtml"), L(a4, w2, r3, i3, f4, u3, o4, e3, o4 ? o4[0] : i3.__k && S(i3, 0), l3, c3), o4 && o4.some(g)), l3 && "textarea" != x3 || (s3 = "value", "progress" == x3 && null == k2 ? t3.removeAttribute(s3) : null == k2 || k2 === t3[s3] && ("progress" != x3 || k2) || P(t3, s3, k2, M[s3], u3), s3 = "checked", null != b && b != t3[s3] && P(t3, s3, b, M[s3], u3));
  } else M === $2 || l3 && t3.data == $2 || (t3.data = $2);
  return t3;
}
function E(t3, r3, i3, f4) {
  try {
    "function" == typeof t3 ? r3 ? r3.__x = t3(r3) || 1 : f4 && (f4 = f4.__c || f4.__e) && (r3 = f4.__x) && (f4.__x = null, "function" == typeof r3 ? r3() : t3(null)) : t3.current = r3;
  } catch (t4) {
    n.__e(t4, i3);
  }
}
function F(t3, r3, i3) {
  var f4, u3, o4, e3;
  if (n.unmount && n.unmount(t3), !(f4 = t3.ref) || f4.current && f4.current != t3.__e || E(f4, null, r3, t3), f4 = t3.__c) {
    if (f4.componentWillUnmount) try {
      f4.componentWillUnmount();
    } catch (t4) {
      n.__e(t4, r3);
    }
    f4.__P = f4.__n = null;
  }
  if (f4 = t3.__k) for (e3 = 0; e3 < f4.length; e3++) f4[e3] && F(f4[e3], r3, "function" != typeof t3.type || i3 && !t3.props.__P);
  i3 || ((f4 = t3.__c) && (f4 = f4.__z) && (u3 = V(f4, o4 = [])) && (f4 == t3.__e && o4.some(g), g(u3), g(f4)), g(t3.__e)), t3.__e = t3.__c = t3.__ = null;
}
function G(n2, t3, r3) {
  return this.constructor(n2, r3);
}
function J(t3, r3) {
  var i3, f4, u3, o4;
  n.__ && n.__(t3, r3), 9 == r3.nodeType && (r3 = r3.documentElement), f4 = (i3 = t3 && 32 & t3.__u) ? null : r3.__k, r3.__k = m($, { children: [t3] }), u3 = [], o4 = [], N(r3, r3.__k, f4 || p, p, r3.namespaceURI, f4 ? null : r3.firstChild ? d.call(r3.childNodes) : null, u3, f4 ? f4.__e : r3.firstChild, i3, o4), B(u3, r3.__k, o4), r3.__k.props.children = null;
}
n = { __e: function(n2, t3, r3, i3) {
  for (var f4, o4, e3; t3 = t3.__; ) if ((f4 = t3.__c) && (t3 = f4.__v) && !(1 & f4.__g)) {
    f4.__g |= 4;
    try {
      if ((e3 = (o4 = f4.constructor) && o4.getDerivedStateFromError) && f4.setState(o4.getDerivedStateFromError(n2)), f4.componentDidCatch && (f4.componentDidCatch(n2, i3 || {}), e3 = 1), e3 && 8 & f4.__g) return void (f4.__g |= 2);
    } catch (t4) {
      n2 = t4;
    }
  }
  throw u = 0, n2;
} }, t = 0, r = function(n2) {
  return null != n2 && n2.constructor === h;
}, x.prototype.setState = function(n2, t3) {
  var r3 = this.__s;
  r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), "function" == typeof n2 && (n2 = n2(_({}, r3), this.props)), n2 && (_(r3, n2), this.__v && (t3 && this.__k.push(t3), C(this)));
}, x.prototype.forceUpdate = function(n2) {
  this.__v && (this.__g |= 4, n2 && this.__h.push(n2), C(this));
}, x.prototype.render = $, i = [], u = 0, o = function(n2, t3) {
  return n2.__v.__b - t3.__v.__b;
}, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

// src/records.ts
var supported = {
  "3050": "RTX 3050",
  "3060": "RTX 3060",
  "3070": "RTX 3070",
  "3080": "RTX 3080",
  "3090": "RTX 3090",
  "4060": "RTX 4060",
  "4070": "RTX 4070",
  "4080": "RTX 4080",
  "4090": "RTX 4090",
  "5060": "RTX 5060",
  "5070": "RTX 5070",
  "5080": "RTX 5080",
  "5090": "RTX 5090",
  m5u: "Apple M5 Ultra",
  "140t": "Intel Arc 140T",
  a770: "Intel Arc A770",
  b580: "Intel Arc B580",
  "8060s": "Radeon 8060S",
  "3060l": "RTX 3060 Laptop",
  "3060ti": "RTX 3060 Ti",
  "3070ti": "RTX 3070 Ti",
  "3080-12": "RTX 3080",
  "3080ti": "RTX 3080 Ti",
  "3090ti": "RTX 3090 Ti",
  "4050l": "RTX 4050 Laptop",
  "4060l": "RTX 4060 Laptop",
  "4060ti": "RTX 4060 Ti",
  "4060ti16": "RTX 4060 Ti",
  "4070l": "RTX 4070 Laptop",
  "4070s": "RTX 4070 SUPER",
  "4070ti": "RTX 4070 Ti",
  "4070tis": "RTX 4070 Ti SUPER",
  "4080l": "RTX 4080 Laptop",
  "4080s": "RTX 4080 SUPER",
  "4090l": "RTX 4090 Laptop",
  "5060ti": "RTX 5060 Ti",
  "5060ti8": "RTX 5060 Ti",
  "5070ti": "RTX 5070 Ti",
  "5080l": "RTX 5080 Laptop",
  "5090l": "RTX 5090 Laptop",
  a6000: "RTX A6000",
  pro4000: "RTX PRO 4000",
  pro4500: "RTX PRO 4500",
  pro6000: "RTX PRO 6000 Server",
  "7900xtx": "RX 7900 XTX",
  "9070xt": "RX 9070 XT"
};
var platformMemory = {
  "3050": 8,
  "3060": 12,
  "3070": 8,
  "3080": 10,
  "3090": 24,
  "4060": 8,
  "4070": 12,
  "4080": 16,
  "4090": 24,
  "5060": 8,
  "5070": 12,
  "5080": 16,
  "5090": 32,
  m5u: null,
  "140t": null,
  a770: 16,
  b580: 12,
  "8060s": null,
  "3060l": 6,
  "3060ti": 8,
  "3070ti": 8,
  "3080-12": 12,
  "3080ti": 12,
  "3090ti": 24,
  "4050l": 6,
  "4060l": 8,
  "4060ti": 8,
  "4060ti16": 16,
  "4070l": 8,
  "4070s": 12,
  "4070ti": 12,
  "4070tis": 16,
  "4080l": 12,
  "4080s": 16,
  "4090l": 16,
  "5060ti": 16,
  "5060ti8": 8,
  "5070ti": 16,
  "5080l": 16,
  "5090l": 24,
  a6000: 48,
  pro4000: 24,
  pro4500: 32,
  pro6000: 96,
  "7900xtx": 24,
  "9070xt": 16
};
var hardware = {
  ...supported,
  "5070til": "RTX 5070 Ti Laptop",
  "5070l": "RTX 5070 Laptop",
  "5060l": "RTX 5060 Laptop",
  "5050l": "RTX 5050 Laptop",
  "5050": "RTX 5050",
  "3070l": "RTX 3070 Laptop",
  "3070til": "RTX 3070 Ti Laptop",
  "3080l": "RTX 3080 Laptop",
  "3080til": "RTX 3080 Ti Laptop",
  "3050l": "RTX 3050 Laptop",
  "2080ti": "RTX 2080 Ti",
  "2080": "RTX 2080",
  "2070": "RTX 2070",
  "2060": "RTX 2060",
  "1080ti": "GTX 1080 Ti",
  "1660s": "GTX 1660 SUPER",
  a4000: "RTX A4000",
  a5000: "RTX A5000",
  a100: "A100",
  h100: "H100",
  h200: "H200",
  b200: "B200",
  l40s: "L40S",
  t4: "Tesla T4",
  pro6000w: "RTX PRO 6000 Blackwell Workstation",
  pro5000: "RTX PRO 5000 Blackwell",
  "7800xt": "RX 7800 XT",
  "7900xt": "RX 7900 XT",
  "9070": "RX 9070",
  "6800xt": "RX 6800 XT",
  a750: "Intel Arc A750",
  b570: "Intel Arc B570",
  cpu: "CPU",
  apple: "Apple Silicon",
  cuda: "NVIDIA GPU",
  amd: "AMD GPU",
  intel: "Intel GPU",
  unknown: "Unknown",
  hidden: "Hidden"
};
var families = {
  wan: "Wan",
  wan21: "Wan 2.1",
  wan22: "Wan 2.2",
  ltx: "LTX",
  hy: "HunyuanVideo",
  h3: "MiniMax H3",
  flux: "FLUX",
  sd: "Stable Diffusion",
  sdxl: "SDXL",
  qwen: "Qwen Image",
  cosmos: "Cosmos",
  cog: "CogVideo",
  zimage: "Z-Image",
  other: "Other"
};
var tasks = ["t2v", "i2v", "flf", "ref", "other"];
var statuses = [
  "sampled",
  "exported",
  "review",
  "cached",
  "oom",
  "failed",
  "cancelled"
];
var kinds = ["video", "image", "other"];
var origins = ["graph", "file", "edited"];
var blank = {
  status: "review",
  kind: "other",
  device: "unknown",
  vram: 0,
  ram: 0,
  family: "other",
  task: "other",
  ms: 0,
  width: 0,
  height: 0,
  frames: 0,
  fps: 0,
  duration: 0,
  steps: 0,
  cached: 0,
  samplers: 0,
  files: 0,
  origin: "graph",
  confirmed: false
};
var isFailed = (r3) => r3.status === "oom" || r3.status === "failed" || r3.status === "cancelled";
var isSample = (r3) => r3.status === "sampled" && r3.kind !== "other" && r3.files > 0 && r3.ms > 0 && r3.samplers > 0;
var isTimed = (r3) => isSample(r3) || r3.status === "exported" && r3.files > 0 && r3.ms > 0 && r3.kind !== "other";
var canShare = (r3) => isTimed(r3) || isFailed(r3);
var project = "https://github.com/a842869143-source/ComfyUI-RenderSlip";
var site = "https://a842869143-source.github.io/ComfyUI-RenderSlip/";
var renderslip = "https://a842869143-source.github.io/renderslip/";
var bounds = {
  ms: 6048e5,
  width: 16384,
  height: 16384,
  frames: 5e5,
  fps: 480,
  duration: 3600,
  steps: 1e4,
  vram: 4096,
  ram: 4096,
  cached: 5e4,
  samplers: 5e4,
  files: 5e4
};
var num = (n2, max, fraction = false) => typeof n2 === "number" && Number.isFinite(n2) && n2 > 0 && n2 <= max && (fraction || Number.isInteger(n2)) ? fraction ? Math.round(n2 * 1e3) / 1e3 : n2 : 0;
var numericKeys = Object.keys(bounds);
function clean(r3) {
  if (!r3 || typeof r3.device !== "string" || !Object.hasOwn(hardware, r3.device) || typeof r3.family !== "string" || !Object.hasOwn(families, r3.family) || !tasks.includes(r3.task) || !statuses.includes(r3.status) || !kinds.includes(r3.kind) || !origins.includes(r3.origin) || typeof r3.confirmed !== "boolean")
    throw Error("Invalid receipt");
  const result2 = {
    ...blank,
    status: r3.status,
    kind: r3.kind,
    device: r3.device,
    family: r3.family,
    task: r3.task,
    origin: r3.origin,
    confirmed: r3.confirmed
  };
  for (const key of numericKeys) {
    if (num(r3[key], bounds[key], key === "fps" || key === "duration") !== r3[key])
      throw Error("Invalid number");
    result2[key] = r3[key];
  }
  if ((result2.status === "sampled" || result2.status === "exported") && !isTimed(result2))
    throw Error("Missing evidence");
  if (result2.status === "cached" && result2.ms) throw Error("No cache timing");
  if (result2.confirmed && !isSample(result2)) throw Error("Unconfirmed output");
  if (result2.status === "exported" && result2.samplers) throw Error("Conflicting evidence");
  if (result2.device === "hidden") {
    result2.vram = 0;
    result2.ram = 0;
  }
  return result2;
}
function redact(r3, hide) {
  return clean(hide ? { ...r3, device: "hidden", ram: 0, vram: 0 } : r3);
}
function pack(r3) {
  const s3 = clean(r3);
  return [
    s3.status,
    s3.kind,
    s3.device,
    s3.family,
    s3.task,
    s3.origin,
    Number(s3.confirmed),
    ...numericKeys.map((k2) => s3[k2])
  ].join("~");
}
function unpack(value) {
  if (typeof value !== "string" || value.length > 220 || !/^[a-z0-9~.]+$/.test(value)) return null;
  const [status, kind, device, family2, task, origin, confirmed, ...rest] = value.split("~");
  if (rest.length !== numericKeys.length || rest.some((x3) => !/^\d{1,9}(\.\d{1,3})?$/.test(x3)))
    return null;
  const s3 = {
    ...blank,
    status,
    kind,
    device,
    family: family2,
    task,
    origin,
    confirmed: confirmed === "1"
  };
  numericKeys.forEach((k2, i3) => s3[k2] = Number(rest[i3]));
  try {
    return pack(s3) === value ? clean(s3) : null;
  } catch {
    return null;
  }
}
function shareURL(rows, lang) {
  if (!rows.length || rows.length > 2 || rows.some((r3) => !canShare(r3)))
    throw Error("Nothing to share");
  return site + "?lang=" + lang + "#v1=" + rows.map(pack).join("!");
}
function decodeURL(hash) {
  if (!hash.startsWith("#v1=") || hash.length > 460) return null;
  const rows = hash.slice(4).split("!").map(unpack);
  if (!rows.length || rows.length > 2 || rows.some((r3) => !r3 || !canShare(r3))) return null;
  return rows;
}
function gpuLabel(r3, lang) {
  if (r3.device === "unknown") return lang === "zh" ? "设备未识别" : "Unknown device";
  if (r3.device === "hidden") return lang === "zh" ? "设备已隐藏" : "Device hidden";
  return hardware[r3.device] + (r3.vram ? " · " + r3.vram + " GB" : "");
}
function modelLabel(r3, lang) {
  if (r3.family !== "other") return families[r3.family];
  if (r3.status === "exported") return lang === "zh" ? "视频或图像处理" : "Media processing";
  return lang === "zh" ? "模型未识别" : "Unspecified model";
}
function duration(ms, lang) {
  if (!ms) return "—";
  const zh = lang === "zh";
  if (ms < 6e4) return +(ms / 1e3).toFixed(3) + (zh ? " 秒" : "s");
  const whole = Math.floor(ms / 1e3), h3 = Math.floor(whole / 3600), m3 = Math.floor(whole / 60) % 60, s3 = whole % 60;
  const pad = (x3) => String(x3).padStart(2, "0");
  return (h3 ? h3 + (zh ? " 时 " : "h ") : "") + (h3 ? pad(m3) : m3) + (zh ? " 分 " : "m ") + pad(s3) + (zh ? " 秒" : "s");
}
function size(r3) {
  return r3.width && r3.height ? r3.width + " × " + r3.height : "—";
}
function mediaLabel(r3, lang) {
  const zh = lang === "zh";
  if (r3.kind === "video")
    return r3.duration ? r3.duration + (zh ? " 秒" : "s") : r3.frames ? r3.frames + (zh ? " 帧" : " frames") : zh ? "视频" : "Video";
  if (r3.kind === "image") return zh ? "图片" : "Image";
  return zh ? "任务" : "Job";
}
function result(r3, lang) {
  const labels = {
    sampled: ["Sampling run", "含采样"],
    exported: ["Media export", "仅处理"],
    review: ["Needs review", "待核对"],
    cached: ["Cache reused", "复用缓存"],
    oom: ["Out of memory", "内存不足"],
    failed: ["Failed", "执行失败"],
    cancelled: ["Interrupted", "已中断"]
  };
  return labels[r3.status][lang === "zh" ? 1 : 0];
}
function timeText(r3, lang) {
  return isTimed(r3) ? duration(r3.ms, lang) : result(r3, lang);
}
function realTimeFactor(r3) {
  return isSample(r3) && r3.files === 1 && r3.kind === "video" && r3.duration ? r3.ms / 1e3 / r3.duration : null;
}
function toPlatform(input) {
  const r3 = clean(input);
  if (!isSample(r3) || !r3.confirmed || r3.kind !== "video" || r3.files !== 1 || !r3.width || !r3.height || !r3.duration || !Object.hasOwn(supported, r3.device) || platformMemory[r3.device] !== null && r3.vram !== platformMemory[r3.device] || !["wan22", "h3", "hy", "ltx"].includes(r3.family))
    return null;
  const run = {
    gpu: r3.device,
    ram: r3.ram,
    // RenderSlip v0.4 resolves the generic key to the specific Wan 2.2 release.
    family: r3.family === "wan22" ? "wan" : r3.family,
    task: r3.task,
    mode: "unspecified",
    engine: "ComfyUI",
    width: r3.width,
    height: r3.height,
    clip: r3.duration,
    frames: r3.frames,
    fps: r3.fps,
    steps: r3.steps,
    outcome: "ok",
    seconds: r3.ms / 1e3,
    load: "unknown",
    peak: 0,
    timing: "exec",
    base: "",
    edition: ""
  };
  return { schema: "renderslip/v1", run };
}
function platformURL(s3, lang) {
  const report = toPlatform(s3);
  return report ? renderslip + "?lang=" + lang + "#s1=" + Object.values(report.run).map((v3) => encodeURIComponent(v3)).join("~") : null;
}
function receiptJSON(rows) {
  if (!rows.length || rows.length > 2 || rows.some((r3) => !canShare(r3)))
    throw Error("Nothing to export");
  return JSON.stringify({ schema: "renderslip-capture/v1", runs: rows.map(clean) }, null, 2);
}

// src/capture.ts
var isObject = (v3) => !!v3 && typeof v3 === "object" && !Array.isArray(v3);
var object = (v3) => isObject(v3) ? v3 : {};
var list = (v3) => Array.isArray(v3) ? v3 : [];
var str = (v3) => typeof v3 === "string" ? v3.slice(0, 350) : "";
var gib = (n2) => typeof n2 === "number" ? num(Math.round(n2 / 1073741824), 4096) : 0;
function machine(raw) {
  const info = object(raw);
  const d3 = object(list(info.devices)[0]), kind = str(d3.type);
  const ram = gib(object(info.system).ram_total);
  if (kind === "cpu" || kind === "mps")
    return { device: kind === "cpu" ? "cpu" : "apple", vram: 0, ram };
  const vram = gib(d3.vram_total);
  const name = str(d3.name).replace(/^(?:cuda|hip|xpu):\d+\s+/i, "").replace(/\s+:\s+.*$/, "").replace(/^(?:NVIDIA\s+)?(?:GeForce\s+)?/i, "").replace(/^AMD Radeon\s+/i, "").replace(/\s+GPU$/i, "").replace(/\s+/g, " ").trim();
  const norm = (v3) => v3.toLowerCase().replace(/[™®]|\(r\)|\(tm\)|[\s-]/gi, "");
  const hits = Object.keys(hardware).filter(
    (id) => !["hidden", "unknown", "apple", "cpu", "cuda", "intel", "amd"].includes(id) && norm(hardware[id]) === norm(name)
  );
  let device = hits.length === 1 ? hits[0] : hits.find(
    (k2) => ({
      "3080": 10,
      "3080-12": 12,
      "4060ti": 8,
      "4060ti16": 16,
      "5060ti": 16,
      "5060ti8": 8
    })[k2] === vram
  );
  if (!device)
    device = /radeon|amd/i.test(str(d3.name)) || kind === "hip" ? "amd" : /intel/i.test(name) || kind === "xpu" ? "intel" : kind === "cuda" ? "cuda" : "unknown";
  return { device, vram, ram };
}
var idOK = (id) => typeof id === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(id);
var terminal = ["execution_success", "execution_interrupted", "execution_error"];
function isOOM(data) {
  return /(^|\.)(?:OutOfMemoryError|CUDAOutOfMemoryError|OOMError)$/.test(str(data.exception_type));
}
function clock(a4, b) {
  return typeof a4 === "number" && typeof b === "number" && a4 > 0 && Number.isSafeInteger(a4) && Number.isSafeInteger(b) ? num(b - a4, bounds.ms) : 0;
}
function terminalStatus(event, oom) {
  return event === "execution_interrupted" ? "cancelled" : event === "execution_error" ? oom ? "oom" : "failed" : "review";
}
function missing(s3, device) {
  return clean({
    ...blank,
    ...device,
    status: terminalStatus(s3.event, s3.oom),
    ms: clock(s3.start, s3.end),
    cached: num(s3.cached.length, bounds.cached)
  });
}
var pickOne = (numbers) => {
  const values = new Set(numbers.filter(Boolean));
  return values.size === 1 ? [...values][0] : 0;
};
function family(nodes) {
  const choices = /* @__PURE__ */ new Set();
  const wanVersions = /* @__PURE__ */ new Set();
  for (const { type, inputs } of nodes) {
    const identifiers = [type];
    if (/(?:Checkpoint|UNET|DiffusionModel|Model)Loader|LoaderSimple/i.test(type)) {
      for (const key of ["unet_name", "ckpt_name", "model_name", "model"]) {
        const stem = str(inputs[key]).split(/[\\/]/).pop() || "";
        identifiers.push(stem);
        const version = /^wan(?:video)?[\s._-]?v?2[._-]?([0-9])(?!\d)/i.exec(stem);
        if (version)
          wanVersions.add(version[1] === "2" ? "wan22" : version[1] === "1" ? "wan21" : "wan");
      }
    }
    for (const key of identifiers) {
      if (/^(?:wan(?:[\s._-]?2|video|image|first|camera|animate|character|track|i2v|vace|t2v)|wan[-_])/i.test(
        key
      ))
        choices.add("wan");
      else if (/^(?:ltx[-_.]?v|ltx[-_.]?2|ltxvideo)/i.test(key)) choices.add("ltx");
      else if (/^hunyuan[-_]?video|^hy[-_]?video/i.test(key)) choices.add("hy");
      else if (/^(?:minimax[-_]?h3|pi[-_]?h3|fasth3|h3video)/i.test(key)) choices.add("h3");
      else if (/^(?:flux[._\d-]|fluxguidance)/i.test(key)) choices.add("flux");
      else if (/^(?:sd[-_]?xl|stable[-_]?diffusion[-_]?xl)/i.test(key)) choices.add("sdxl");
      else if (/^(?:sd[-_]?[123]|stable[-_]?diffusion[-_][123]|v1-5-pruned)/i.test(key))
        choices.add("sd");
      else if (/^qwen[-_]?image/i.test(key)) choices.add("qwen");
      else if (/^cosmos/i.test(key)) choices.add("cosmos");
      else if (/^cogvideo/i.test(key)) choices.add("cog");
      else if (/^z[-_]?image/i.test(key)) choices.add("zimage");
    }
  }
  if (choices.size === 1 && choices.has("wan") && wanVersions.size === 1) return [...wanVersions][0];
  return choices.size === 1 ? [...choices][0] : "other";
}
function collectFiles(outputs) {
  const files = [];
  for (const [id, payload] of Object.entries(object(outputs))) {
    const result2 = object(payload);
    const seen = /* @__PURE__ */ new Set();
    for (const key of ["videos", "gifs", "images"]) {
      for (const x3 of list(result2[key])) {
        if (!isObject(x3) || x3.type !== "output" || typeof x3.filename !== "string") continue;
        const unique = str(x3.subfolder) + "/" + x3.filename;
        if (seen.has(unique)) continue;
        seen.add(unique);
        const path = x3.filename.slice(-12);
        const animated = list(result2.animated)[0] === true || result2.animated === true;
        const isVideo = /\.(?:mp4|webm|mov|mkv|avi|m4v|gif)$/i.test(path) || /\.(webp|png|avif)$/i.test(path) && (animated || key === "gifs" && x3.format !== "image/png");
        if (isVideo || /\.(?:png|jpe?g|avif|jxl|webp|tiff?|bmp|exr)$/i.test(path))
          files.push({
            id,
            kind: isVideo ? "video" : "image",
            fps: isVideo ? num(x3.frame_rate, bounds.fps, true) : 0
          });
      }
    }
  }
  return files;
}
function ancestry(graph, roots) {
  const queue = [...roots];
  const seen = /* @__PURE__ */ new Set();
  const result2 = [];
  while (queue.length) {
    const id = queue.pop();
    if (seen.has(id) || !Object.hasOwn(graph, id)) continue;
    seen.add(id);
    const node = object(graph[id]), type = str(node.class_type);
    if (!type) continue;
    const inputs = object(node.inputs);
    result2.push({ id, type, inputs });
    for (const input of Object.values(inputs))
      if (Array.isArray(input) && input.length === 2 && Number.isInteger(input[1]) && ["string", "number"].includes(typeof input[0]))
        queue.push(String(input[0]));
  }
  return result2;
}
function mediaType(nodes) {
  if (nodes.some((n2) => /Video|VHS_|AnimateDiff|SaveAnimated|LTXV|HunyuanVideo|CogVideo/i.test(n2.type)))
    return "video";
  return nodes.some((n2) => /SaveImage|LatentImage|ImageScale|EmptyImage/i.test(n2.type)) ? "image" : "other";
}
var dimension = /^(?:Empty.*(?:LatentImage|LatentVideo|VideoLatent|Video|Latent|Image)|.*(?:ImageToVideo|TextToVideo|FirstLastFrameToVideo|LatentVideo)|ImageScale|VHS_LoadVideo|H3.*Video)/i;
var sampler = /^(?:KSampler(?:Advanced|SelectSteps|With.*)?|SamplerCustom(?:Advanced)?|WanVideoSampler.*|.*KSampler(?:Advanced)?|.*VideoSampler|.*H3Sampler|SamplerDPMAdaptive|FluxSampler|.*UltimateSDUpscale)$/i;
var isVideoMaker = /CreateVideo|VHS_VideoCombine|VideoCombine|SaveAnimated|SaveWebm|SaveVideo|LTXVConditioning|VideoToAnimated/i;
var frameChanging = /interpolat|rife|vfi|frame.?blend|frame.?duplic|Video.?Trim|TrimVideo|PingPong|VideoSlice|ImageFromBatch|ImageBatch|FrameRate|RepeatImageBatch|SelectEvery/i;
var resize = /Upscale|Crop|PadImage|ImageResize|Rescale|LatentResize|ResizeImage|ResizeVideo|ExtendVideo|Rotate|ScaleBy|Composite|Outpaint/i;
function params(nodes, kind, multiple) {
  const samplers = nodes.filter((n2) => sampler.test(n2.type));
  const sizes = nodes.filter((n2) => dimension.test(n2.type));
  const producers = nodes.filter((n2) => isVideoMaker.test(n2.type));
  const field = (nodes2, keys, max, frac = false) => pickOne(nodes2.flatMap((n2) => keys.map((k2) => num(n2.inputs[k2], max, frac))));
  const dims = !multiple && !nodes.some((n2) => resize.test(n2.type));
  const width = dims ? field(sizes, ["width"], bounds.width) : 0;
  const height = dims ? field(sizes, ["height"], bounds.height) : 0;
  const steps = samplers.length === 1 ? field(
    [
      ...samplers,
      ...nodes.filter((n2) => /^(?:Basic|Karras|Exponential|LTXV)Scheduler$/.test(n2.type))
    ],
    ["steps"],
    bounds.steps
  ) : 0;
  const isClip = kind === "video" && !multiple;
  const fps = isClip ? field(producers, ["fps", "frame_rate"], bounds.fps, true) : 0;
  const changed = nodes.some(
    (n2) => frameChanging.test(n2.type) || n2.inputs.extra_latents != null || n2.inputs.add_cond_latents != null || n2.inputs.pingpong === true || !!num(n2.inputs.loop_count, 1e3)
  );
  const frames = isClip && !changed ? field(sizes, ["length", "num_frames", "frames"], bounds.frames) || field(
    sizes.filter((n2) => n2.type === "EmptyImage"),
    ["batch_size"],
    bounds.frames
  ) : 0;
  const duration2 = fps && frames ? num(frames / fps, bounds.duration, true) : 0;
  const task = kind !== "video" ? "other" : nodes.some(
    (n2) => /FirstLastFrameToVideo/i.test(n2.type) || n2.inputs.start_image != null && n2.inputs.end_image != null
  ) ? "flf" : nodes.some(
    (n2) => /ImageToVideo|WanI2V/i.test(n2.type) && ["start_image", "image", "init_image", "start_frame"].some(
      (k2) => n2.inputs[k2] != null
    )
  ) ? "i2v" : nodes.some((n2) => /TextToVideo|T2V/i.test(n2.type)) ? "t2v" : "other";
  return { samplers, task, width, height, frames, fps, duration: duration2, steps };
}
function capture(data, signal, device, client) {
  if (!idOK(signal.id) || !isObject(data) || !Object.hasOwn(data, signal.id)) return null;
  const job = object(data[signal.id]), prompt = list(job.prompt), graph = object(prompt[2]);
  if (prompt[1] !== signal.id || Object.keys(graph).length > 5e4) return null;
  const owner = object(prompt[3]).client_id;
  if (client && typeof owner === "string" && owner !== client) return null;
  const history = object(job.status);
  const messages = list(history.messages).filter(
    (m3) => Array.isArray(m3) && isObject(m3[1]) && m3[1].prompt_id === signal.id
  );
  const start = messages.find((m3) => m3[0] === "execution_start")?.[1], end = messages.find((m3) => terminal.includes(m3[0]));
  if (!start || !end || end[0] !== signal.event || !terminal.includes(signal.event)) return null;
  if (signal.start && start.timestamp && signal.start !== start.timestamp) return null;
  if (signal.end && end[1].timestamp && signal.end !== end[1].timestamp) return null;
  const ms = clock(start.timestamp, end[1].timestamp);
  const cache = messages.find((m3) => m3[0] === "execution_cached")?.[1];
  const cached = new Set(
    (Array.isArray(cache?.nodes) ? cache.nodes : signal.cached).map(String)
  );
  const outputs = collectFiles(job.outputs);
  const selected = outputs.some((x3) => x3.kind === "video") ? outputs.filter((x3) => x3.kind === "video") : outputs;
  const roots = selected.length ? [...new Set(selected.map((x3) => x3.id))] : list(prompt[4]).map(String);
  const nodes = ancestry(graph, roots.length ? roots : Object.keys(graph));
  const kind = selected[0]?.kind || mediaType(nodes);
  const { samplers, ...fields } = params(nodes, kind, roots.length > 1);
  if (selected.length === 1 && selected[0].fps && kind === "video") {
    fields.fps = selected[0].fps;
    fields.duration = fields.frames ? num(fields.frames / fields.fps, bounds.duration, true) : 0;
  }
  const details = {
    ...blank,
    ...device,
    ...fields,
    ms,
    kind,
    family: family(nodes),
    cached: num(cached.size, bounds.cached),
    samplers: num(samplers.length, bounds.samplers),
    files: num(selected.length, bounds.files)
  };
  if (signal.event !== "execution_success") {
    return clean({ ...details, status: terminalStatus(signal.event, isOOM(end[1]) || signal.oom) });
  }
  const complete = history.completed === true && history.status_str === "success";
  const cachedSample = samplers.some((n2) => cached.has(n2.id));
  const cachedOutput = roots.some((id) => cached.has(id));
  if (complete && (!!samplers.length && samplers.every((n2) => cached.has(n2.id)) || roots.length > 0 && roots.every((id) => cached.has(id)))) {
    return clean({ ...details, status: "cached", ms: 0 });
  }
  const fresh = complete && ms > 0 && Array.isArray(cache?.nodes) && !cachedOutput && !cachedSample && roots.length === 1 && selected.length === outputs.length && !!details.files && nodes.some((n2) => n2.id === roots[0]);
  const status = !fresh ? "review" : samplers.length ? "sampled" : "exported";
  return clean({ ...details, status });
}

// src/collector.ts
var progress = ["execution_start", "execution_cached", ...terminal];
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var timestamp = (x3) => typeof x3 === "number" && Number.isSafeInteger(x3) && x3 > 0 ? x3 : 0;
var limit = 8 * 1024 * 1024;
async function boundedJSON(resp) {
  if (!resp.ok || !resp.body || Number(resp.headers.get("content-length")) > limit) {
    await resp.body?.cancel();
    return null;
  }
  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let n2 = 0, s3 = "";
  try {
    for (; ; ) {
      const { value, done } = await reader.read();
      if (done) break;
      n2 += value.byteLength;
      if (n2 > limit) {
        await reader.cancel();
        return null;
      }
      s3 += decoder.decode(value, { stream: true });
    }
    return JSON.parse(s3 + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}
var Collector = class {
  active = /* @__PURE__ */ new Map();
  finishing = /* @__PURE__ */ new Map();
  done = /* @__PURE__ */ new Set();
  listening = false;
  seq = 0;
  api;
  add;
  onCount;
  retry;
  constructor(api2, add, onCount, retry = [0, 120, 280, 600, 1200, 2400]) {
    this.api = api2;
    this.add = add;
    this.onCount = onCount;
    this.retry = retry;
  }
  count() {
    this.onCount(this.active.size + this.finishing.size);
  }
  start() {
    if (this.listening) return;
    this.listening = true;
    for (const type of progress) this.api.addEventListener(type, this.event);
    this.api.addEventListener("reconnecting", this.disconnect);
  }
  disconnect = () => {
    this.active.clear();
    this.count();
  };
  reset() {
    for (const controller of this.finishing.values()) controller.abort();
    this.finishing.clear();
    this.active.clear();
    this.done.clear();
    this.count();
  }
  stop() {
    if (!this.listening) return;
    this.listening = false;
    for (const type of progress) this.api.removeEventListener(type, this.event);
    this.api.removeEventListener("reconnecting", this.disconnect);
    this.reset();
  }
  event = (e3) => {
    const d3 = e3.detail;
    if (!this.listening || !isObject(d3) || !idOK(d3.prompt_id)) return;
    const id = d3.prompt_id;
    if (this.done.has(id) || this.finishing.has(id)) return;
    if (e3.type === "execution_start") {
      if (this.active.has(id) || this.active.size >= 64) return;
      this.active.set(id, {
        signal: { id, start: timestamp(d3.timestamp), end: 0, event: "", oom: false, cached: [] },
        seq: ++this.seq,
        client: this.api.clientId
      });
      this.count();
      return;
    }
    const job = this.active.get(id);
    if (!job) return;
    if (e3.type === "execution_cached") {
      if (Array.isArray(d3.nodes)) job.signal.cached = d3.nodes.slice(0, 5e4).filter(idOK);
      return;
    }
    if (!terminal.includes(e3.type)) return;
    this.active.delete(id);
    job.signal.end = timestamp(d3.timestamp);
    job.signal.event = e3.type;
    job.signal.oom = e3.type === "execution_error" && isOOM(d3);
    this.done.add(id);
    if (this.done.size > 256) this.done.delete(this.done.values().next().value);
    if (this.finishing.size >= 32) {
      this.add(missing(job.signal, machine(null)), job.seq);
      this.count();
      return;
    }
    const controller = new AbortController();
    this.finishing.set(id, controller);
    this.count();
    void this.finish(job, controller).finally(() => {
      if (this.finishing.get(id) === controller) {
        this.finishing.delete(id);
        this.count();
      }
    });
  };
  async read(path, signal) {
    if (signal.aborted) return null;
    const timeout = new AbortController();
    const abort = () => timeout.abort();
    signal.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, 4500);
    try {
      const response = await this.api.fetchApi(path, {
        method: "GET",
        signal: timeout.signal,
        cache: "no-store",
        redirect: "error"
      });
      return await boundedJSON(response);
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
    }
  }
  async finish(job, controller) {
    const { signal: s3, seq, client } = job;
    const abort = controller.signal;
    const device = this.read("/system_stats", abort).then(machine);
    let receipt = null;
    try {
      for (const delay of this.retry) {
        if (abort.aborted) return;
        if (delay) await wait(delay);
        if (abort.aborted) return;
        const data = await this.read("/history/" + encodeURIComponent(s3.id), abort);
        if (abort.aborted) return;
        if (!isObject(data)) break;
        if (!Object.hasOwn(data, s3.id)) continue;
        const item = data[s3.id];
        const params2 = isObject(item) && Array.isArray(item.prompt) ? item.prompt[3] : null;
        if (client && isObject(params2) && typeof params2.client_id === "string" && params2.client_id !== client)
          return;
        receipt = capture(data, s3, await device, client);
        break;
      }
    } catch {
    }
    const safe = receipt ?? missing(s3, await device);
    if (!abort.aborted) this.add(safe, seq);
  }
};

// src/session.ts
var storageKey = "renderslip.session.v1";
var keep = 30;
var Session = class {
  rows = [];
  lang;
  paused = false;
  count = 0;
  memoryOnly = false;
  hide = false;
  collector;
  storage;
  listeners = /* @__PURE__ */ new Set();
  serial = 0;
  constructor(api2, locale2, storage) {
    this.lang = locale2.toLowerCase().startsWith("zh") ? "zh" : "en";
    this.storage = storage;
    this.memoryOnly = !storage;
    this.restore();
    this.collector = new Collector(
      api2,
      (r3, n2) => {
        this.rows = [{ key: n2, slip: clean(r3) }, ...this.rows].sort((a4, b) => b.key - a4.key).slice(0, keep);
        this.notify(true);
      },
      (n2) => {
        this.count = n2;
        this.notify();
      }
    );
    if (!this.paused) this.collector.start();
  }
  restore() {
    try {
      const raw = this.storage?.getItem(storageKey);
      if (!raw || raw.length > 12e3) return;
      const p3 = JSON.parse(raw);
      if (p3?.lang === "zh" || p3?.lang === "en") this.lang = p3.lang;
      this.paused = p3?.paused === true;
      this.hide = p3?.hide === true;
      if (Array.isArray(p3?.rows))
        for (const wire of p3.rows.slice(0, keep)) {
          const slip = unpack(wire);
          if (slip) this.rows.push({ key: --this.serial, slip });
        }
    } catch {
      this.memoryOnly = true;
    }
  }
  notify(save2 = false) {
    if (save2 && this.storage) {
      try {
        this.storage.setItem(
          storageKey,
          JSON.stringify({
            lang: this.lang,
            paused: this.paused,
            hide: this.hide,
            rows: this.rows.map((x3) => pack(x3.slip))
          })
        );
        this.memoryOnly = false;
      } catch {
        this.memoryOnly = true;
        try {
          this.storage.removeItem(storageKey);
        } catch {
        }
      }
    }
    for (const listener of this.listeners) listener();
  }
  subscribe(fn) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }
  pause() {
    this.paused = !this.paused;
    if (this.paused) this.collector.stop();
    else this.collector.start();
    this.notify(true);
  }
  toggleLanguage() {
    this.lang = this.lang === "zh" ? "en" : "zh";
    this.notify(true);
  }
  setHidden(hide) {
    this.hide = hide;
    this.notify(true);
  }
  clear() {
    this.rows = [];
    this.collector.reset();
    this.notify(true);
  }
  remove(key) {
    this.rows = this.rows.filter((r3) => r3.key !== key);
    this.notify(true);
  }
  update(key, slip) {
    this.rows = this.rows.map((x3) => x3.key === key ? { key, slip: clean(slip) } : x3);
    this.notify(true);
  }
  dispose() {
    this.listeners.clear();
    this.collector.stop();
  }
};

// node_modules/preact/hooks/dist/hooks.mjs
var t2;
var r2;
var u2;
var o2 = Object.is;
var i2 = 0;
var f2 = [];
var c2 = [];
var e2 = n;
var a2 = e2.__r;
var v2 = e2.diffed;
var l2 = e2.__c;
var h2 = e2.unmount;
function m2(n2) {
  var u3 = t2++;
  e2.__h && e2.__h(r2, u3, i2 || n2), i2 = 0;
  var o4 = r2.__H || (r2.__H = { __: [], __h: [] });
  return o4.__[u3] || (o4.__[u3] = {});
}
function s2(n2) {
  return i2 = 1, p2(D2, n2);
}
function p2(n2, t3, u3) {
  var i3, f4 = m2(2);
  return f4.t = n2, f4.__c || (f4.__ = [u3 ? u3(t3) : D2(void 0, t3), function(n3) {
    var t4 = (f4.__N || f4.__)[0], r3 = f4.t(t4, n3);
    o2(t4, r3) || (f4.__N = [r3, f4.__[1]], f4.__c.setState({}));
  }], f4.__c = r2, r2.__f || (r2.__f = true, r2.shouldComponentUpdate = (i3 = r2.shouldComponentUpdate, function(n3, t4, r3) {
    var u4 = this.__H;
    if (!u4) return true;
    var f5 = false, c3 = this.props != n3;
    if (u4.__.some(function(n4) {
      n4.__N && (f5 = true, o2(n4.__[0], n4.__N[0]) || (c3 = true));
    }), i3) {
      var e3 = i3.call(this, n3, t4, r3);
      return f5 ? e3 || c3 : e3;
    }
    return !f5 || c3;
  }))), f4.__;
}
function y2(n2, t3) {
  var u3 = m2(3);
  !e2.__s && C2(u3.__H, t3) && (u3.__P = true, u3.__ = n2, u3.u = t3, r2.__H.__h.push(u3));
}
function d2(n2, t3) {
  var u3 = m2(4);
  !e2.__s && C2(u3.__H, t3) && (u3.__P = false, u3.__ = n2, u3.u = t3, r2.__h.push(u3));
}
function _2(n2) {
  return i2 = 5, A2(function() {
    return { current: n2 };
  }, []);
}
function A2(n2, t3) {
  var r3 = m2(7);
  return C2(r3.__H, t3) && (r3.__ = n2(), r3.__H = t3), r3.__;
}
function x2(n2) {
  for (var t3, r3 = [], u3 = function() {
    try {
      z2(t3);
    } catch (u4) {
      n2 ? e2.__e(u4, { __: (t3 = t3.__P) && t3.__v }) : (t3.__c = function() {
        throw u4;
      }, r3.push(t3));
    }
  }; t3 = c2.shift(); ) u3();
  c2 = r3;
}
function O2() {
  var n2;
  do {
    for (x2(1); n2 = f2.shift(); ) {
      var t3 = n2.__H;
      if (n2.__P && t3) try {
        t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
      } catch (r3) {
        t3.__h = [], e2.__e(r3, n2.__v);
      }
    }
  } while (c2.length);
}
e2.__k = x2, e2.__r = function(n2) {
  a2 && a2(n2);
  var u3 = n2.__c, o4 = u3.__H;
  o4 && (r2 == u3 ? u3.__h = [] : (o4.__h.some(z2), o4.__h.some(B2)), o4.__h = [], o4.__.some(function(n3) {
    n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
  })), r2 = u3, t2 = 0;
}, e2.diffed = function(n2) {
  v2 && v2(n2);
  var t3 = n2.__c;
  t3 && t3.__H && (t3.__H.__h.length && k(f2.push(t3)), t3.__H.__.some(function(n3) {
    n3.u && (n3.__H = n3.u);
  })), r2 = null;
}, e2.__c = function(n2, t3) {
  t3.some(function(n3) {
    try {
      n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
        return !n4.__ || B2(n4);
      });
    } catch (t4) {
      n3.__h = [function() {
        throw t4;
      }];
    }
  }), l2 && l2(n2, t3);
}, e2.unmount = function(n2) {
  h2 && h2(n2);
  var t3, r3, u3 = n2.__c;
  u3 && u3.__H && (u3.__H.__.some(function(u4) {
    try {
      if (u4.__P && u4.__c) {
        if (void 0 === r3) {
          for (r3 = n2.__; r3 && (!r3.__c || !r3.__c.__P); ) r3 = r3.__;
          r3 = r3 && r3.__c;
        }
        u4.__P = r3, k(c2.push(u4));
      } else z2(u4);
    } catch (n3) {
      t3 = n3;
    }
  }), u3.__H = void 0, t3 && e2.__e(t3, u3.__v));
};
var P2 = "function" == typeof requestAnimationFrame;
function g2(n2) {
  var t3 = function() {
    clearTimeout(r3), P2 && cancelAnimationFrame(u3), setTimeout(n2);
  }, r3 = setTimeout(t3, 35), u3 = P2 && requestAnimationFrame(t3);
}
function k(n2) {
  1 != n2 && u2 == e2.requestAnimationFrame || ((u2 = e2.requestAnimationFrame) || g2)(O2);
}
function z2(n2) {
  var t3 = n2.__c;
  "function" == typeof t3 && (n2.__c = void 0, t3());
}
function B2(n2) {
  n2.__c = n2.__();
}
function C2(n2, t3) {
  return !n2 || n2.length != t3.length || t3.some(function(t4, r3) {
    return !o2(t4, n2[r3]);
  });
}
function D2(n2, t3) {
  return "function" == typeof t3 ? t3(n2) : t3;
}

// src/format.ts
var tr = (lang) => (en, zh) => lang === "zh" ? zh : en;
var taskLabels = {
  t2v: ["Text to video", "文生视频"],
  i2v: ["Image to video", "图生视频"],
  flf: ["First and last frames", "首尾帧"],
  ref: ["Reference to video", "参考生视频"],
  other: ["Unspecified", "未注明"]
};
var inputLabel = (r3, l3) => taskLabels[r3.task][l3 === "zh" ? 1 : 0];
var originLabel = (r3, l3) => {
  const t3 = tr(l3);
  return r3.origin === "file" ? t3("File metadata", "文件信息") : r3.origin === "edited" ? t3("User edited", "手动修订") : t3("Workflow estimate", "工作流推断");
};
var setting = (r3, l3) => [
  size(r3),
  r3.kind === "video" ? mediaLabel(r3, l3) : "",
  r3.steps ? r3.steps + tr(l3)(" steps", " 步") : ""
].filter((x3) => x3 && x3 !== "—").join(" · ") || mediaLabel(r3, l3);
var shortOutput = (r3, l3) => r3.files > 1 ? r3.files + tr(l3)(" files", " 个文件") : r3.kind === "image" ? tr(l3)("Image", "图片") : mediaLabel(r3, l3);
var scale = (v3) => v3 < 0.01 ? "<0.01" : Number(v3.toFixed(v3 < 10 ? 2 : 1)).toLocaleString("en-US");
var timing = (r3, l3) => r3.ms && isTimed(r3) ? duration(r3.ms, l3) : result(r3, l3);
var clockText = (ms) => {
  if (!ms) return "—";
  if (ms < 6e4) return (ms / 1e3).toFixed(ms < 100 || ms > 59994 ? 3 : 2) + "s";
  const seconds = Math.floor(ms / 1e3), h3 = Math.floor(seconds / 3600);
  const pad = (n2) => String(n2).padStart(2, "0");
  return (h3 ? h3 + ":" : "") + (h3 ? pad(Math.floor(seconds / 60) % 60) : pad(Math.floor(seconds / 60))) + ":" + pad(seconds % 60);
};
var classification = (r3, l3) => {
  const t3 = tr(l3);
  if (r3.status === "cached")
    return t3(
      "The output or every recognized sampler was cached. Excluded from timing and sharing.",
      "输出节点或所有已识别的采样器复用了缓存。这条记录不计时，也不参与分享。"
    );
  if (r3.status === "review")
    return t3(
      "No clear saved output, incomplete history, or mixed cache. Try a fresh run with one Save node.",
      "未能确认单一保存结果、历史不完整或部分采样命中缓存。请用一个保存节点重新运行。"
    );
  if (r3.status === "cancelled")
    return t3(
      "The run was interrupted. Time until interruption is separate from generation time.",
      "任务被中断。中断前用时不计入成功生成。"
    );
  if (r3.status === "oom")
    return t3(
      "Memory ran out. The event does not distinguish system memory from VRAM.",
      "内存不足。仅凭报错类型无法确定是内存还是显存。"
    );
  if (r3.status === "failed")
    return t3(
      "The job failed. Error text was discarded for privacy.",
      "执行失败。为保护隐私，未保留错误原文。"
    );
  if (r3.status === "exported")
    return t3(
      "No known sampler on this branch. Time covers processing and export only.",
      "在输出分支未识别到采样器。仅记录处理与导出耗时。"
    );
  if (r3.files > 1)
    return t3("Batch timing covers all saved outputs.", "这次计时包含批量保存的全部结果。");
  if (r3.confirmed) return t3("Output checked by the person who ran it.", "运行者已核对输出。");
  return t3(
    "Check the actual output before submitting a video result.",
    "填写视频实测前，请核对实际输出。"
  );
};
var demoA = clean({
  ...blank,
  status: "sampled",
  kind: "video",
  device: "4060l",
  vram: 8,
  ram: 32,
  family: "wan",
  task: "i2v",
  ms: 268400,
  width: 832,
  height: 480,
  frames: 81,
  fps: 16,
  duration: 5.063,
  steps: 20,
  cached: 3,
  samplers: 1,
  files: 1
});
var demoB = clean({ ...demoA, steps: 12, ms: 181350, cached: 4 });
var linkFor = (rows, lang, demo) => demo ? site + "?lang=" + lang + (rows.length === 2 ? "#compare" : "#demo") : shareURL(rows, lang);
function delta(rows, l3) {
  const [a4, b] = rows;
  const t3 = tr(l3);
  if (!a4 || !b || !isTimed(a4) || !isTimed(b) || a4.kind !== b.kind || a4.status !== b.status) return "";
  const diff = b.ms - a4.ms;
  if (!diff) return t3("Equal elapsed time", "两次用时相同");
  return t3("B took ", "B ") + (diff < 0 ? t3("", "少用 ") : t3("", "多用 ")) + duration(Math.abs(diff), l3) + t3(diff < 0 ? " less" : " more", "");
}
function clipboardText(rows, l3, demo) {
  const t3 = tr(l3);
  return [
    demo ? t3("RenderSlip · Example", "RenderSlip · 示例") : t3("RenderSlip · ComfyUI runs", "RenderSlip · ComfyUI 实测"),
    ...rows.map(
      (r3, i3) => [
        rows.length === 2 ? i3 ? "B" : "A" : "",
        modelLabel(r3, l3),
        gpuLabel(r3, l3),
        setting(r3, l3),
        result(r3, l3),
        isTimed(r3) ? duration(r3.ms, l3) : "",
        originLabel(r3, l3)
      ].filter(Boolean).join(" / ")
    ),
    delta(rows, l3),
    linkFor(rows, l3, demo)
  ].filter(Boolean).join("\n");
}
function readReceipt(raw) {
  if (raw.length > 16384) return null;
  try {
    const doc = JSON.parse(raw);
    if (doc?.schema !== "renderslip-capture/v1" || !Array.isArray(doc.runs) || !doc.runs.length || doc.runs.length > 2)
      return null;
    const rows = doc.runs.map(clean);
    return rows.every(canShare) ? rows : null;
  } catch {
    return null;
  }
}
function readShared(value) {
  const raw = value.trim();
  if (raw.length > 16384) return null;
  if (raw.startsWith("{")) return readReceipt(raw);
  if (raw.startsWith("#v1=")) return decodeURL(raw);
  if (!raw.startsWith(site)) return null;
  try {
    const url = new URL(raw);
    const canonical = new URL(site);
    if (url.origin !== canonical.origin || url.pathname !== canonical.pathname) return null;
    return decodeURL(url.hash);
  } catch {
    return null;
  }
}
function metricLabel(r3, l3) {
  const t3 = tr(l3);
  if (isSample(r3)) return t3("Execution time", "执行用时");
  if (r3.status === "exported") return t3("Processing time", "处理用时");
  return t3("Run status", "执行状态");
}

// site/icon.svg
var icon_default = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">\n<path d="M3 9a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v7a4 4 0 0 0 0 8v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-7a4 4 0 0 0 0-8Z" fill="#ee5625"/>\n<path d="M27 6v28" stroke="#ffdbbd" stroke-width="2" stroke-dasharray="2 4"/>\n<path fill="#fff" d="M13 13.8q0-1.5 1.3-.7L23 19q1.4 1 0 2l-8.7 5.9q-1.3.8-1.3-.7Z"/>\n</svg>\n';

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f3 = /* @__PURE__ */ Symbol.for("pv");
var o3 = 0;
function a3(t3, e3, n2, u3, a4, i3) {
  e3 || (e3 = {});
  var c3, l3, p3 = e3;
  if ("ref" in p3 && "function" != typeof t3) for (l3 in p3 = {}, e3) "ref" == l3 ? c3 = e3[l3] : p3[l3] = e3[l3];
  var s3 = { type: t3, props: p3, key: n2, ref: c3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f3, __v: --o3, __i: -1, __u: 0 };
  return (a4 || i3) && (s3.__source = a4, s3.__self = i3), n.vnode && n.vnode(s3), s3;
}

// src/icons.tsx
var paths = {
  next: "M9 5l7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  close: "M5 5l14 14M5 19 19 5",
  settings: "M3 7h4m4 0h10M3 17h10m4 0h4 M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  pause: "M8 5v14m8-14v14",
  play: "M6 4l13 8-13 8Z",
  check: "M4 13l5 5L20 6",
  checkFile: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm0 0v6h6M8 14l3 3 5-5",
  export: "M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M12 15V3M7 8l5-5 5 5",
  compare: "M4 5h7v14H4z M15 5h5v14h-5z",
  link: "M10 13a4.5 4.5 0 0 0 6 .3l4-4a4.5 4.5 0 0 0-6-6l-2 2 M14 11a4.5 4.5 0 0 0-6-.3l-4 4a4.5 4.5 0 0 0 6 6l2-2",
  download: "M12 3v12M7 10l5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4",
  image: "M4 3.5h16a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM3 17l6-6 6 6 3-3 3 3M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",
  copy: "M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM16 5V3H3v13h1",
  external: "M8 16 20 4M10 4h10v10M6 5H4v15h15v-2",
  shield: "M12 2a21 21 0 0 0 9 4c0 9-3 12-9 16C6 19 3 16 3 6a21 21 0 0 0 9-4Zm-4 9 3 3 5-5",
  trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  swap: "M3 8h17l-4-4M21 16H4l4 4",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2",
  history: "M3 5v5h5M3.3 10a9 9 0 1 1 2.1 8M12 7v5l4 2",
  code: "M8 5 2 12l6 7m8-14 6 7-6 7m-2-16-4 18",
  pen: "M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1Zm10-10 4 4",
  refresh: "M4 11a8 8 0 1 1 1 5M4 4v7h7"
};
function Icon({ name, size: size2 = 17 }) {
  return /* @__PURE__ */ a3(
    "svg",
    {
      width: size2,
      height: size2,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ a3("path", { d: paths[name] })
    }
  );
}
function Mark() {
  return /* @__PURE__ */ a3("span", { class: "mark", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: icon_default } });
}
function Brand() {
  return /* @__PURE__ */ a3("span", { class: "brand", children: [
    /* @__PURE__ */ a3(Mark, {}),
    "RenderSlip"
  ] });
}

// node_modules/uqr/dist/index.mjs
var QrCodeDataType = /* @__PURE__ */ ((QrCodeDataType2) => {
  QrCodeDataType2[QrCodeDataType2["Border"] = -1] = "Border";
  QrCodeDataType2[QrCodeDataType2["Data"] = 0] = "Data";
  QrCodeDataType2[QrCodeDataType2["Function"] = 1] = "Function";
  QrCodeDataType2[QrCodeDataType2["Position"] = 2] = "Position";
  QrCodeDataType2[QrCodeDataType2["Timing"] = 3] = "Timing";
  QrCodeDataType2[QrCodeDataType2["Alignment"] = 4] = "Alignment";
  return QrCodeDataType2;
})(QrCodeDataType || {});
var LOW = [0, 1];
var MEDIUM = [1, 0];
var QUARTILE = [2, 3];
var HIGH = [3, 2];
var EccMap = {
  L: LOW,
  M: MEDIUM,
  Q: QUARTILE,
  H: HIGH
};
var NUMERIC_REGEX = /^\d*$/;
var ALPHANUMERIC_REGEX = /^[A-Z0-9 $%*+./:-]*$/;
var ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
var MIN_VERSION = 1;
var MAX_VERSION = 40;
var PENALTY_N1 = 3;
var PENALTY_N2 = 3;
var PENALTY_N3 = 40;
var PENALTY_N4 = 10;
var ECC_CODEWORDS_PER_BLOCK = [
  // Version: (note that index 0 is for padding, and is set to an illegal value)
  // 0,  1,  2,  3,  4,  5,  6,  7,  8,  9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40    Error correction level
  [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  // Low
  [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
  // Medium
  [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  // Quartile
  [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
  // High
];
var NUM_ERROR_CORRECTION_BLOCKS = [
  // Version: (note that index 0 is for padding, and is set to an illegal value)
  // 0, 1, 2, 3, 4, 5, 6, 7, 8, 9,10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40    Error correction level
  [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  // Low
  [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
  // Medium
  [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
  // Quartile
  [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
  // High
];
var QrCode = class {
  /* -- Constructor (low level) and fields -- */
  // Creates a new QR Code with the given version number,
  // error correction level, data codeword bytes, and mask number.
  // This is a low-level API that most users should not use directly.
  // A mid-level API is the encodeSegments() function.
  constructor(version, ecc, dataCodewords, msk) {
    this.version = version;
    this.ecc = ecc;
    if (version < MIN_VERSION || version > MAX_VERSION)
      throw new RangeError("Version value out of range");
    if (msk < -1 || msk > 7)
      throw new RangeError("Mask value out of range");
    this.size = version * 4 + 17;
    const row = Array.from({ length: this.size }).fill(false);
    for (let i3 = 0; i3 < this.size; i3++) {
      this.modules.push(row.slice());
      this.types.push(row.map(() => 0));
    }
    this.drawFunctionPatterns();
    const allCodewords = this.addEccAndInterleave(dataCodewords);
    this.drawCodewords(allCodewords);
    if (msk === -1) {
      let minPenalty = 1e9;
      for (let i3 = 0; i3 < 8; i3++) {
        this.applyMask(i3);
        this.drawFormatBits(i3);
        const penalty = this.getPenaltyScore();
        if (penalty < minPenalty) {
          msk = i3;
          minPenalty = penalty;
        }
        this.applyMask(i3);
      }
    }
    this.mask = msk;
    this.applyMask(msk);
    this.drawFormatBits(msk);
  }
  /* -- Fields -- */
  // The width and height of this QR Code, measured in modules, between
  // 21 and 177 (inclusive). This is equal to version * 4 + 17.
  size;
  // The index of the mask pattern used in this QR Code, which is between 0 and 7 (inclusive).
  // Even if a QR Code is created with automatic masking requested (mask = -1),
  // the resulting object still has a mask value between 0 and 7.
  mask;
  // The modules of this QR Code (false = light, true = dark).
  // Immutable after constructor finishes. Accessed through getModule().
  modules = [];
  types = [];
  /* -- Accessor methods -- */
  // Returns the color of the module (pixel) at the given coordinates, which is false
  // for light or true for dark. The top left corner has the coordinates (x=0, y=0).
  // If the given coordinates are out of bounds, then false (light) is returned.
  getModule(x3, y3) {
    return x3 >= 0 && x3 < this.size && y3 >= 0 && y3 < this.size && this.modules[y3][x3];
  }
  /* -- Private helper methods for constructor: Drawing function modules -- */
  // Reads this object's version field, and draws and marks all function modules.
  drawFunctionPatterns() {
    for (let i3 = 0; i3 < this.size; i3++) {
      this.setFunctionModule(6, i3, i3 % 2 === 0, QrCodeDataType.Timing);
      this.setFunctionModule(i3, 6, i3 % 2 === 0, QrCodeDataType.Timing);
    }
    this.drawFinderPattern(3, 3);
    this.drawFinderPattern(this.size - 4, 3);
    this.drawFinderPattern(3, this.size - 4);
    const alignPatPos = this.getAlignmentPatternPositions();
    const numAlign = alignPatPos.length;
    for (let i3 = 0; i3 < numAlign; i3++) {
      for (let j2 = 0; j2 < numAlign; j2++) {
        if (!(i3 === 0 && j2 === 0 || i3 === 0 && j2 === numAlign - 1 || i3 === numAlign - 1 && j2 === 0))
          this.drawAlignmentPattern(alignPatPos[i3], alignPatPos[j2]);
      }
    }
    this.drawFormatBits(0);
    this.drawVersion();
  }
  // Draws two copies of the format bits (with its own error correction code)
  // based on the given mask and this object's error correction level field.
  drawFormatBits(mask) {
    const data = this.ecc[1] << 3 | mask;
    let rem = data;
    for (let i3 = 0; i3 < 10; i3++)
      rem = rem << 1 ^ (rem >>> 9) * 1335;
    const bits = (data << 10 | rem) ^ 21522;
    for (let i3 = 0; i3 <= 5; i3++)
      this.setFunctionModule(8, i3, getBit(bits, i3));
    this.setFunctionModule(8, 7, getBit(bits, 6));
    this.setFunctionModule(8, 8, getBit(bits, 7));
    this.setFunctionModule(7, 8, getBit(bits, 8));
    for (let i3 = 9; i3 < 15; i3++)
      this.setFunctionModule(14 - i3, 8, getBit(bits, i3));
    for (let i3 = 0; i3 < 8; i3++)
      this.setFunctionModule(this.size - 1 - i3, 8, getBit(bits, i3));
    for (let i3 = 8; i3 < 15; i3++)
      this.setFunctionModule(8, this.size - 15 + i3, getBit(bits, i3));
    this.setFunctionModule(8, this.size - 8, true);
  }
  // Draws two copies of the version bits (with its own error correction code),
  // based on this object's version field, iff 7 <= version <= 40.
  drawVersion() {
    if (this.version < 7)
      return;
    let rem = this.version;
    for (let i3 = 0; i3 < 12; i3++)
      rem = rem << 1 ^ (rem >>> 11) * 7973;
    const bits = this.version << 12 | rem;
    for (let i3 = 0; i3 < 18; i3++) {
      const color = getBit(bits, i3);
      const a4 = this.size - 11 + i3 % 3;
      const b = Math.floor(i3 / 3);
      this.setFunctionModule(a4, b, color);
      this.setFunctionModule(b, a4, color);
    }
  }
  // Draws a 9*9 finder pattern including the border separator,
  // with the center module at (x, y). Modules can be out of bounds.
  drawFinderPattern(x3, y3) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        const xx = x3 + dx;
        const yy = y3 + dy;
        if (xx >= 0 && xx < this.size && yy >= 0 && yy < this.size)
          this.setFunctionModule(xx, yy, dist !== 2 && dist !== 4, QrCodeDataType.Position);
      }
    }
  }
  // Draws a 5*5 alignment pattern, with the center module
  // at (x, y). All modules must be in bounds.
  drawAlignmentPattern(x3, y3) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        this.setFunctionModule(
          x3 + dx,
          y3 + dy,
          Math.max(Math.abs(dx), Math.abs(dy)) !== 1,
          QrCodeDataType.Alignment
        );
      }
    }
  }
  // Sets the color of a module and marks it as a function module.
  // Only used by the constructor. Coordinates must be in bounds.
  setFunctionModule(x3, y3, isDark, type = QrCodeDataType.Function) {
    this.modules[y3][x3] = isDark;
    this.types[y3][x3] = type;
  }
  /* -- Private helper methods for constructor: Codewords and masking -- */
  // Returns a new byte string representing the given data with the appropriate error correction
  // codewords appended to it, based on this object's version and error correction level.
  addEccAndInterleave(data) {
    const ver = this.version;
    const ecl = this.ecc;
    if (data.length !== getNumDataCodewords(ver, ecl))
      throw new RangeError("Invalid argument");
    const numBlocks = NUM_ERROR_CORRECTION_BLOCKS[ecl[0]][ver];
    const blockEccLen = ECC_CODEWORDS_PER_BLOCK[ecl[0]][ver];
    const rawCodewords = Math.floor(getNumRawDataModules(ver) / 8);
    const numShortBlocks = numBlocks - rawCodewords % numBlocks;
    const shortBlockLen = Math.floor(rawCodewords / numBlocks);
    const blocks = [];
    const rsDiv = reedSolomonComputeDivisor(blockEccLen);
    for (let i3 = 0, k2 = 0; i3 < numBlocks; i3++) {
      const dat = data.slice(k2, k2 + shortBlockLen - blockEccLen + (i3 < numShortBlocks ? 0 : 1));
      k2 += dat.length;
      const ecc = reedSolomonComputeRemainder(dat, rsDiv);
      if (i3 < numShortBlocks)
        dat.push(0);
      blocks.push(dat.concat(ecc));
    }
    const result2 = [];
    for (let i3 = 0; i3 < blocks[0].length; i3++) {
      blocks.forEach((block, j2) => {
        if (i3 !== shortBlockLen - blockEccLen || j2 >= numShortBlocks)
          result2.push(block[i3]);
      });
    }
    return result2;
  }
  // Draws the given sequence of 8-bit codewords (data and error correction) onto the entire
  // data area of this QR Code. Function modules need to be marked off before this is called.
  drawCodewords(data) {
    if (data.length !== Math.floor(getNumRawDataModules(this.version) / 8))
      throw new RangeError("Invalid argument");
    let i3 = 0;
    for (let right = this.size - 1; right >= 1; right -= 2) {
      if (right === 6)
        right = 5;
      for (let vert = 0; vert < this.size; vert++) {
        for (let j2 = 0; j2 < 2; j2++) {
          const x3 = right - j2;
          const upward = (right + 1 & 2) === 0;
          const y3 = upward ? this.size - 1 - vert : vert;
          if (!this.types[y3][x3] && i3 < data.length * 8) {
            this.modules[y3][x3] = getBit(data[i3 >>> 3], 7 - (i3 & 7));
            i3++;
          }
        }
      }
    }
  }
  // XORs the codeword modules in this QR Code with the given mask pattern.
  // The function modules must be marked and the codeword bits must be drawn
  // before masking. Due to the arithmetic of XOR, calling applyMask() with
  // the same mask value a second time will undo the mask. A final well-formed
  // QR Code needs exactly one (not zero, two, etc.) mask applied.
  applyMask(mask) {
    if (mask < 0 || mask > 7)
      throw new RangeError("Mask value out of range");
    for (let y3 = 0; y3 < this.size; y3++) {
      for (let x3 = 0; x3 < this.size; x3++) {
        let invert;
        switch (mask) {
          case 0:
            invert = (x3 + y3) % 2 === 0;
            break;
          case 1:
            invert = y3 % 2 === 0;
            break;
          case 2:
            invert = x3 % 3 === 0;
            break;
          case 3:
            invert = (x3 + y3) % 3 === 0;
            break;
          case 4:
            invert = (Math.floor(x3 / 3) + Math.floor(y3 / 2)) % 2 === 0;
            break;
          case 5:
            invert = x3 * y3 % 2 + x3 * y3 % 3 === 0;
            break;
          case 6:
            invert = (x3 * y3 % 2 + x3 * y3 % 3) % 2 === 0;
            break;
          case 7:
            invert = ((x3 + y3) % 2 + x3 * y3 % 3) % 2 === 0;
            break;
          default:
            throw new Error("Unreachable");
        }
        if (!this.types[y3][x3] && invert)
          this.modules[y3][x3] = !this.modules[y3][x3];
      }
    }
  }
  // Calculates and returns the penalty score based on state of this QR Code's current modules.
  // This is used by the automatic mask choice algorithm to find the mask pattern that yields the lowest score.
  getPenaltyScore() {
    let result2 = 0;
    for (let y3 = 0; y3 < this.size; y3++) {
      let runColor = false;
      let runX = 0;
      const runHistory = [0, 0, 0, 0, 0, 0, 0];
      for (let x3 = 0; x3 < this.size; x3++) {
        if (this.modules[y3][x3] === runColor) {
          runX++;
          if (runX === 5)
            result2 += PENALTY_N1;
          else if (runX > 5)
            result2++;
        } else {
          this.finderPenaltyAddHistory(runX, runHistory);
          if (!runColor)
            result2 += this.finderPenaltyCountPatterns(runHistory) * PENALTY_N3;
          runColor = this.modules[y3][x3];
          runX = 1;
        }
      }
      result2 += this.finderPenaltyTerminateAndCount(runColor, runX, runHistory) * PENALTY_N3;
    }
    for (let x3 = 0; x3 < this.size; x3++) {
      let runColor = false;
      let runY = 0;
      const runHistory = [0, 0, 0, 0, 0, 0, 0];
      for (let y3 = 0; y3 < this.size; y3++) {
        if (this.modules[y3][x3] === runColor) {
          runY++;
          if (runY === 5)
            result2 += PENALTY_N1;
          else if (runY > 5)
            result2++;
        } else {
          this.finderPenaltyAddHistory(runY, runHistory);
          if (!runColor)
            result2 += this.finderPenaltyCountPatterns(runHistory) * PENALTY_N3;
          runColor = this.modules[y3][x3];
          runY = 1;
        }
      }
      result2 += this.finderPenaltyTerminateAndCount(runColor, runY, runHistory) * PENALTY_N3;
    }
    for (let y3 = 0; y3 < this.size - 1; y3++) {
      for (let x3 = 0; x3 < this.size - 1; x3++) {
        const color = this.modules[y3][x3];
        if (color === this.modules[y3][x3 + 1] && color === this.modules[y3 + 1][x3] && color === this.modules[y3 + 1][x3 + 1]) {
          result2 += PENALTY_N2;
        }
      }
    }
    let dark = 0;
    for (const row of this.modules)
      dark = row.reduce((sum, color) => sum + (color ? 1 : 0), dark);
    const total = this.size * this.size;
    const k2 = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
    result2 += k2 * PENALTY_N4;
    return result2;
  }
  /* -- Private helper functions -- */
  // Returns an ascending list of positions of alignment patterns for this version number.
  // Each position is in the range [0,177), and are used on both the x and y axes.
  // This could be implemented as lookup table of 40 variable-length lists of integers.
  getAlignmentPatternPositions() {
    if (this.version === 1) {
      return [];
    } else {
      const numAlign = Math.floor(this.version / 7) + 2;
      const step = this.version === 32 ? 26 : Math.ceil((this.version * 4 + 4) / (numAlign * 2 - 2)) * 2;
      const result2 = [6];
      for (let pos = this.size - 7; result2.length < numAlign; pos -= step)
        result2.splice(1, 0, pos);
      return result2;
    }
  }
  // Can only be called immediately after a light run is added, and
  // returns either 0, 1, or 2. A helper function for getPenaltyScore().
  finderPenaltyCountPatterns(runHistory) {
    const n2 = runHistory[1];
    const core = n2 > 0 && runHistory[2] === n2 && runHistory[3] === n2 * 3 && runHistory[4] === n2 && runHistory[5] === n2;
    return (core && runHistory[0] >= n2 * 4 && runHistory[6] >= n2 ? 1 : 0) + (core && runHistory[6] >= n2 * 4 && runHistory[0] >= n2 ? 1 : 0);
  }
  // Must be called at the end of a line (row or column) of modules. A helper function for getPenaltyScore().
  finderPenaltyTerminateAndCount(currentRunColor, currentRunLength, runHistory) {
    if (currentRunColor) {
      this.finderPenaltyAddHistory(currentRunLength, runHistory);
      currentRunLength = 0;
    }
    currentRunLength += this.size;
    this.finderPenaltyAddHistory(currentRunLength, runHistory);
    return this.finderPenaltyCountPatterns(runHistory);
  }
  // Pushes the given value to the front and drops the last value. A helper function for getPenaltyScore().
  finderPenaltyAddHistory(currentRunLength, runHistory) {
    if (runHistory[0] === 0)
      currentRunLength += this.size;
    runHistory.pop();
    runHistory.unshift(currentRunLength);
  }
};
function appendBits(val, len, bb) {
  if (len < 0 || len > 31 || val >>> len !== 0)
    throw new RangeError("Value out of range");
  for (let i3 = len - 1; i3 >= 0; i3--)
    bb.push(val >>> i3 & 1);
}
function getBit(x3, i3) {
  return (x3 >>> i3 & 1) !== 0;
}
var QrSegment = class {
  // Creates a new QR Code segment with the given attributes and data.
  // The character count (numChars) must agree with the mode and the bit buffer length,
  // but the constraint isn't checked. The given bit buffer is cloned and stored.
  constructor(mode, numChars, bitData) {
    this.mode = mode;
    this.numChars = numChars;
    this.bitData = bitData;
    if (numChars < 0)
      throw new RangeError("Invalid argument");
    this.bitData = bitData.slice();
  }
  /* -- Methods -- */
  // Returns a new copy of the data bits of this segment.
  getData() {
    return this.bitData.slice();
  }
};
var MODE_NUMERIC = [1, 10, 12, 14];
var MODE_ALPHANUMERIC = [2, 9, 11, 13];
var MODE_BYTE = [4, 8, 16, 16];
function numCharCountBits(mode, ver) {
  return mode[Math.floor((ver + 7) / 17) + 1];
}
function makeBytes(data) {
  const bb = [];
  for (const b of data)
    appendBits(b, 8, bb);
  return new QrSegment(MODE_BYTE, data.length, bb);
}
function makeNumeric(digits) {
  if (!isNumeric(digits))
    throw new RangeError("String contains non-numeric characters");
  const bb = [];
  for (let i3 = 0; i3 < digits.length; ) {
    const n2 = Math.min(digits.length - i3, 3);
    appendBits(Number.parseInt(digits.substring(i3, i3 + n2), 10), n2 * 3 + 1, bb);
    i3 += n2;
  }
  return new QrSegment(MODE_NUMERIC, digits.length, bb);
}
function makeAlphanumeric(text2) {
  if (!isAlphanumeric(text2))
    throw new RangeError("String contains unencodable characters in alphanumeric mode");
  const bb = [];
  let i3;
  for (i3 = 0; i3 + 2 <= text2.length; i3 += 2) {
    let temp = ALPHANUMERIC_CHARSET.indexOf(text2.charAt(i3)) * 45;
    temp += ALPHANUMERIC_CHARSET.indexOf(text2.charAt(i3 + 1));
    appendBits(temp, 11, bb);
  }
  if (i3 < text2.length)
    appendBits(ALPHANUMERIC_CHARSET.indexOf(text2.charAt(i3)), 6, bb);
  return new QrSegment(MODE_ALPHANUMERIC, text2.length, bb);
}
function makeSegments(text2) {
  if (text2 === "")
    return [];
  else if (isNumeric(text2))
    return [makeNumeric(text2)];
  else if (isAlphanumeric(text2))
    return [makeAlphanumeric(text2)];
  else
    return [makeBytes(toUtf8ByteArray(text2))];
}
function isNumeric(text2) {
  return NUMERIC_REGEX.test(text2);
}
function isAlphanumeric(text2) {
  return ALPHANUMERIC_REGEX.test(text2);
}
function getTotalBits(segs, version) {
  let result2 = 0;
  for (const seg of segs) {
    const ccbits = numCharCountBits(seg.mode, version);
    if (seg.numChars >= 1 << ccbits)
      return Number.POSITIVE_INFINITY;
    result2 += 4 + ccbits + seg.bitData.length;
  }
  return result2;
}
function toUtf8ByteArray(str2) {
  str2 = encodeURI(str2);
  const result2 = [];
  for (let i3 = 0; i3 < str2.length; i3++) {
    if (str2.charAt(i3) !== "%") {
      result2.push(str2.charCodeAt(i3));
    } else {
      result2.push(Number.parseInt(str2.substring(i3 + 1, i3 + 3), 16));
      i3 += 2;
    }
  }
  return result2;
}
function getNumRawDataModules(ver) {
  if (ver < MIN_VERSION || ver > MAX_VERSION)
    throw new RangeError("Version number out of range");
  let result2 = (16 * ver + 128) * ver + 64;
  if (ver >= 2) {
    const numAlign = Math.floor(ver / 7) + 2;
    result2 -= (25 * numAlign - 10) * numAlign - 55;
    if (ver >= 7)
      result2 -= 36;
  }
  return result2;
}
function getNumDataCodewords(ver, ecl) {
  return Math.floor(getNumRawDataModules(ver) / 8) - ECC_CODEWORDS_PER_BLOCK[ecl[0]][ver] * NUM_ERROR_CORRECTION_BLOCKS[ecl[0]][ver];
}
function reedSolomonComputeDivisor(degree) {
  if (degree < 1 || degree > 255)
    throw new RangeError("Degree out of range");
  const result2 = [];
  for (let i3 = 0; i3 < degree - 1; i3++)
    result2.push(0);
  result2.push(1);
  let root = 1;
  for (let i3 = 0; i3 < degree; i3++) {
    for (let j2 = 0; j2 < result2.length; j2++) {
      result2[j2] = reedSolomonMultiply(result2[j2], root);
      if (j2 + 1 < result2.length)
        result2[j2] ^= result2[j2 + 1];
    }
    root = reedSolomonMultiply(root, 2);
  }
  return result2;
}
function reedSolomonComputeRemainder(data, divisor) {
  const result2 = divisor.map((_3) => 0);
  for (const b of data) {
    const factor = b ^ result2.shift();
    result2.push(0);
    divisor.forEach((coef, i3) => result2[i3] ^= reedSolomonMultiply(coef, factor));
  }
  return result2;
}
function reedSolomonMultiply(x3, y3) {
  if (x3 >>> 8 !== 0 || y3 >>> 8 !== 0)
    throw new RangeError("Byte out of range");
  let z3 = 0;
  for (let i3 = 7; i3 >= 0; i3--) {
    z3 = z3 << 1 ^ (z3 >>> 7) * 285;
    z3 ^= (y3 >>> i3 & 1) * x3;
  }
  return z3;
}
function encodeSegments(segs, ecl, minVersion = 1, maxVersion = 40, mask = -1, boostEcl = true) {
  if (!(MIN_VERSION <= minVersion && minVersion <= maxVersion && maxVersion <= MAX_VERSION) || mask < -1 || mask > 7) {
    throw new RangeError("Invalid value");
  }
  let version;
  let dataUsedBits;
  for (version = minVersion; ; version++) {
    const dataCapacityBits2 = getNumDataCodewords(version, ecl) * 8;
    const usedBits = getTotalBits(segs, version);
    if (usedBits <= dataCapacityBits2) {
      dataUsedBits = usedBits;
      break;
    }
    if (version >= maxVersion)
      throw new RangeError("Data too long");
  }
  for (const newEcl of [MEDIUM, QUARTILE, HIGH]) {
    if (boostEcl && dataUsedBits <= getNumDataCodewords(version, newEcl) * 8)
      ecl = newEcl;
  }
  const bb = [];
  for (const seg of segs) {
    appendBits(seg.mode[0], 4, bb);
    appendBits(seg.numChars, numCharCountBits(seg.mode, version), bb);
    for (const b of seg.getData())
      bb.push(b);
  }
  const dataCapacityBits = getNumDataCodewords(version, ecl) * 8;
  appendBits(0, Math.min(4, dataCapacityBits - bb.length), bb);
  appendBits(0, (8 - bb.length % 8) % 8, bb);
  for (let padByte = 236; bb.length < dataCapacityBits; padByte ^= 236 ^ 17)
    appendBits(padByte, 8, bb);
  const dataCodewords = Array.from({ length: Math.ceil(bb.length / 8) }, () => 0);
  bb.forEach((b, i3) => dataCodewords[i3 >>> 3] |= b << 7 - (i3 & 7));
  return new QrCode(version, ecl, dataCodewords, mask);
}
function encode(data, options) {
  const {
    ecc = "L",
    boostEcc = false,
    minVersion = 1,
    maxVersion = 40,
    maskPattern = -1,
    border = 1
  } = options || {};
  const segment = typeof data === "string" ? makeSegments(data) : Array.isArray(data) ? [makeBytes(data)] : void 0;
  if (!segment)
    throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof data}`);
  const qr2 = encodeSegments(
    segment,
    EccMap[ecc],
    minVersion,
    maxVersion,
    maskPattern,
    boostEcc
  );
  const result2 = addBorder({
    version: qr2.version,
    maskPattern: qr2.mask,
    size: qr2.size,
    data: qr2.modules,
    types: qr2.types
  }, border);
  if (options?.invert)
    result2.data = result2.data.map((row) => row.map((mod) => !mod));
  options?.onEncoded?.(result2);
  return result2;
}
function addBorder(input, border = 1) {
  if (!border)
    return input;
  const { size: size2 } = input;
  const newSize = size2 + border * 2;
  input.size = newSize;
  input.data.forEach((row) => {
    for (let i3 = 0; i3 < border; i3++) {
      row.unshift(false);
      row.push(false);
    }
  });
  for (let i3 = 0; i3 < border; i3++) {
    input.data.unshift(Array.from({ length: newSize }, (_3) => false));
    input.data.push(Array.from({ length: newSize }, (_3) => false));
  }
  const b = QrCodeDataType.Border;
  input.types.forEach((row) => {
    for (let i3 = 0; i3 < border; i3++) {
      row.unshift(b);
      row.push(b);
    }
  });
  for (let i3 = 0; i3 < border; i3++) {
    input.types.unshift(Array.from({ length: newSize }, (_3) => b));
    input.types.push(Array.from({ length: newSize }, (_3) => b));
  }
  return input;
}

// src/art.ts
var contours = Array.from({ length: 38 }, (_3, i3) => {
  const t3 = i3 / 37;
  const ease = Math.sin(t3 * Math.PI);
  return {
    d: "M -18 " + (254 + 58 * t3) + " C " + (160 + 135 * t3) + " " + (268 + 54 * t3) + " " + (96 + 180 * t3) + " " + (-76 + 75 * t3) + " " + (315 + 70 * t3) + " " + (106 + 175 * t3 - 65 * ease) + " S " + (516 + 135 * t3) + " " + (354 - 200 * t3) + " 757 " + (2 + 124 * t3),
    color: "rgb(" + Math.round(255 - 27 * t3) + "," + Math.round(180 - 114 * t3) + "," + Math.round(98 - 68 * t3) + ")"
  };
});
var contourSVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 350" fill="none" stroke-width="2">' + contours.map((p3) => '<path stroke="' + p3.color + '" d="' + p3.d + '"/>').join("") + "</svg>";
var ink = "#10232e";
var paper = "#fcf9f1";
var muted = "#50626b";
var fog = "#b1c8cd";
var orange = "#ff733c";
function text(c3, s3, x3, y3, width, px, color, weight = 600, align = "left", tracking = 0, mono = false) {
  c3.save();
  c3.fillStyle = color;
  c3.textAlign = align;
  c3.textBaseline = "alphabetic";
  const set = (n2) => {
    c3.font = weight + " " + n2 + "px " + (mono ? '"SFMono-Regular",Consolas,"Liberation Mono",monospace' : '"Inter","Arial","Helvetica Neue","Noto Sans CJK SC","Microsoft YaHei",sans-serif');
  };
  if ("letterSpacing" in c3) c3.letterSpacing = tracking + "px";
  set(px);
  const actual = c3.measureText(s3).width;
  if (actual > width) set(Math.max(14, Math.floor(px * width / actual)));
  c3.fillText(s3, x3, y3, width);
  c3.restore();
}
function line(c3, x1, y1, x22, y22, color, dash = false) {
  c3.save();
  c3.strokeStyle = color;
  c3.lineWidth = 2;
  if (dash) c3.setLineDash([8, 10]);
  c3.beginPath();
  c3.moveTo(x1, y1);
  c3.lineTo(x22, y22);
  c3.stroke();
  c3.restore();
}
function logo(c3) {
  c3.save();
  c3.translate(58, 43);
  c3.scale(1.45, 1.45);
  c3.fillStyle = orange;
  c3.fill(
    new Path2D(
      "M3 9a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v7a4 4 0 0 0 0 8v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-7a4 4 0 0 0 0-8Z"
    )
  );
  c3.fillStyle = ink;
  c3.fill(new Path2D("M13 13.8q0-1.5 1.3-.7L23 19q1.4 1 0 2l-8.7 5.9q-1.3.8-1.3-.7Z"));
  c3.setLineDash([2, 3]);
  c3.strokeStyle = "#753523";
  c3.lineWidth = 1.4;
  c3.beginPath();
  c3.moveTo(27, 4);
  c3.lineTo(27, 36);
  c3.stroke();
  c3.restore();
  text(c3, "RenderSlip", 127, 88, 278, 46, paper, 700, "left", -1.8);
}
function qr(c3, url) {
  const grid = encode(url, { ecc: "M", border: 4 }).data;
  const n2 = grid.length;
  const cell = Math.floor(292 / n2);
  const left = 1270 - Math.floor(n2 * cell / 2), top = 596 - Math.floor(n2 * cell / 2);
  c3.fillStyle = "#fff";
  c3.fillRect(left, top, cell * n2, cell * n2);
  c3.fillStyle = ink;
  for (let y3 = 0; y3 < n2; y3++)
    for (let x3 = 0; x3 < n2; x3++)
      if (grid[y3][x3]) c3.fillRect(left + x3 * cell, top + y3 * cell, cell, cell);
}
function label(c3, r3, x3, width, l3, large) {
  const t3 = tr(l3);
  const timed = isTimed(r3);
  const metric = timed ? clockText(r3.ms) : result(r3, l3);
  const d3 = r3.ms >= 36e5 ? "HH:MM:SS" : "MM:SS";
  const info = timed ? metricLabel(r3, l3) + (r3.ms >= 6e4 ? "   /   " + d3 : "") : r3.ms && isFailed(r3) ? t3("Stopped after ", "停止于 ") + duration(r3.ms, l3) : metricLabel(r3, l3);
  text(c3, info, x3, 191, width, 30, fog, 500);
  text(c3, metric, x3 - 4, 366, width, large ? 186 : 142, paper, 700, "left", timed ? -6 : -2);
}
function paint(canvas, rows, lang, demo = false) {
  const t3 = tr(lang), [a4, b] = rows;
  const url = linkFor(rows, lang, demo);
  const w2 = 1440, h3 = 810, fold = 430;
  canvas.width = w2;
  canvas.height = h3;
  const c3 = canvas.getContext("2d");
  c3.fillStyle = paper;
  c3.fillRect(0, 0, w2, h3);
  const bg = c3.createLinearGradient(0, 0, w2, fold);
  bg.addColorStop(0, ink);
  bg.addColorStop(1, "#0b1921");
  c3.fillStyle = bg;
  c3.fillRect(0, 0, w2, fold);
  c3.save();
  c3.beginPath();
  c3.rect(0, 0, w2, fold);
  c3.clip();
  c3.translate(b ? 508 : 627, b ? 182 : 62);
  c3.scale(b ? 1.58 : 1.24, b ? 0.89 : 1.25);
  c3.globalAlpha = b ? 0.26 : 0.98;
  for (const p3 of contours) {
    const edge = c3.createLinearGradient(-15, 0, 160, 0);
    edge.addColorStop(0, p3.color.replace("rgb(", "rgba(").replace(")", ",0)"));
    edge.addColorStop(1, p3.color);
    c3.strokeStyle = edge;
    c3.lineWidth = 2.15;
    c3.stroke(new Path2D(p3.d));
  }
  c3.restore();
  logo(c3);
  const tag = demo ? t3("SAMPLE DATA", "演示数据") : t3("SELF-REPORTED", "用户自报");
  text(
    c3,
    "COMFYUI   /   " + (b ? "A + B" : "01") + "     •     " + tag,
    1376,
    82,
    845,
    24,
    b || demo ? "#ffb28d" : fog,
    600,
    "right",
    1.6
  );
  if (b) {
    for (const [i3, r3] of rows.entries()) {
      const x3 = 64 + i3 * 685;
      text(c3, i3 ? "B" : "A", x3, 195, 50, 38, orange, 700);
      label(c3, r3, x3 + 60, 570, lang, false);
    }
    line(c3, 713, 159, 713, 369, "#3e525c");
  } else {
    label(c3, a4, 65, 700, lang, true);
  }
  line(c3, 1102, fold + 8, 1102, h3, "#bac4c1", true);
  const field = (k2, v3, y3) => {
    text(c3, k2, 65, y3, 171, 26, muted, 500);
    text(c3, v3, 262, y3, 790, 38, ink, 650, "left", -0.8);
  };
  if (b) {
    const diff = delta(rows, lang);
    text(c3, diff || t3("Run comparison", "两次执行对比"), 64, 504, 980, 45, ink, 700, "left", -1);
    for (const [i3, r3] of rows.entries()) {
      const y3 = 565 + 108 * i3;
      text(c3, i3 ? "B" : "A", 65, y3 + 16, 58, 36, "#bc4318", 700);
      text(
        c3,
        modelLabel(r3, lang) + "   /   " + gpuLabel(r3, lang),
        130,
        y3,
        920,
        32,
        ink,
        650,
        "left",
        -0.6
      );
      text(c3, setting(r3, lang) + "   ·   " + originLabel(r3, lang), 130, y3 + 42, 920, 27, muted, 500);
      if (!i3) line(c3, 65, y3 + 64, 1040, y3 + 64, "#deded7");
    }
    text(
      c3,
      t3(
        "Raw elapsed times. Settings and cache state may differ.",
        "原始用时对比。两次的设置和缓存状态可能不同。"
      ),
      65,
      774,
      970,
      23,
      muted,
      500
    );
  } else {
    field(
      t3("Model", "模型"),
      [modelLabel(a4, lang), a4.task !== "other" ? inputLabel(a4, lang) : ""].filter(Boolean).join("   /   "),
      522
    );
    field(t3("Device", "设备"), gpuLabel(a4, lang), 600);
    field(t3("Settings", "参数"), setting(a4, lang), 678);
    line(c3, 65, 715, 1040, 715, "#d8dcd6");
    const footer = [
      result(a4, lang),
      originLabel(a4, lang),
      a4.confirmed ? t3("User checked", "已核对") : a4.files > 1 ? a4.files + t3(" files", " 个文件") : "",
      a4.cached ? a4.cached + t3(" cached nodes", " 个节点命中缓存") : ""
    ].filter(Boolean);
    text(c3, footer.join("    ·    "), 65, 769, 982, 26, muted, 500);
  }
  qr(c3, url);
  text(c3, t3("Open receipt", "扫码看详情"), 1270, 765, 280, 25, ink, 600, "center");
  for (const x3 of [0, w2]) {
    c3.fillStyle = "#f6f5ef";
    c3.beginPath();
    c3.arc(x3, fold, 19, 0, Math.PI * 2);
    c3.fill();
  }
  return url;
}

// src/Ticket.tsx
function Ribbon() {
  return /* @__PURE__ */ a3("span", { "aria-hidden": "true", class: "ribbon", dangerouslySetInnerHTML: { __html: contourSVG } });
}
function detailRows(r3, l3) {
  const t3 = tr(l3);
  return [
    [t3("Status", "状态"), result(r3, l3)],
    [t3("Elapsed", "执行用时"), isTimed(r3) ? r3.ms / 1e3 + t3(" s", " 秒") : "—"],
    [t3("Model family", "模型系列"), modelLabel(r3, l3)],
    [t3("Input", "输入方式"), r3.task !== "other" ? inputLabel(r3, l3) : "—"],
    [t3("Device", "设备"), gpuLabel(r3, l3)],
    [t3("System RAM", "系统内存"), r3.ram ? r3.ram + " GB" : "—"],
    [
      t3("Output type", "输出类型"),
      r3.kind === "video" ? t3("Video", "视频") : r3.kind === "image" ? t3("Image", "图片") : "—"
    ],
    [t3("Dimensions", "画面尺寸"), size(r3)],
    [t3("Clip length", "成片时长"), r3.duration ? mediaLabel(r3, l3) : "—"],
    [t3("Frames", "帧数"), r3.frames ? String(r3.frames) : "—"],
    [t3("FPS", "帧率"), r3.fps ? String(r3.fps) : "—"],
    [t3("Steps", "采样步数"), r3.steps ? String(r3.steps) : "—"],
    [t3("Samplers", "已识别采样器"), String(r3.samplers)],
    [t3("Cache hits", "缓存节点数"), String(r3.cached)],
    [t3("Saved files", "保存文件数"), String(r3.files)],
    [t3("Media data", "参数来源"), originLabel(r3, l3)],
    [t3("Output checked", "运行者已核对"), r3.confirmed ? t3("Yes", "是") : t3("No", "否")],
    [t3("Until stopped", "停止前用时"), isFailed(r3) && r3.ms ? duration(r3.ms, l3) : "—"]
  ];
}
function DataTable({ rows, lang }) {
  const t3 = tr(lang);
  const a4 = detailRows(rows[0], lang);
  const b = rows[1] ? detailRows(rows[1], lang) : null;
  const order = a4.map((_3, i3) => i3);
  if (b) order.sort((x3, y3) => Number(a4[y3][1] !== b[y3][1]) - Number(a4[x3][1] !== b[x3][1]));
  return /* @__PURE__ */ a3("table", { class: "data-table" + (b ? " paired" : ""), children: [
    /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
      /* @__PURE__ */ a3("th", { scope: "col", children: t3("Field", "字段") }),
      /* @__PURE__ */ a3("th", { scope: "col", children: b ? "A" : t3("Value", "数值") }),
      b && /* @__PURE__ */ a3("th", { scope: "col", children: "B" })
    ] }) }),
    /* @__PURE__ */ a3("tbody", { children: order.map((i3) => {
      const [k2, v3] = a4[i3];
      const other = b?.[i3][1];
      if (v3 === "—" && (!other || other === "—")) return null;
      return /* @__PURE__ */ a3("tr", { class: b && v3 !== other ? "diff" : "", children: [
        /* @__PURE__ */ a3("th", { scope: "row", children: k2 }),
        /* @__PURE__ */ a3("td", { children: v3 }),
        b && /* @__PURE__ */ a3("td", { children: other })
      ] }, i3);
    }) })
  ] });
}
function Ticket({ row: r3, lang: l3, demo = false }) {
  const t3 = tr(l3);
  const factor = realTimeFactor(r3);
  const clock2 = isTimed(r3);
  const display = clock2 ? clockText(r3.ms) : result(r3, l3);
  const showHint = clock2 && r3.ms >= 6e4;
  const details = [
    [t3("Device", "设备"), gpuLabel(r3, l3)],
    [
      t3("Output", "输出"),
      [r3.files > 1 ? shortOutput(r3, l3) : mediaLabel(r3, l3), size(r3)].filter((v3) => v3 !== "—").join("  ·  ")
    ],
    [
      t3("Sampling", "采样"),
      [
        r3.steps ? r3.steps + t3(" steps", " 步") : "",
        r3.fps ? r3.fps + " fps" : "",
        r3.frames ? r3.frames + t3(" frames", " 帧") : ""
      ].filter(Boolean).join(" · ")
    ],
    [t3("Until stopped", "停止前用时"), isFailed(r3) && r3.ms ? duration(r3.ms, l3) : ""]
  ];
  return /* @__PURE__ */ a3("article", { class: "ticket", "data-status": r3.status, children: [
    /* @__PURE__ */ a3("div", { class: "ticket-head", children: [
      /* @__PURE__ */ a3(Ribbon, {}),
      /* @__PURE__ */ a3("div", { class: "ticket-kicker", children: [
        /* @__PURE__ */ a3("span", { children: demo ? t3("DEMO", "示例") : metricLabel(r3, l3) }),
        showHint && /* @__PURE__ */ a3("span", { children: r3.ms >= 36e5 ? "HH:MM:SS" : "MM:SS" })
      ] }),
      /* @__PURE__ */ a3(
        "strong",
        {
          class: "digits" + (clock2 ? "" : " wording") + (display.length > 6 ? " longer" : ""),
          "aria-label": clock2 ? duration(r3.ms, l3) : void 0,
          children: display
        }
      ),
      /* @__PURE__ */ a3("div", { class: "ticket-label", children: [
        modelLabel(r3, l3),
        r3.task !== "other" && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("i", {}),
          inputLabel(r3, l3)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "ticket-body", children: [
      /* @__PURE__ */ a3("dl", { children: details.map(
        ([label2, value]) => value ? /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: label2 }),
          /* @__PURE__ */ a3("dd", { children: value })
        ] }, label2) : null
      ) }),
      factor !== null && /* @__PURE__ */ a3("div", { class: "factor", children: [
        /* @__PURE__ */ a3("span", { children: t3("Per second of video", "生成每秒视频") }),
        /* @__PURE__ */ a3("strong", { children: (r3.origin === "graph" ? "≈ " : "") + scale(factor) + t3("s", " 秒") })
      ] }),
      /* @__PURE__ */ a3("div", { class: "tear", "aria-hidden": "true" }),
      /* @__PURE__ */ a3("div", { class: "evidence", children: [
        /* @__PURE__ */ a3("span", { children: [
          /* @__PURE__ */ a3(Icon, { name: r3.confirmed ? "check" : "history", size: 14 }),
          r3.confirmed ? t3("Output checked", "已核对输出") : isTimed(r3) ? originLabel(r3, l3) : t3("Event log", "事件记录")
        ] }),
        /* @__PURE__ */ a3("span", { children: r3.status === "review" ? t3("Unverified", "证据不足") : r3.cached ? t3("Cached ", "缓存 ") + r3.cached : t3("No cache hits", "无缓存命中") })
      ] })
    ] })
  ] });
}
function Comparison({ rows, lang: l3 }) {
  const t3 = tr(l3);
  const diff = delta(rows, l3);
  const max = Math.max(...rows.map((r3) => r3.ms));
  return /* @__PURE__ */ a3("div", { class: "comp", children: [
    /* @__PURE__ */ a3("div", { class: "bars", children: rows.map((r3, i3) => /* @__PURE__ */ a3("div", { children: [
      /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("b", { children: i3 ? "B" : "A" }),
        /* @__PURE__ */ a3("span", { children: modelLabel(r3, l3) }),
        /* @__PURE__ */ a3("strong", { children: timing(r3, l3) })
      ] }),
      diff && /* @__PURE__ */ a3("span", { class: "bar", children: /* @__PURE__ */ a3("span", { style: { width: r3.ms / max * 100 + "%" } }) })
    ] }, i3)) }),
    diff && /* @__PURE__ */ a3("strong", { class: "delta", children: diff }),
    /* @__PURE__ */ a3("p", { class: "hint", children: diff ? t3(
      "Raw times only. Different settings, hardware and cache can affect the result.",
      "参数、硬件和缓存都会影响用时。"
    ) : t3(
      "Different job types or unsuccessful runs. Timing comparison is off.",
      "任务类型不同或有未完成的任务，不计算用时差。"
    ) }),
    /* @__PURE__ */ a3(DataTable, { rows, lang: l3 })
  ] });
}
function Evidence({ row, lang, demo = false }) {
  const t3 = tr(lang);
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("p", { class: "hint evidence-hint", children: demo ? t3("Tap Compare to see a 12-step example.", "点「对比」查看改为 12 步的示例。") : classification(row, lang) }),
    /* @__PURE__ */ a3("details", { class: "evidence-show", children: [
      /* @__PURE__ */ a3("summary", { children: t3("Timing & details", "计时与详情") }),
      /* @__PURE__ */ a3(DataTable, { rows: [row], lang }),
      /* @__PURE__ */ a3("p", { class: "hint", children: isTimed(row) ? t3(
        "ComfyUI execution start to success, excluding queue wait. Includes loading and saving during the run.",
        "从 ComfyUI 开始执行算到成功，包含执行中的加载和保存，不含排队等待。"
      ) : t3(
        "Only runs with clear evidence of a fresh save count toward timing.",
        "仅对有新保存证据的成功任务计时。"
      ) })
    ] })
  ] });
}

// src/Import.tsx
function ImportReceipt({
  lang: l3,
  single = false,
  onRead
}) {
  const t3 = tr(l3);
  const [error, announce] = s2("");
  const input = _2(null);
  const paste = _2(null);
  const process = (raw) => {
    const rows = readShared(raw);
    if (!rows)
      announce(
        t3(
          "Use a RenderSlip receipt link or capture JSON. Examples cannot be imported.",
          "请使用有效的分享链接或插件导出的 JSON，不支持导入示例。"
        )
      );
    else if (single && rows.length !== 1)
      announce(t3("Choose one run, not a comparison.", "请选单次记录，不能导入对比组。"));
    else {
      announce("");
      if (paste.current) paste.current.value = "";
      onRead(rows);
    }
  };
  const read = async (file) => {
    if (!file) return;
    try {
      process(file.size <= 16384 ? await file.text() : "");
    } catch {
      process("");
    }
  };
  return /* @__PURE__ */ a3(
    "form",
    {
      class: "import",
      onSubmit: (e3) => {
        e3.preventDefault();
        process(paste.current?.value || "");
      },
      children: [
        /* @__PURE__ */ a3(
          "input",
          {
            type: "file",
            hidden: true,
            ref: input,
            accept: ".json,application/json",
            onChange: (e3) => {
              const f4 = e3.currentTarget.files?.[0];
              e3.currentTarget.value = "";
              void read(f4);
            }
          }
        ),
        /* @__PURE__ */ a3("button", { type: "button", onClick: () => input.current?.click(), children: [
          /* @__PURE__ */ a3(Icon, { name: "checkFile" }),
          t3("Open receipt JSON", "打开票根 JSON")
        ] }),
        /* @__PURE__ */ a3("div", { class: "paste", children: [
          /* @__PURE__ */ a3(
            "input",
            {
              type: "text",
              ref: paste,
              "aria-label": t3("Paste receipt link", "粘贴分享链接"),
              placeholder: t3("Paste receipt link", "粘贴分享链接"),
              maxLength: 16384,
              autoComplete: "off",
              spellcheck: false
            }
          ),
          /* @__PURE__ */ a3("button", { type: "submit", children: t3("Open", "打开") })
        ] }),
        /* @__PURE__ */ a3("p", { class: "hint", children: t3(
          "Read locally, without opening the URL or uploading any files.",
          "在本地解析，不访问所填网址，也不上传文件。"
        ) }),
        /* @__PURE__ */ a3("div", { class: "announce", role: "alert", children: error })
      ]
    }
  );
}

// src/media.ts
function withMedia(row, probe) {
  const width = num(probe.width, bounds.width), height = num(probe.height, bounds.height);
  const duration2 = row.kind === "video" ? num(probe.duration, bounds.duration, true) : 0;
  if (!width || !height || row.kind === "video" && !duration2) throw Error("Unsupported media");
  return { ...row, width, height, duration: duration2, frames: 0, fps: 0, origin: "file", confirmed: false };
}
async function inspect(file, row) {
  const isClip = row.kind === "video";
  const url = URL.createObjectURL(file);
  const elem = isClip ? document.createElement("video") : new Image();
  try {
    return await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error("Media timeout")), 12e3);
      const done = () => {
        clearTimeout(timer);
        try {
          resolve(
            withMedia(
              row,
              elem instanceof HTMLVideoElement ? { width: elem.videoWidth, height: elem.videoHeight, duration: elem.duration } : { width: elem.naturalWidth, height: elem.naturalHeight, duration: 0 }
            )
          );
        } catch (error) {
          reject(error);
        }
      };
      elem.onerror = () => {
        clearTimeout(timer);
        reject(Error("Unsupported media"));
      };
      if (elem instanceof HTMLVideoElement) {
        elem.muted = true;
        elem.preload = "metadata";
        elem.onloadedmetadata = done;
      } else elem.onload = done;
      elem.src = url;
    });
  } finally {
    elem.onerror = null;
    if (elem instanceof HTMLVideoElement) {
      elem.onloadedmetadata = null;
      elem.removeAttribute("src");
      elem.load();
    } else {
      elem.onload = null;
      elem.removeAttribute("src");
    }
    URL.revokeObjectURL(url);
  }
}

// src/Check.tsx
function Check({
  row,
  lang: l3,
  onSave
}) {
  const t3 = tr(l3);
  const [draft, set] = s2({ ...row });
  const [pending, busy] = s2(false);
  const [message, announce] = s2("");
  const picker = _2(null);
  const clip = row.kind === "video";
  const change = (diff) => {
    const next = { ...draft, ...diff, confirmed: false };
    if ("duration" in diff) {
      next.frames = 0;
      next.fps = 0;
    }
    if ("duration" in diff || "width" in diff || "height" in diff) next.origin = "edited";
    set(next);
    announce("");
  };
  const probe = async (file) => {
    if (!file) return;
    busy(true);
    announce(t3("Reading local metadata…", "正在读取本地信息…"));
    try {
      const next = await inspect(file, draft);
      set(next);
      announce(
        t3("Read from file. Confirm it matches this run.", "已读取文件。请确认这就是该次任务的产物。")
      );
    } catch {
      announce(
        t3(
          "Browser could not read this format. Enter the values below.",
          "浏览器无法读取这个格式，请手动填写。"
        )
      );
    } finally {
      busy(false);
    }
  };
  const numeric = (key, name) => /* @__PURE__ */ a3("label", { children: [
    name,
    /* @__PURE__ */ a3(
      "input",
      {
        type: "number",
        inputMode: key === "duration" ? "decimal" : "numeric",
        value: draft[key] || "",
        min: key === "duration" ? 1e-3 : 1,
        max: bounds[key],
        step: key === "duration" ? 1e-3 : 1,
        placeholder: "—",
        onInput: (e3) => change({ [key]: e3.currentTarget.valueAsNumber || 0 })
      }
    )
  ] });
  const submit = () => {
    try {
      onSave(clean(draft));
    } catch {
      announce(t3("Check the number ranges.", "请检查数字范围。"));
    }
  };
  return /* @__PURE__ */ a3(
    "form",
    {
      class: "check",
      onSubmit: (e3) => {
        e3.preventDefault();
        submit();
      },
      children: [
        /* @__PURE__ */ a3("p", { class: "hint", children: t3(
          "Choose the saved output to read its dimensions" + (clip ? " and duration" : "") + " locally. Or enter them by hand.",
          "选择对应成片或图片，在浏览器中读取尺寸" + (clip ? "和时长" : "") + "。也可以手动填写。"
        ) }),
        /* @__PURE__ */ a3(
          "input",
          {
            type: "file",
            hidden: true,
            ref: picker,
            accept: clip ? "video/*" : "image/png,image/jpeg,image/webp,image/avif,image/bmp",
            onChange: (e3) => {
              const f4 = e3.currentTarget.files?.[0];
              e3.currentTarget.value = "";
              void probe(f4);
            }
          }
        ),
        /* @__PURE__ */ a3("button", { type: "button", class: "full", disabled: pending, onClick: () => picker.current?.click(), children: [
          /* @__PURE__ */ a3(Icon, { name: "checkFile" }),
          clip ? t3("Read a local video", "读取本地成片") : t3("Read a local image", "读取本地图片")
        ] }),
        /* @__PURE__ */ a3("div", { class: "announce", role: "status", children: message }),
        /* @__PURE__ */ a3("fieldset", { disabled: pending, children: [
          /* @__PURE__ */ a3("legend", { children: originLabel(draft, l3) }),
          /* @__PURE__ */ a3("div", { class: "number-grid", children: [
            numeric("width", t3("Width (px)", "宽度 (px)")),
            numeric("height", t3("Height (px)", "高度 (px)")),
            clip && numeric("duration", t3("Length (s)", "时长 (秒)")),
            numeric("steps", t3("Steps", "采样步数"))
          ] }),
          /* @__PURE__ */ a3("label", { children: [
            t3("Model family", "模型系列"),
            /* @__PURE__ */ a3(
              "select",
              {
                value: draft.family,
                onChange: (e3) => change({ family: e3.currentTarget.value }),
                children: Object.entries(families).map(([id, name]) => /* @__PURE__ */ a3("option", { value: id, children: id === "other" ? t3("Other or unknown", "其他或未知") : id === "wan" ? t3("Wan (version unknown)", "Wan（版本未注明）") : name }, id))
              }
            )
          ] }),
          clip && draft.family.startsWith("wan") && /* @__PURE__ */ a3("p", { class: "hint", children: t3(
            "Check the Wan version. The main app accepts 2.2 only. Other versions can still be compared and shared here.",
            "请核对 Wan 版本。主站只接收 2.2。其他版本仍可在这里对比和分享。"
          ) }),
          clip && /* @__PURE__ */ a3("label", { children: [
            t3("Input", "输入方式"),
            /* @__PURE__ */ a3(
              "select",
              {
                value: draft.task,
                onChange: (e3) => change({ task: e3.currentTarget.value }),
                children: tasks.map((task) => /* @__PURE__ */ a3("option", { value: task, children: inputLabel({ ...draft, task }, l3) }, task))
              }
            )
          ] }),
          /* @__PURE__ */ a3("label", { class: "choice", children: [
            /* @__PURE__ */ a3(
              "input",
              {
                type: "checkbox",
                checked: draft.confirmed,
                onChange: (e3) => set({ ...draft, confirmed: e3.currentTarget.checked })
              }
            ),
            clip ? t3("I played the output and checked these values.", "我已播放成片并核对以上参数。") : t3("I inspected the image and checked these values.", "我已查看图片并核对以上参数。")
          ] }),
          /* @__PURE__ */ a3("button", { type: "submit", class: "primary full", children: [
            /* @__PURE__ */ a3(Icon, { name: "check" }),
            t3("Save to this tab", "保存核对结果")
          ] })
        ] }),
        /* @__PURE__ */ a3("p", { class: "hint", children: t3(
          "Timing, device and cache evidence stay unchanged. Reading a file clears estimated frame count and FPS.",
          "计时、设备和缓存证据保持原样。读取文件后会移除推断的帧数和帧率。"
        ) })
      ]
    }
  );
}

// src/csv.ts
function csv(rows, hide) {
  const header = [
    "run",
    "status",
    "kind",
    "sampling_run_ms",
    "processing_ms",
    "stopped_after_ms",
    "model_family",
    "task",
    "device",
    "vram_gib",
    "system_ram_gib",
    "width",
    "height",
    "clip_seconds",
    "frames",
    "fps",
    "steps",
    "samplers",
    "cached_nodes",
    "saved_files",
    "media_source",
    "user_checked"
  ];
  const lines = rows.slice().reverse().map((raw, i3) => {
    const r3 = redact(raw, hide);
    return [
      i3 + 1,
      r3.status,
      r3.kind,
      r3.status === "sampled" && isTimed(r3) ? r3.ms : "",
      r3.status === "exported" && isTimed(r3) ? r3.ms : "",
      isFailed(r3) && r3.ms ? r3.ms : "",
      families[r3.family],
      r3.task,
      hardware[r3.device],
      r3.vram || "",
      r3.ram || "",
      r3.width || "",
      r3.height || "",
      r3.duration || "",
      r3.frames || "",
      r3.fps || "",
      r3.steps || "",
      r3.samplers,
      r3.cached,
      r3.files,
      r3.origin,
      r3.confirmed ? "yes" : "no"
    ].map((v3) => '"' + String(v3).replaceAll('"', '""') + '"').join(",");
  });
  return "\uFEFF" + [header.join(","), ...lines].join("\r\n") + "\r\n";
}

// src/Share.tsx
function save(blob, name) {
  const a4 = document.createElement("a");
  const url = URL.createObjectURL(blob);
  a4.href = url;
  a4.download = name;
  document.body.append(a4);
  a4.click();
  a4.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
function external(url) {
  return {
    href: url,
    target: "_blank",
    rel: "noreferrer noopener",
    referrerPolicy: "no-referrer"
  };
}
function Card({
  rows,
  lang,
  demo,
  canvasRef
}) {
  const t3 = tr(lang);
  d2(() => {
    if (canvasRef.current) paint(canvasRef.current, rows, lang, demo);
  }, [canvasRef, rows, lang, demo]);
  return /* @__PURE__ */ a3(
    "canvas",
    {
      class: "print",
      width: "1440",
      height: "810",
      role: "img",
      "aria-label": t3(
        "Run receipt with QR code. Details are listed below.",
        "带二维码的执行票根，下方列出详细数据。"
      ),
      ref: canvasRef
    }
  );
}
function Share({
  input,
  lang: l3,
  demo = false,
  hide = false,
  onHide,
  site: site2 = false,
  children
}) {
  const t3 = tr(l3);
  const [message, setMessage] = s2("");
  const [manual, setManual] = s2("");
  const canvasRef = _2(null);
  const rows = A2(() => input.map((r3) => redact(r3, hide && !demo)), [input, demo, hide]);
  const row = rows[0];
  const link = linkFor(rows, l3, demo);
  const appURL = !demo && rows.length === 1 ? platformURL(row, l3) : null;
  const name = demo ? "renderslip-demo" : rows.length === 2 ? "renderslip-compare" : "renderslip-run";
  y2(() => {
    setMessage("");
    setManual("");
  }, [link]);
  y2(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3500);
      return () => clearTimeout(timer);
    }
  }, [message]);
  const copy = async (value) => {
    setManual("");
    try {
      await navigator.clipboard.writeText(value);
      setMessage(t3("Copied to clipboard", "已复制到剪贴板"));
    } catch {
      setMessage(t3("Select and copy the text below.", "请选中下方文字复制。"));
      setManual(value);
    }
  };
  const download = () => canvasRef.current?.toBlob((blob) => {
    if (blob) save(blob, name + ".png");
    else setMessage(t3("Could not save the image.", "图片保存失败。"));
  }, "image/png");
  const nativeShare = async () => {
    try {
      await navigator.share({ title: "RenderSlip", url: link });
    } catch (err) {
      if (!(err instanceof Error && err.name === "AbortError")) await copy(link);
    }
  };
  const hasDevice = input.some((r3) => r3.device !== "hidden");
  return /* @__PURE__ */ a3("section", { class: "share", children: [
    /* @__PURE__ */ a3("div", { class: "card-preview", children: [
      /* @__PURE__ */ a3(Card, { rows, lang: l3, demo, canvasRef }),
      site2 && /* @__PURE__ */ a3("div", { class: "mobile-detail", children: rows.map((item, i3) => /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("strong", { children: [
            rows.length === 2 ? i3 ? "B · " : "A · " : "",
            modelLabel(item, l3)
          ] }),
          /* @__PURE__ */ a3("b", { children: timing(item, l3) })
        ] }),
        /* @__PURE__ */ a3("span", { children: gpuLabel(item, l3) }),
        /* @__PURE__ */ a3("span", { children: setting(item, l3) })
      ] }, i3)) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "share-tools", children: [
      site2 && /* @__PURE__ */ a3("h2", { children: t3("Save or share", "保存与分享") }),
      !demo && onHide && hasDevice && /* @__PURE__ */ a3("label", { class: "choice", children: [
        /* @__PURE__ */ a3("input", { type: "checkbox", checked: hide, onChange: (e3) => onHide(e3.currentTarget.checked) }),
        t3("Hide device and memory", "隐藏设备和内存")
      ] }),
      !site2 && /* @__PURE__ */ a3("p", { class: "hint", children: demo ? t3("Example data. The QR code opens this demo.", "仅为演示，扫码也会打开示例。") : t3(
        "The QR code and link include all fields below. They contain no prompt, file name, seed or media.",
        "二维码和链接包含下方全部字段，无提示词、文件名、种子或媒体。"
      ) }),
      /* @__PURE__ */ a3("div", { class: "actions", children: [
        /* @__PURE__ */ a3("button", { class: "primary", onClick: () => copy(link), children: [
          /* @__PURE__ */ a3(Icon, { name: "link" }),
          t3("Copy link", "复制链接")
        ] }),
        /* @__PURE__ */ a3("button", { onClick: download, children: [
          /* @__PURE__ */ a3(Icon, { name: "download" }),
          t3("Save PNG", "保存图片")
        ] }),
        /* @__PURE__ */ a3("button", { class: "soft", onClick: () => copy(clipboardText(rows, l3, demo)), children: [
          /* @__PURE__ */ a3(Icon, { name: "copy" }),
          t3("Copy text", "复制文案")
        ] }),
        !demo && /* @__PURE__ */ a3(
          "button",
          {
            class: "soft",
            onClick: () => save(new Blob([receiptJSON(rows)], { type: "application/json" }), name + ".json"),
            children: [
              /* @__PURE__ */ a3(Icon, { name: "code" }),
              "JSON"
            ]
          }
        ),
        typeof navigator.share === "function" && /* @__PURE__ */ a3("button", { class: "soft", onClick: nativeShare, children: [
          /* @__PURE__ */ a3(Icon, { name: "export" }),
          t3("Share…", "系统分享")
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "announce", role: "status", children: message }),
      manual && /* @__PURE__ */ a3(
        "textarea",
        {
          class: "manual",
          "aria-label": t3("Copy manually", "手动复制"),
          readOnly: true,
          value: manual,
          onFocus: (e3) => e3.currentTarget.select()
        }
      ),
      appURL && /* @__PURE__ */ a3("a", { class: "link-button", ...external(appURL), children: [
        t3("Open in RenderSlip", "在 RenderSlip 中打开"),
        /* @__PURE__ */ a3(Icon, { name: "external", size: 15 })
      ] }),
      appURL && /* @__PURE__ */ a3(
        "button",
        {
          class: "soft offline",
          onClick: () => save(
            new Blob([JSON.stringify(toPlatform(row), null, 2)], { type: "application/json" }),
            "renderslip-v1.json"
          ),
          children: [
            /* @__PURE__ */ a3(Icon, { name: "download", size: 15 }),
            t3("Offline app JSON", "离线版专用 JSON")
          ]
        }
      ),
      !appURL && !demo && !site2 && rows.length === 1 && isSample(row) && row.kind === "video" && /* @__PURE__ */ a3("p", { class: "hint", children: row.family === "wan" || row.family === "wan21" ? t3(
        "RenderSlip only accepts Wan 2.2. Check the version before opening a run there.",
        "主站目前仅收录 Wan 2.2，请先核对模型版本。当前票根可独立分享。"
      ) : row.confirmed ? t3(
        "The main app needs a supported device, model, video size and duration. This receipt still works on its own.",
        "主站需要支持的设备和模型、完整的画面尺寸和时长。此票根可独立分享。"
      ) : t3(
        "Check the output first to transfer a supported run to RenderSlip.",
        "核对输出后，符合条件的记录可带入 RenderSlip 主站。"
      ) }),
      children,
      !site2 && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("details", { open: true, children: [
          /* @__PURE__ */ a3("summary", { children: t3("Included fields", "分享内容") }),
          /* @__PURE__ */ a3(DataTable, { rows, lang: l3 })
        ] }),
        /* @__PURE__ */ a3("p", { class: "hint", children: t3(
          "Anyone with the link can read these values. No automatic posting.",
          "拿到链接的人均可读取这些数值。不会自动投稿。"
        ) })
      ] })
    ] })
  ] });
}

// src/Panel.tsx
function Archive({ session: s3 }) {
  const t3 = tr(s3.lang);
  const [snapshot] = s2(() => s3.rows.map((r3) => r3.slip));
  const [only, setOnly] = s2(false);
  const [hide, setHide] = s2(s3.hide);
  const rows = only ? snapshot.filter((r3) => isSample(r3) && r3.confirmed) : snapshot;
  const counts = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const key = result(row, s3.lang);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return /* @__PURE__ */ a3("div", { class: "archive", children: [
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "This snapshot includes the receipts in this tab when you opened export. New arrivals stay out.",
      "仅导出打开本页时的记录。之后完成的任务不会混入本次导出。"
    ) }),
    /* @__PURE__ */ a3("label", { class: "choice", children: [
      /* @__PURE__ */ a3("input", { type: "checkbox", checked: only, onChange: (e3) => setOnly(e3.currentTarget.checked) }),
      t3("Only checked sampling runs", "仅导出已核对的采样记录")
    ] }),
    /* @__PURE__ */ a3("label", { class: "choice", children: [
      /* @__PURE__ */ a3("input", { type: "checkbox", checked: hide, onChange: (e3) => setHide(e3.currentTarget.checked) }),
      t3("Hide device and memory", "隐藏设备和内存")
    ] }),
    /* @__PURE__ */ a3("ul", { children: Array.from(counts).map(([key, count]) => /* @__PURE__ */ a3("li", { children: [
      /* @__PURE__ */ a3("span", { children: key }),
      /* @__PURE__ */ a3("strong", { children: count })
    ] }, key)) }),
    !rows.length && /* @__PURE__ */ a3("p", { class: "hint", children: t3("No checked runs yet. Check an output first.", "尚无符合条件的记录，请先核对输出。") }),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "primary full",
        disabled: !rows.length,
        onClick: () => save(
          new Blob([csv(rows, hide)], { type: "text/csv;charset=utf-8" }),
          "renderslip-runs.csv"
        ),
        children: [
          /* @__PURE__ */ a3(Icon, { name: "download" }),
          t3("Save CSV", "保存 CSV"),
          " · ",
          rows.length
        ]
      }
    ),
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "Oldest first. Sampling runs, processing and time to failure have separate columns in milliseconds. Cache hits and uncertain runs have no elapsed value.",
      "最早的记录在前。采样、处理和停止前用时分列，以毫秒计。复用缓存或证据不足的记录不填用时。"
    ) })
  ] });
}
function Settings({ session: s3 }) {
  const t3 = tr(s3.lang);
  const [confirm, setConfirm] = s2(false);
  return /* @__PURE__ */ a3("section", { class: "settings", children: [
    /* @__PURE__ */ a3("div", { class: "setting-block", children: [
      /* @__PURE__ */ a3("h3", { children: t3("Automatic capture", "自动采集") }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Listens for jobs started by this tab. Pausing drops unfinished events.",
        "只采集本标签页收到的执行任务。暂停会丢弃未完成的采集。"
      ) }),
      /* @__PURE__ */ a3("button", { class: "full", onClick: () => s3.pause(), children: [
        /* @__PURE__ */ a3(Icon, { name: s3.paused ? "play" : "pause" }),
        s3.paused ? t3("Resume capture", "恢复采集") : t3("Pause capture", "暂停采集")
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "setting-block", children: [
      /* @__PURE__ */ a3("h3", { children: t3("Privacy", "隐私") }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Reads the completed job and device stats from your ComfyUI server. Prompts, filenames, workflow, seed and media stay out of receipts.",
        "仅向当前 ComfyUI 服务器读取已结束任务和设备信息。提示词、文件名、工作流、种子和媒体不写入票根。"
      ) }),
      /* @__PURE__ */ a3("label", { class: "choice", children: [
        /* @__PURE__ */ a3(
          "input",
          {
            type: "checkbox",
            checked: s3.hide,
            onChange: (e3) => s3.setHidden(e3.currentTarget.checked)
          }
        ),
        t3("Hide hardware when sharing", "分享时隐藏硬件信息")
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "setting-block", children: [
      /* @__PURE__ */ a3("h3", { children: [
        t3("This tab", "本标签页"),
        " · ",
        s3.rows.length,
        " / ",
        keep
      ] }),
      /* @__PURE__ */ a3("p", { class: "hint", children: s3.memoryOnly ? t3(
        "Storage is unavailable. Refreshing will clear these results.",
        "存储不可用，刷新将丢失当前记录。"
      ) : t3(
        "Keeps the last 30 receipts in tab session storage. Clearing leaves ComfyUI history and files intact.",
        "标签页会话中最多保留 30 条。清空只影响插件记录，ComfyUI 历史和文件会保留。"
      ) }),
      !!s3.rows.length && (confirm ? /* @__PURE__ */ a3("div", { class: "actions", children: [
        /* @__PURE__ */ a3("button", { onClick: () => setConfirm(false), children: t3("Cancel", "取消") }),
        /* @__PURE__ */ a3(
          "button",
          {
            class: "danger",
            onClick: () => {
              s3.clear();
              setConfirm(false);
            },
            children: t3("Clear all", "确认清空")
          }
        )
      ] }) : /* @__PURE__ */ a3("button", { class: "full", onClick: () => setConfirm(true), children: [
        /* @__PURE__ */ a3(Icon, { name: "trash" }),
        t3("Clear receipts", "清空票根")
      ] }))
    ] }),
    /* @__PURE__ */ a3("a", { class: "quiet-link", ...external(project), children: [
      t3("Guide & source", "说明与源码"),
      /* @__PURE__ */ a3(Icon, { name: "external", size: 14 })
    ] })
  ] });
}
function RunList({
  rows,
  lang: l3,
  current,
  select
}) {
  const t3 = tr(l3);
  return /* @__PURE__ */ a3("ul", { class: "runlist", children: rows.map(({ key, slip: r3 }) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { "aria-current": key === current ? "true" : void 0, onClick: () => select(key), children: [
    /* @__PURE__ */ a3("span", { class: "r-status " + r3.status, "aria-hidden": "true" }),
    /* @__PURE__ */ a3("span", { children: [
      /* @__PURE__ */ a3("span", { class: "r-line", children: [
        /* @__PURE__ */ a3("b", { children: modelLabel(r3, l3) }),
        /* @__PURE__ */ a3("strong", { children: timeText(r3, l3) })
      ] }),
      /* @__PURE__ */ a3("span", { class: "r-detail", children: [
        setting(r3, l3),
        r3.status === "exported" ? " · " + t3("Export", "导出") : ""
      ] })
    ] }),
    /* @__PURE__ */ a3(Icon, { name: "next", size: 14 })
  ] }) }, key)) });
}
function Empty({ session: s3, example }) {
  const t3 = tr(s3.lang);
  return /* @__PURE__ */ a3("div", { class: "empty", children: [
    /* @__PURE__ */ a3("article", { class: "ticket", children: [
      /* @__PURE__ */ a3("div", { class: "ticket-head", children: [
        /* @__PURE__ */ a3(Ribbon, {}),
        /* @__PURE__ */ a3("div", { class: "ticket-kicker", children: t3("COMFYUI   /   RUN 01", "COMFYUI   /   首次记录") }),
        /* @__PURE__ */ a3("strong", { children: s3.paused ? t3("Capture paused", "采集已暂停") : s3.count ? t3("Run in progress", "正在执行") : t3("Ready to record", "等待第一次运行") })
      ] }),
      /* @__PURE__ */ a3("div", { class: "ticket-body", children: [
        /* @__PURE__ */ a3("p", { children: t3(
          "Run a workflow with a Save Video or Save Image node. The receipt appears here when it finishes.",
          "运行带「保存视频」或「保存图像」的工作流。完成后，票根会出现在这里。"
        ) }),
        /* @__PURE__ */ a3("div", { class: "tear", "aria-hidden": "true" }),
        /* @__PURE__ */ a3("div", { class: "evidence", children: [
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3(Icon, { name: "shield", size: 16 }),
            t3("No uploads", "不自动上传")
          ] }),
          /* @__PURE__ */ a3("span", { children: t3("No new nodes", "无需接新节点") })
        ] })
      ] })
    ] }),
    s3.paused && /* @__PURE__ */ a3("button", { class: "full primary", onClick: () => s3.pause(), children: [
      /* @__PURE__ */ a3(Icon, { name: "play" }),
      t3("Resume capture", "恢复采集")
    ] }),
    /* @__PURE__ */ a3("button", { class: "full", onClick: example, children: [
      /* @__PURE__ */ a3(Icon, { name: "compare" }),
      t3("Explore a sample run", "体验示例与对比")
    ] }),
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "Keep this tab open. RenderSlip starts with the next run and does not scan past history.",
      "请保持此标签页打开。插件从下一次运行开始记录，不会扫描既有历史。"
    ) })
  ] });
}
function Panel({ session: s3 }) {
  const [, tick] = s2(0);
  y2(() => s3.subscribe(() => tick((n2) => n2 + 1)), [s3]);
  const root = _2(null);
  const title = _2(null);
  const [screen, go] = s2("runs");
  const [selected, select] = s2(null);
  const [other, against] = s2(null);
  const [outside, setOutside] = s2(null);
  const [demo, showDemo] = s2(false);
  const [remove, confirm] = s2(false);
  const [reverse, swap] = s2(false);
  const [dark, theme] = s2(true);
  const l3 = s3.lang, t3 = tr(l3);
  const cur = s3.rows.find((e3) => e3.key === selected) ?? s3.rows[0];
  const peer = s3.rows.find((e3) => e3.key === other);
  const r3 = demo ? demoA : cur?.slip;
  const pair = demo && other !== null ? [demoA, demoB] : !demo && outside && cur ? [outside, cur.slip] : !demo && cur && peer && cur.key !== peer.key ? [peer.slip, cur.slip] : [];
  const compareRows = reverse ? [...pair].reverse() : pair;
  const options = s3.rows.filter((e3) => e3.key !== cur?.key && canShare(e3.slip));
  const headings = {
    archive: t3("Export runs", "导出记录"),
    runs: t3("Receipts", "执行票根"),
    settings: t3("Settings", "设置"),
    check: t3("Check output", "核对输出"),
    choose: t3("Choose run A", "选择基准 A"),
    compare: t3("Compare runs", "对比两次执行"),
    share: t3("Share preview", "分享预览")
  };
  const home = screen === "runs";
  const reset = (demoMode = false) => {
    against(null);
    setOutside(null);
    swap(false);
    confirm(false);
    showDemo(demoMode);
    go("runs");
  };
  const back = () => {
    if (screen === "share" && pair.length === 2) go("compare");
    else {
      reset(demo);
      if (!demo && selected !== null && (s3.rows[0]?.key === selected || !s3.rows.some((x3) => x3.key === selected)))
        select(null);
    }
  };
  const open = (dest) => {
    if (cur && !demo && dest !== "settings" && dest !== "archive") select(cur.key);
    confirm(false);
    if (dest === "choose" && demo) {
      against(0);
      go("compare");
    } else go(dest);
  };
  const first = _2(true);
  d2(() => {
    if (!home && screen !== "settings" && screen !== "archive" && !demo && (!cur || selected !== cur.key || other !== null && !peer)) {
      reset(false);
      select(null);
    }
  }, [screen, cur?.key, selected, other, peer?.key, demo]);
  d2(() => {
    const host = root.current?.getRootNode()?.host;
    if (host) {
      host.scrollTop = 0;
      if (host.getBoundingClientRect().top < 0)
        host.scrollIntoView({ block: "start", behavior: "instant" });
    }
    if (!first.current) title.current?.focus({ preventScroll: true });
    first.current = false;
  }, [screen, selected, demo]);
  y2(() => {
    const host = root.current?.getRootNode()?.host;
    if (!host) return;
    function update() {
      let el = host.parentElement;
      while (el) {
        const bg = getComputedStyle(el).backgroundColor;
        const rgb = bg.match(/[\d.]+/g)?.map(Number);
        if (rgb?.length && rgb.length >= 3 && (rgb.length === 3 || rgb[3] > 0.65)) {
          theme(rgb[0] * 0.21 + rgb[1] * 0.72 + rgb[2] * 0.07 < 142);
          return;
        }
        el = el.parentElement;
      }
      theme(matchMedia("(prefers-color-scheme: dark)").matches);
    }
    update();
    const observer = new MutationObserver(update);
    for (const el of [document.documentElement, document.body])
      observer.observe(el, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    return () => observer.disconnect();
  }, []);
  const save2 = (next) => {
    if (cur) {
      s3.update(cur.key, next);
      back();
    }
  };
  const shareRows = pair.length ? compareRows : r3 ? [r3] : [];
  return /* @__PURE__ */ a3(
    "section",
    {
      ref: root,
      class: "rs " + (dark ? "dark" : "light"),
      lang: l3 === "zh" ? "zh-CN" : "en",
      "aria-label": "RenderSlip",
      onKeyDown: (e3) => {
        if (e3.key === "Escape" && (!home || demo)) {
          e3.stopPropagation();
          if (home) reset();
          else back();
        } else if (e3.target?.matches("input,select,textarea,button,summary"))
          e3.stopPropagation();
      },
      children: [
        /* @__PURE__ */ a3("header", { class: "panel-header", children: [
          !home && /* @__PURE__ */ a3("button", { class: "square", "aria-label": t3("Back", "返回"), onClick: back, children: /* @__PURE__ */ a3(Icon, { name: "back", size: 20 }) }),
          /* @__PURE__ */ a3("h2", { tabIndex: -1, ref: title, children: home ? /* @__PURE__ */ a3(Brand, {}) : headings[screen] }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "square lang",
              title: l3 === "en" ? "切换到中文" : "Switch to English",
              "aria-label": l3 === "en" ? "切换到中文" : "Switch to English",
              onClick: () => s3.toggleLanguage(),
              children: l3 === "en" ? "中" : "EN"
            }
          ),
          home && /* @__PURE__ */ a3(
            "button",
            {
              class: "square",
              "aria-label": headings.settings,
              title: headings.settings,
              onClick: () => open("settings"),
              children: /* @__PURE__ */ a3(Icon, { name: "settings", size: 19 })
            }
          )
        ] }),
        demo && /* @__PURE__ */ a3("div", { class: "notice", children: [
          /* @__PURE__ */ a3("b", { children: t3("Sample data", "演示数据") }),
          /* @__PURE__ */ a3(
            "button",
            {
              onClick: () => {
                select(null);
                reset();
              },
              children: [
                t3("Exit sample", "退出示例"),
                /* @__PURE__ */ a3(Icon, { name: "close", size: 14 })
              ]
            }
          )
        ] }),
        home && !demo && /* @__PURE__ */ a3("div", { class: "capture-bar", children: [
          /* @__PURE__ */ a3("span", { role: "status", children: [
            /* @__PURE__ */ a3("i", { class: s3.paused ? "off" : s3.count ? "busy" : "" }),
            s3.paused ? t3("Paused", "采集已暂停") : s3.count ? t3("Capturing", "采集中") + " · " + s3.count : t3("Auto capture on", "自动采集已开启")
          ] }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "mini",
              "aria-label": s3.paused ? t3("Resume capture", "恢复采集") : t3("Pause capture", "暂停采集"),
              onClick: () => s3.pause(),
              children: [
                /* @__PURE__ */ a3(Icon, { name: s3.paused ? "play" : "pause", size: 14 }),
                s3.paused ? t3("Resume", "恢复") : t3("Pause", "暂停")
              ]
            }
          )
        ] }),
        home && !r3 && /* @__PURE__ */ a3(Empty, { session: s3, example: () => reset(true) }),
        home && r3 && /* @__PURE__ */ a3($, { children: [
          !demo && selected !== null && cur?.key !== s3.rows[0]?.key && /* @__PURE__ */ a3("button", { class: "recent", onClick: () => select(null), children: [
            /* @__PURE__ */ a3(Icon, { name: "history" }),
            t3("Back to latest", "回到最新一条")
          ] }),
          /* @__PURE__ */ a3(Ticket, { row: r3, lang: l3, demo }),
          canShare(r3) && /* @__PURE__ */ a3("div", { class: "actions home-actions", children: [
            /* @__PURE__ */ a3("button", { class: "primary", onClick: () => open("share"), children: [
              /* @__PURE__ */ a3(Icon, { name: "export" }),
              t3("Share", "分享")
            ] }),
            /* @__PURE__ */ a3("button", { onClick: () => open("choose"), children: [
              /* @__PURE__ */ a3(Icon, { name: "compare" }),
              t3("Compare", "对比")
            ] }),
            !demo && isSample(r3) && r3.files === 1 && /* @__PURE__ */ a3("button", { class: "soft check-run", onClick: () => open("check"), children: [
              /* @__PURE__ */ a3(Icon, { name: r3.confirmed ? "check" : "checkFile" }),
              r3.confirmed ? t3("Edit checks", "修改核对结果") : t3("Check output", "核对输出")
            ] })
          ] }),
          /* @__PURE__ */ a3(Evidence, { row: r3, lang: l3, demo }),
          !demo && /* @__PURE__ */ a3("div", { class: "history", children: [
            /* @__PURE__ */ a3("h3", { children: [
              /* @__PURE__ */ a3("span", { children: [
                t3("Recent runs", "最近运行"),
                " ",
                /* @__PURE__ */ a3("small", { children: [
                  s3.rows.length,
                  " / ",
                  keep
                ] })
              ] }),
              /* @__PURE__ */ a3(
                "button",
                {
                  class: "mini",
                  "aria-label": t3("Export runs to CSV", "导出记录为 CSV"),
                  onClick: () => open("archive"),
                  children: [
                    /* @__PURE__ */ a3(Icon, { name: "download", size: 14 }),
                    "CSV"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ a3(
              RunList,
              {
                rows: s3.rows,
                lang: l3,
                current: cur?.key,
                select: (key) => {
                  select(key === s3.rows[0]?.key ? null : key);
                  confirm(false);
                }
              }
            ),
            /* @__PURE__ */ a3("div", { class: "history-tools", children: !remove ? /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("button", { class: "mini", onClick: () => reset(true), children: t3("Try sample", "查看示例") }),
              /* @__PURE__ */ a3("button", { class: "mini", onClick: () => confirm(true), children: [
                /* @__PURE__ */ a3(Icon, { name: "trash", size: 14 }),
                t3("Remove selected", "移除选中记录")
              ] })
            ] }) : /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("button", { class: "mini", onClick: () => confirm(false), children: t3("Cancel", "取消") }),
              /* @__PURE__ */ a3(
                "button",
                {
                  class: "mini danger",
                  onClick: () => {
                    if (cur) s3.remove(cur.key);
                    confirm(false);
                    select(null);
                  },
                  children: t3("Confirm removal", "确认移除")
                }
              )
            ] }) })
          ] })
        ] }),
        screen === "archive" && /* @__PURE__ */ a3(Archive, { session: s3 }),
        screen === "settings" && /* @__PURE__ */ a3(Settings, { session: s3 }),
        screen === "check" && r3 && /* @__PURE__ */ a3(Check, { row: r3, lang: l3, onSave: save2 }),
        screen === "choose" && r3 && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("p", { class: "hint", children: t3(
            "Run B is the one you selected. Use a shared or local receipt for A.",
            "当前选中的是 B。你可以用收到的票根或本地记录作为 A。"
          ) }),
          /* @__PURE__ */ a3(
            ImportReceipt,
            {
              lang: l3,
              single: true,
              onRead: (rows) => {
                setOutside(rows[0]);
                go("compare");
              }
            }
          ),
          !!options.length && /* @__PURE__ */ a3("h3", { children: t3("Or pick a local run", "或选择本地记录") }),
          /* @__PURE__ */ a3(
            RunList,
            {
              rows: options,
              lang: l3,
              select: (key) => {
                against(key);
                go("compare");
              }
            }
          )
        ] }),
        screen === "compare" && compareRows.length === 2 && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "actions", children: [
            /* @__PURE__ */ a3("button", { class: "primary", onClick: () => go("share"), children: [
              /* @__PURE__ */ a3(Icon, { name: "export" }),
              t3("Share pair", "分享对比")
            ] }),
            !demo && /* @__PURE__ */ a3("button", { onClick: () => swap(!reverse), children: [
              /* @__PURE__ */ a3(Icon, { name: "swap" }),
              t3("Swap", "交换")
            ] })
          ] }),
          outside && /* @__PURE__ */ a3("p", { class: "hint", children: [
            t3("Imported run", "外部记录"),
            " ",
            reverse ? "B" : "A",
            " · ",
            t3("Self-reported", "用户自报")
          ] }),
          /* @__PURE__ */ a3(Comparison, { rows: compareRows, lang: l3 })
        ] }),
        screen === "share" && shareRows.length > 0 && /* @__PURE__ */ a3(Share, { input: shareRows, lang: l3, demo, hide: s3.hide, onHide: (v3) => s3.setHidden(v3) }),
        home && /* @__PURE__ */ a3("div", { class: "foot", children: [
          /* @__PURE__ */ a3(Icon, { name: "lock", size: 14 }),
          s3.memoryOnly ? t3("Memory only", "仅在内存中") : t3("Stored in this tab", "仅保留在当前标签页")
        ] })
      ]
    }
  );
}

// src/common.css
var common_default = ".rs {\n  --ink: #122835;\n  --sheet: #fcfaf3;\n  --signal: #ff743d;\n  --hot: #af3710;\n  --night: #0d202b;\n  --sans: Inter, 'Segoe UI', 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif;\n  --mono: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;\n  --text: #19303b;\n  --muted: #52646c;\n  --line: #ced6d6;\n  --base: #eff1ee;\n  --surface: #fff;\n  --tint: #e5eae6;\n  --accent: #a33510;\n  --edge: #bac7c8;\n  --focus: #b33c0e;\n  --act: #ff783e;\n  --danger: #ab261c;\n  --ok: #097250;\n  --dim: #4d616b;\n  color-scheme: light;\n  font: 400 14px/1.5 var(--sans);\n  color: var(--text);\n  font-variant-numeric: tabular-nums;\n  text-align: start;\n  letter-spacing: 0;\n  box-sizing: border-box;\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n  overflow-wrap: anywhere;\n}\n.rs.dark {\n  color-scheme: dark;\n  --base: #1d2024;\n  --surface: #2b3035;\n  --text: #f2f3f1;\n  --muted: #b9c1c4;\n  --line: #393e43;\n  --edge: #4b5359;\n  --tint: #33393e;\n  --accent: #ff9b69;\n  --focus: #ff995c;\n  --act: #ff854c;\n  --danger: #ffa598;\n  --ok: #6fdaab;\n  --dim: #b2babe;\n}\n.rs *,\n.rs *:before,\n.rs *:after {\n  box-sizing: border-box;\n}\n.rs :where(h1, h2, h3, p, figure, dl, dt, dd, fieldset, legend, ul) {\n  margin: 0;\n  padding: 0;\n}\n.rs :where(button, textarea, select, input) {\n  font: inherit;\n  color: inherit;\n  letter-spacing: inherit;\n  margin: 0;\n}\n.rs :where(svg) {\n  display: block;\n  flex: none;\n}\n.rs :where(button, a, summary, label.choice) {\n  -webkit-tap-highlight-color: transparent;\n  touch-action: manipulation;\n}\n.rs :where(button, a, summary, select, input[type='checkbox'], .choice) {\n  cursor: pointer;\n}\n.rs :where(button, a, summary, textarea, select, input):focus-visible {\n  outline: 3px solid var(--focus);\n  outline-offset: 3px;\n}\n.rs a {\n  color: inherit;\n  text-decoration-thickness: 1px;\n  text-underline-offset: 3px;\n}\n.rs :where(button, .link-button) {\n  background: var(--surface);\n  color: var(--text);\n  border: 1px solid var(--edge);\n  padding: 8px 12px;\n  border-radius: 9px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  font-size: 13px;\n  line-height: 1.3;\n  font-weight: 600;\n  text-decoration: none;\n  min-height: 38px;\n  transition:\n    background 0.14s,\n    border-color 0.14s,\n    transform 0.14s;\n  min-width: 0;\n}\n.rs button:hover,\n.rs .link-button:hover {\n  background: var(--tint);\n  border-color: var(--muted);\n}\n.rs button:active,\n.rs .link-button:active {\n  transform: translateY(1px);\n}\n.rs button:disabled {\n  opacity: 0.65;\n  cursor: wait;\n}\n.rs button.primary,\n.rs .link-button.primary {\n  color: #23170f;\n  border-color: var(--act);\n  background: var(--act);\n  font-weight: 700;\n}\n.rs button.primary:hover,\n.rs .link-button.primary:hover {\n  background: #ff9c66;\n  border-color: #ff9c66;\n}\n.rs button.soft {\n  border-color: transparent;\n  background: transparent;\n  color: var(--muted);\n}\n.rs button.soft:hover {\n  background: var(--tint);\n  color: var(--text);\n}\n.rs button.danger {\n  color: var(--danger);\n}\n.rs .actions {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 7px;\n}\n.rs .actions > :only-child,\n.rs .actions > :last-child:nth-child(odd) {\n  grid-column: 1/-1;\n}\n.rs .actions > button {\n  padding-inline: 6px;\n}\n.rs .mark,\n.rs .mark svg {\n  display: block;\n  width: 1.42em;\n  height: 1.42em;\n  flex: none;\n}\n.rs .brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35em;\n  font-size: 18px;\n  letter-spacing: -0.045em;\n  font-weight: 725;\n  line-height: 1;\n}\n.rs .hint {\n  font-size: 13px;\n  line-height: 1.6;\n  color: var(--muted);\n  margin: 10px 0;\n}\n.rs .choice {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  line-height: 1.5;\n  min-height: 30px;\n  padding: 5px 0;\n  font-size: 13px;\n  font-weight: 500;\n}\n.rs .choice input {\n  flex: none;\n  accent-color: var(--accent);\n  width: 17px;\n  height: 17px;\n  margin-top: 1px;\n}\n.rs .print {\n  display: block;\n  width: 100%;\n  height: auto;\n  aspect-ratio: 16/9;\n  border-radius: 10px;\n  box-shadow: 0 3px 10px #162e3814;\n}\n.rs .share-tools {\n  margin-top: 13px;\n}\n.rs .share-tools .actions {\n  margin-top: 10px;\n}\n.rs .share-tools .link-button {\n  width: 100%;\n  margin-top: 10px;\n}\n.rs .announce {\n  color: var(--accent);\n  font-size: 13px;\n  font-weight: 550;\n  line-height: 1.45;\n}\n.rs .announce:not(:empty) {\n  margin: 9px 0;\n}\n.rs .manual {\n  display: block;\n  width: 100%;\n  min-height: 100px;\n  border: 1px solid var(--edge);\n  background: var(--surface);\n  border-radius: 8px;\n  font: 12px/1.45 var(--mono);\n  padding: 9px;\n}\n.rs details {\n  border-top: 1px solid var(--line);\n  margin: 14px 0;\n}\n.rs summary {\n  font-size: 13px;\n  font-weight: 600;\n  list-style: none;\n  display: flex;\n  gap: 6px;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 0;\n}\n.rs summary::-webkit-details-marker {\n  display: none;\n}\n.rs summary:after {\n  content: '';\n  height: 7px;\n  width: 7px;\n  border-right: 1.6px solid;\n  border-bottom: 1.6px solid;\n  transform: rotate(45deg);\n  margin: -4px 6px 0 0;\n}\n.rs details[open] > summary:after {\n  transform: rotate(225deg);\n  margin: 4px 6px 0 0;\n}\n.rs .data-table {\n  border-collapse: collapse;\n  table-layout: fixed;\n  width: 100%;\n  font-size: 12px;\n  line-height: 1.42;\n  text-align: start;\n}\n.rs .data-table th,\n.rs .data-table td {\n  padding: 8px 4px;\n  text-align: left;\n  border-bottom: 1px solid var(--line);\n  vertical-align: top;\n}\n.rs .data-table td {\n  font-weight: 550;\n}\n.rs .data-table th {\n  font-weight: 450;\n  color: var(--muted);\n}\n.rs .data-table th:first-child {\n  width: 42%;\n}\n.rs .data-table.paired th:first-child {\n  width: 30%;\n}\n.rs .data-table thead th {\n  color: var(--text);\n  font-weight: 650;\n}\n.rs .data-table .diff td {\n  color: var(--accent);\n  font-weight: 660;\n}\n.rs .data-table .diff {\n  background: color-mix(in srgb, var(--act) 6%, transparent);\n}\n.rs .bars {\n  display: grid;\n  gap: 16px;\n  margin: 20px 0 13px;\n}\n.rs .bars > div > div {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.rs .bars b {\n  color: var(--accent);\n}\n.rs .bars strong {\n  margin-left: auto;\n  text-align: right;\n}\n.rs .bar {\n  display: block;\n  height: 6px;\n  background: var(--line);\n  border-radius: 3px;\n  overflow: hidden;\n  margin-top: 8px;\n}\n.rs .bar span {\n  display: block;\n  height: 100%;\n  background: var(--muted);\n  border-radius: inherit;\n}\n.rs .bars > div + div .bar span {\n  background: var(--signal);\n}\n.rs .delta {\n  font-size: 17px;\n  font-weight: 650;\n  letter-spacing: -0.015em;\n}\n.rs .ribbon {\n  position: absolute;\n  pointer-events: none;\n  display: block;\n  overflow: hidden;\n}\n.rs .ribbon svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n@media (prefers-reduced-motion: reduce) {\n  .rs *,\n  .rs *:before,\n  .rs *:after {\n    transition: none !important;\n    animation: none !important;\n  }\n}\n@media (forced-colors: active) {\n  .rs button {\n    border: 1px solid ButtonText;\n  }\n  .rs .bar span,\n  .rs .r-status {\n    background: CanvasText;\n  }\n}\n.rs .import {\n  margin: 14px 0;\n}\n.rs .import > button {\n  width: 100%;\n}\n.rs .paste {\n  display: flex;\n  gap: 8px;\n  margin: 10px 0;\n}\n.rs .paste input {\n  background: var(--surface);\n  min-width: 0;\n  width: 100%;\n  border: 1px solid var(--edge);\n  border-radius: 9px;\n  font-size: 13px;\n  padding: 7px 10px;\n}\n.rs .paste input::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n.rs .paste button {\n  flex: none;\n}\n.rs .share-tools .offline {\n  display: flex;\n  margin: 4px auto 0;\n}\n";

// src/panel.css
var panel_default = ":host {\n  display: block;\n  container-type: inline-size;\n  scrollbar-width: thin;\n}\n:host > div {\n  min-height: 100%;\n}\n.rs {\n  margin: 0 auto;\n  min-height: 100%;\n  max-width: 580px;\n  background: var(--base);\n  padding: 10px clamp(12px, 4.7cqw, 22px) 24px;\n}\n.rs .panel-header {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  margin: 0 -5px 8px -2px;\n  min-height: 38px;\n}\n.rs .panel-header h2 {\n  font-size: 16px;\n  letter-spacing: -0.02em;\n  font-weight: 650;\n  display: flex;\n  align-items: center;\n  margin-right: auto;\n  outline: 0;\n}\n.rs .square,\n.rs .mini,\n.rs .notice button,\n.rs .recent {\n  color: var(--muted);\n  border: 0;\n  background: transparent;\n  border-radius: 7px;\n  min-height: 32px;\n  padding: 5px 7px;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 550;\n}\n.rs .square {\n  width: 34px;\n  height: 34px;\n  padding: 0;\n}\n.rs .lang {\n  font-weight: 700;\n  font-size: 13px;\n}\n.rs .mini:hover,\n.rs .square:hover,\n.rs .notice button:hover,\n.rs .recent:hover {\n  background: var(--tint);\n  color: var(--text);\n}\n.rs .capture-bar,\n.rs .notice,\n.rs .history-tools {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--muted);\n}\n.rs .capture-bar {\n  margin: 2px -5px 9px 2px;\n}\n.rs .capture-bar span {\n  display: inline-flex;\n  gap: 8px;\n  align-items: center;\n}\n.rs .capture-bar i {\n  width: 7px;\n  height: 7px;\n  background: var(--ok);\n  border-radius: 50%;\n}\n.rs .capture-bar i.busy {\n  background: var(--act);\n  box-shadow: 0 0 0 3px #ff824328;\n}\n.rs .capture-bar i.off {\n  background: var(--dim);\n}\n.rs .notice {\n  margin: 4px 0 12px;\n  padding-left: 10px;\n  color: var(--accent);\n  border-left: 2px solid var(--signal);\n  background: var(--tint);\n  border-radius: 0 7px 7px 0;\n}\n.rs .recent {\n  margin: 0 0 6px;\n  color: var(--accent);\n}\n.rs .ticket {\n  --pad: clamp(14px, 5.6cqw, 24px);\n  position: relative;\n  color: var(--ink);\n  background: var(--sheet);\n  border-radius: 14px;\n  box-shadow:\n    0 2px 4px #1128300c,\n    0 10px 28px -10px #06192624;\n  isolation: isolate;\n}\n.rs .ticket-head {\n  color: #fcfaf4;\n  position: relative;\n  overflow: hidden;\n  background: linear-gradient(108deg, #132d3b, #0b1e28);\n  border-radius: 13px 13px 0 0;\n  padding: var(--pad);\n  isolation: isolate;\n}\n.rs .ticket-head:after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  border: 1px solid #ffffff0d;\n  z-index: -1;\n}\n.rs .ticket-head .ribbon {\n  width: 79%;\n  height: auto;\n  bottom: -3%;\n  right: -23%;\n  opacity: 0.93;\n  z-index: -2;\n  mask-image: linear-gradient(to right, transparent 0%, #0003 14%, #000 42%);\n}\n.rs .ticket-head:before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  background:\n    linear-gradient(90deg, #122b39 1%, #122b39c9 40%, #0c1d2700 83%),\n    linear-gradient(0deg, #0f222ff0 2%, #0e233100 36%);\n}\n.rs .ticket-kicker {\n  display: flex;\n  gap: 10px;\n  align-items: baseline;\n  font-weight: 550;\n  font-size: 12px;\n  line-height: 1.4;\n  color: #c1d2da;\n}\n.rs .ticket-kicker > span + span {\n  font: 500 10px/1 var(--mono);\n  letter-spacing: 0.065em;\n  opacity: 0.9;\n}\n.rs .digits {\n  display: block;\n  width: max-content;\n  max-width: 100%;\n  margin: 9px 0 18px -2px;\n  letter-spacing: -0.061em;\n  font:\n    700 clamp(38px, 17.7cqw, 76px)/1 'Inter',\n    'Segoe UI',\n    Arial,\n    sans-serif;\n  letter-spacing: -0.06em;\n  text-shadow: 0 2px 14px #0c1e298c;\n}\n.rs .digits.longer {\n  font-size: clamp(30px, 12.5cqw, 58px);\n}\n.rs .digits.wording {\n  font: 660 clamp(22px, 8.6cqw, 34px)/1.25 var(--sans);\n  letter-spacing: -0.02em;\n  margin: 14px 0 17px;\n}\n.rs .ticket-label {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px 9px;\n  font-size: 14px;\n  line-height: 1.4;\n  font-weight: 600;\n  color: #f5f6f3;\n}\n.rs .ticket-label i {\n  height: 11px;\n  border-right: 1px solid #79929c;\n}\n.rs .ticket-body {\n  padding: calc(var(--pad) - 1px) var(--pad) 13px;\n}\n.rs .ticket-body dl {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.rs .ticket-body dl div,\n.rs .factor {\n  display: flex;\n  gap: 12px;\n  align-items: baseline;\n  justify-content: space-between;\n  font-size: 13px;\n  line-height: 1.45;\n}\n.rs .ticket-body dt {\n  flex: none;\n  color: #536268;\n  font-size: 12px;\n}\n.rs .ticket-body dd {\n  text-align: right;\n  font-weight: 610;\n}\n.rs .factor {\n  margin: 14px 0 0;\n  padding: 9px 0 0;\n  border-top: 1px solid #deded6;\n  font-size: 12px;\n  color: #4e606a;\n}\n.rs .factor strong {\n  font-size: 16px;\n  color: #a7370e;\n}\n.rs .tear {\n  height: 1px;\n  margin: 15px calc(0px - var(--pad)) 13px;\n  background: repeating-linear-gradient(90deg, #bbc5c4 0 5px, transparent 5px 10px);\n  position: relative;\n}\n.rs .tear:before,\n.rs .tear:after {\n  content: '';\n  display: block;\n  position: absolute;\n  top: -7px;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--base);\n}\n.rs .tear:before {\n  left: -8px;\n}\n.rs .tear:after {\n  right: -8px;\n}\n.rs .evidence {\n  display: flex;\n  gap: 5px;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  color: #455861;\n  font-size: 11.5px;\n  font-weight: 500;\n  line-height: 1.4;\n}\n.rs .evidence span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n.rs .home-actions {\n  margin: 14px 0 8px;\n}\n.rs .home-actions .check-run {\n  min-height: 32px;\n}\n.rs .evidence-hint {\n  margin: 6px 0 12px;\n  font-size: 12px;\n}\n.rs .evidence-show {\n  border-block: 1px solid var(--line);\n  margin: 12px 0 0;\n}\n.rs .full {\n  width: 100%;\n}\n.rs .foot,\n.rs .quiet-link {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  color: var(--muted);\n  margin: 22px auto 0;\n}\n.rs .history h3,\n.rs .settings h3 {\n  font-size: 14px;\n  font-weight: 640;\n}\n.rs .history h3 {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin: 14px 0 6px;\n}\n.rs .history h3 small {\n  margin-left: 4px;\n  font: 11px var(--mono);\n  color: var(--muted);\n}\n.rs .runlist {\n  list-style: none;\n  margin: 0 -5px;\n}\n.rs .runlist button {\n  display: grid;\n  grid-template-columns: 6px minmax(0, 1fr) 14px;\n  gap: 8px;\n  text-align: left;\n  width: 100%;\n  padding: 10px 8px;\n  border: none;\n  background: transparent;\n  font-weight: 400;\n}\n.rs .runlist button[aria-current],\n.rs .runlist button:hover {\n  background: var(--tint);\n}\n.rs .r-line {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 5px;\n  font-size: 13px;\n}\n.rs .r-line b {\n  font-weight: 620;\n}\n.rs .r-line strong {\n  font-weight: 600;\n  text-align: right;\n}\n.rs .r-status {\n  display: block;\n  width: 6px;\n  height: 6px;\n  align-self: start;\n  margin-top: 6px;\n  border-radius: 50%;\n  background: var(--muted);\n}\n.rs .r-status.sampled {\n  background: var(--ok);\n}\n.rs .r-status.failed,\n.rs .r-status.oom {\n  background: var(--danger);\n}\n.rs .r-status.exported {\n  background: var(--accent);\n}\n.rs .r-detail {\n  display: block;\n  color: var(--muted);\n  font-size: 11.5px;\n  line-height: 1.45;\n  margin-top: 4px;\n}\n.rs .runlist svg {\n  color: var(--muted);\n}\n.rs .history-tools {\n  margin: 10px -5px 0;\n}\n.rs .setting-block {\n  border-bottom: 1px solid var(--line);\n  padding: 15px 0;\n}\n.rs .setting-block:hover h3 {\n  color: var(--text);\n}\n.rs .empty .ticket-head {\n  min-height: 160px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding-bottom: 24px;\n}\n.rs .empty .ticket-head .ribbon {\n  width: 103%;\n  right: -15%;\n  top: 5px;\n  bottom: auto;\n  transform: rotate(-11deg);\n  mask-image: linear-gradient(90deg, transparent 0%, #000 35%);\n}\n.rs .empty .ticket-head:before {\n  background:\n    linear-gradient(0deg, #102836 0%, #10263400 62%), linear-gradient(90deg, #122b3975, transparent);\n}\n.rs .empty .ticket-kicker {\n  font: 550 11px/1.5 var(--mono);\n  letter-spacing: 0.07em;\n}\n.rs .empty .ticket-head strong {\n  font-size: clamp(21px, 7.8cqw, 34px);\n  line-height: 1.22;\n  letter-spacing: -0.026em;\n  max-width: 95%;\n}\n.rs .empty p {\n  line-height: 1.7;\n  font-size: 13px;\n}\n.rs .empty button {\n  margin-top: 16px;\n}\n.rs .check fieldset {\n  border: none;\n  display: grid;\n  gap: 13px;\n  min-width: 0;\n}\n.rs .check legend {\n  color: var(--accent);\n  margin: 12px 0 8px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.rs .check label:not(.choice) {\n  display: grid;\n  gap: 5px;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--muted);\n}\n.rs .number-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 11px 12px;\n}\n.rs .check input[type='number'],\n.rs .check select {\n  font-size: 14px;\n  min-width: 0;\n  max-width: 100%;\n  width: 100%;\n  min-height: 38px;\n  border: 1px solid var(--edge);\n  background: var(--surface);\n  color: var(--text);\n  border-radius: 7px;\n  padding: 7px 9px;\n}\n@container (max-width:285px) {\n  .rs {\n    padding-inline: 10px;\n  }\n  .rs .actions > button {\n    gap: 4px;\n    padding-inline: 3px;\n    font-size: 12px;\n  }\n  .rs .ticket-body dl div {\n    font-size: 12px;\n    gap: 6px;\n  }\n  .rs .evidence,\n  .rs .r-detail {\n    font-size: 11px;\n  }\n  .rs .data-table {\n    font-size: 11px;\n  }\n  .rs .brand {\n    font-size: 16px;\n  }\n  .rs .ticket-head .ribbon {\n    width: 86%;\n    bottom: 10%;\n  }\n  .rs .setting-block p,\n  .rs .hint {\n    font-size: 12px;\n  }\n}\n@container (min-width:415px) {\n  .rs .ticket-head .ribbon {\n    width: 77%;\n    right: -21%;\n    bottom: -6%;\n  }\n  .rs .ticket-body dd,\n  .rs .ticket-body dt {\n    font-size: 14px;\n  }\n  .rs .evidence,\n  .rs .r-detail,\n  .rs .data-table {\n    font-size: 13px;\n  }\n  .rs .actions button {\n    min-height: 42px;\n    font-size: 14px;\n  }\n}\n.rs .archive ul {\n  list-style: none;\n  margin: 10px 0 17px;\n}\n.rs .archive li {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: 1px solid var(--line);\n  padding: 10px 2px;\n  font-size: 13px;\n}\n.rs .archive button:disabled {\n  cursor: not-allowed;\n}\n";

// src/extension.tsx
function locale() {
  try {
    const pref = app.ui?.settings?.getSettingValue("Comfy.Locale");
    if (typeof pref === "string" && /^(zh|en)/i.test(pref)) return pref;
  } catch {
  }
  return navigator.language || "en";
}
function safeStorage() {
  try {
    return window.sessionStorage;
  } catch {
    return void 0;
  }
}
var session;
app.registerExtension({
  name: "RenderSlip.Receipts",
  setup() {
    if (session) return;
    const journal = new Session(api, locale(), safeStorage());
    session = journal;
    let mount, host;
    const destroy = () => {
      if (!mount) return;
      J(null, mount);
      host?.remove();
      host = void 0;
      mount = void 0;
    };
    try {
      app.extensionManager.registerSidebarTab({
        id: "renderslip",
        title: "RenderSlip",
        tooltip: "RenderSlip",
        icon: "pi pi-ticket",
        type: "custom",
        render(container) {
          destroy();
          const root = document.createElement("div");
          host = root;
          root.dataset.renderslip = "1";
          root.style.cssText = "height:100%;min-height:0;width:100%;overflow:auto;overscroll-behavior:contain";
          const shadow = root.attachShadow({ mode: "open" });
          const style = document.createElement("style");
          style.textContent = common_default + "\n" + panel_default;
          mount = document.createElement("div");
          shadow.append(style, mount);
          container.append(root);
          J(/* @__PURE__ */ a3(Panel, { session: journal }), mount);
        },
        destroy
      });
    } catch (error) {
      session = void 0;
      journal.dispose();
      console.warn(
        "[RenderSlip] Sidebar unavailable. Update the ComfyUI frontend.",
        error instanceof Error ? error.name : ""
      );
    }
  }
});
