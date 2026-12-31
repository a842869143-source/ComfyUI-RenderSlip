/*! RenderSlip for ComfyUI v1.2.1 | MIT | Built from src/ | Preact and uqr licenses in NOTICE */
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
  var s3, p3, v3, w2, d3, k2, b, m3, M, C3, j3, H2, I2, q, A3, O3, P3, T2, N2 = r3.type;
  if (r3.constructor !== h) return null;
  128 & i3.__u && (c3 = 32 & i3.__u, s3 = i3.__c.__z) && (r3.__u |= c3, p3 = o4 = [], 8 == s3.nodeType ? l3 = V(s3, o4) : o4.push(s3), l3 = o4[0] || l3), (s3 = n.__b) && s3(r3);
  n: if ("function" == typeof N2) {
    v3 = e3.length;
    try {
      if (m3 = r3.props, M = (s3 = N2.prototype) && s3.render, C3 = (s3 = N2.contextType) && f4[s3.__c], j3 = s3 ? C3 ? C3.props.value : s3.__ : f4, (w2 = i3.__c) ? (r3.__c = w2, 2 & w2.__g && (w2.__g |= 1)) : (M ? r3.__c = w2 = new N2(m3, j3) : (r3.__c = w2 = new x(m3, j3), w2.constructor = N2, w2.render = G), C3 && C3.sub(w2), w2.state || (w2.state = {}), w2.__n = f4, w2.__g |= 8, w2.__h = [], w2.__k = []), M && (w2.__s || (w2.__s = w2.state), N2.getDerivedStateFromProps && (w2.__s == w2.state && (w2.__s = _({}, w2.__s)), _(w2.__s, N2.getDerivedStateFromProps(m3, w2.__s)))), d3 = w2.props, k2 = w2.state, w2.__v = r3, i3.__c) {
        if (m3 !== d3 && M && !N2.getDerivedStateFromProps && w2.componentWillReceiveProps && w2.componentWillReceiveProps(m3, j3), r3.__v == i3.__v && !(8 & w2.__g) || !(4 & w2.__g) && w2.shouldComponentUpdate && false === w2.shouldComponentUpdate(m3, w2.__s, j3)) {
          r3.__v != i3.__v && (w2.props = m3, w2.state = w2.__s, w2.__g &= -9), r3.__e = i3.__e, r3.__k = i3.__k, r3.__k.some(function(n2) {
            n2 && (n2.__ = r3);
          }), y.push.apply(w2.__h, w2.__k), w2.__k = [], w2.__h.length && e3.push(w2), l3 = S(i3);
          break n;
        }
        w2.componentWillUpdate && w2.componentWillUpdate(m3, w2.__s, j3), M && w2.componentDidUpdate && w2.__h.push(function() {
          w2.componentDidUpdate(d3, k2, b);
        });
      } else M && !N2.getDerivedStateFromProps && w2.componentWillMount && w2.componentWillMount(), M && w2.componentDidMount && w2.__h.push(w2.componentDidMount);
      w2.context = j3, w2.props = m3, w2.__P = t3, w2.__g &= -5, H2 = n.__r, I2 = M ? 1 : 25;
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
  if (typeof value !== "string" || value.length > 220 || !/^[a-z0-9~.-]+$/.test(value)) return null;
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
  const seconds3 = Math.floor(ms / 1e3), h3 = Math.floor(seconds3 / 3600);
  const pad = (n2) => String(n2).padStart(2, "0");
  return (h3 ? h3 + ":" : "") + (h3 ? pad(Math.floor(seconds3 / 60) % 60) : pad(Math.floor(seconds3 / 60))) + ":" + pad(seconds3 % 60);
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
  if (!a4 || !b || !isTimed(a4) || !isTimed(b) || a4.kind !== b.kind || a4.status !== b.status || a4.files !== b.files)
    return "";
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

// src/journal.ts
var limit = 30;
var journalLimit = 12e3;
var emptyQuery = { text: "", filter: "all", sort: "recent" };
function matches(row, filter) {
  switch (filter) {
    case "all":
      return true;
    case "checked":
      return row.confirmed && isSample(row);
    case "stopped":
      return isFailed(row);
    case "video":
    case "image":
      return row.kind === filter;
    default:
      return row.status === filter;
  }
}
function terms(r3, l3) {
  return [
    modelLabel(r3, l3),
    gpuLabel(r3, l3),
    inputLabel(r3, l3),
    setting(r3, l3),
    result(r3, l3),
    mediaLabel(r3, l3)
  ];
}
function normalize(value) {
  return value.normalize("NFKC").toLowerCase().replace(/(\d)\s*[x×*]\s*(?=\d)/g, "$1x").replace(/\s+/g, " ").trim();
}
function filterRows(rows, query) {
  const tokens = normalize(query.text).split(" ").filter(Boolean);
  const matched = rows.filter(({ slip: r3 }) => {
    if (!matches(r3, query.filter)) return false;
    if (!tokens.length) return true;
    const fields = [
      r3.status,
      r3.family,
      r3.task,
      r3.device,
      r3.kind,
      ...terms(r3, "en"),
      ...terms(r3, "zh")
    ];
    const text2 = fields.map((field) => {
      const word = normalize(field);
      return word + " " + word.replaceAll(" ", "");
    }).join(" ");
    return tokens.every((key) => text2.includes(key));
  });
  if (query.sort === "oldest") return matched.reverse();
  if (query.sort === "fastest") {
    const value = (e3) => isSample(e3.slip) ? e3.slip.ms : Infinity;
    return matched.sort((a4, b) => value(a4) - value(b));
  }
  return matched;
}
function alignedWindow(rows, query) {
  return filterRows(rows, { ...query, sort: "recent" });
}
var schema = "renderslip-session/v1";
function writeJournal(rows, hide) {
  if (!rows.length || rows.length > limit) throw Error("Invalid session size");
  return JSON.stringify({ schema, runs: rows.map((r3) => pack(redact(r3, hide))) }, null, 2);
}
function readJournal(text2) {
  if (!text2 || text2.length > journalLimit) return null;
  try {
    const doc = JSON.parse(text2);
    if (doc?.schema !== schema || Object.keys(doc).length !== 2 || !Array.isArray(doc.runs) || doc.runs.length === 0 || doc.runs.length > limit)
      return null;
    const runs = [];
    for (const wire of doc.runs) {
      const row = unpack(wire);
      if (!row) return null;
      runs.push(row);
    }
    return runs;
  } catch {
    return null;
  }
}
function entries(rows) {
  return rows.map((slip, i3) => ({ slip, key: rows.length - i3 }));
}
function firstAndLast(rows, indices) {
  if (indices.length < 2) return null;
  const a4 = rows[indices[indices.length - 1]], b = rows[indices[0]];
  if (!a4 || !b || a4.key === b.key || !isSample(a4.slip) || !isSample(b.slip)) return null;
  return [a4, b];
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
  const name = str(d3.name).replace(/^(?:cuda|hip|xpu):\d+\s+/i, "").replace(/\s+:\s+.*$/, "").replace(/^(?:NVIDIA\s+)?(?:GeForce\s+)?/i, "").replace(/\s+GPU$/i, "").replace(/\s+/g, " ").trim();
  const norm = (v3) => v3.toLowerCase().replace(/[™®]|\(r\)|\(tm\)|[\s-]/gi, "");
  const label2 = norm(name).replace(/^amdradeon(?=rx)/, "").replace(/^(?:amd)?radeon8060s(?:graphics)?$/, "radeon8060s");
  const hits = Object.keys(hardware).filter(
    (id) => !["hidden", "unknown", "apple", "cpu", "cuda", "intel", "amd"].includes(id) && norm(hardware[id]) === label2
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
function sourceId(input) {
  return Array.isArray(input) && input.length === 2 && Number.isInteger(input[1]) && input[1] >= 0 && (typeof input[0] === "string" || Number.isSafeInteger(input[0])) ? String(input[0]) : null;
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
    for (const input of Object.values(inputs)) {
      const parent = sourceId(input);
      if (parent) queue.push(parent);
    }
  }
  return result2;
}
function mediaType(nodes) {
  if (nodes.some((n2) => /Video|VHS_|AnimateDiff|SaveAnimated|LTXV|HunyuanVideo|CogVideo/i.test(n2.type)))
    return "video";
  return nodes.some((n2) => /SaveImage|LatentImage|ImageScale|EmptyImage/i.test(n2.type)) ? "image" : "other";
}
var dimension = /^(?:Empty.*(?:LatentImage|LatentVideo|VideoLatent|Video|Latent|Image)|.*(?:ImageToVideo|TextToVideo|FirstLastFrameToVideo|LatentVideo)|WanVideoEmptyEmbeds|LTXVImgToVideo|ImageScale|VHS_LoadVideo|H3.*Video)/i;
var sampler = /^(?:KSampler(?:Advanced|SelectSteps|With.*)?|SamplerCustom(?:Advanced)?|WanVideoSampler(?:FromSettings|v2)?|.*KSampler(?:Advanced)?|.*VideoSampler|.*H3Sampler|FluxSampler|.*UltimateSDUpscale)$/i;
var scheduler = /^(?:(?:Basic|Karras|Exponential|Polyexponential|Laplace|SDTurbo|BetaSampling|VP|LTXV)Scheduler|WanVideoScheduler(?:v2)?)$/i;
var isVideoMaker = /CreateVideo|VHS_VideoCombine|VideoCombine|SaveAnimated|SaveWebm|SaveVideo|VideoToAnimated/i;
var frameChanging = /interpolat|rife|vfi|frame.?blend|frame.?duplic|Video.?Trim|TrimVideo|PingPong|Video.?Slice|ConcatenateVideo|ImageFromBatch|ImageBatch|FrameRate|RepeatImageBatch|SelectEvery|VHS_(?:Merge|Split|Duplicate|Select)(?:Latents|Images|Masks)/i;
var resize = /Upscale|Crop|PadImage|ImageResize|Rescale|LatentResize|ResizeImage|ResizeVideo|ExtendVideo|Rotate|ScaleBy|Composite|Outpaint/i;
function configuredSteps(nodes, sampler2) {
  const linked = (input) => {
    const id = sourceId(input);
    return id ? nodes.find((n2) => n2.id === id) : void 0;
  };
  const config = linked(sampler2.inputs.sampler_inputs);
  const source = sampler2.type === "WanVideoSamplerFromSettings" && config?.type === "WanVideoSamplerSettings" ? config : sampler2;
  const schedule = linked(source.inputs.sigmas) ?? linked(source.inputs.scheduler);
  return pickOne([
    num(source.inputs.steps, bounds.steps),
    schedule && scheduler.test(schedule.type) ? num(schedule.inputs.steps, bounds.steps) : 0
  ]);
}
function configuredFrames(sizes, producers) {
  const lengths = [];
  for (const { type, inputs } of sizes) {
    for (const key of ["length", "num_frames", "frames"]) {
      if (!Object.hasOwn(inputs, key)) continue;
      const frames = num(inputs[key], bounds.frames);
      if (!frames || inputs.batch_size != null && inputs.batch_size !== 1) return 0;
      lengths.push(type === "WanVideoImageToVideoEncode" ? frames - (frames - 1) % 4 : frames);
    }
  }
  if (lengths.length) return pickOne(lengths);
  const sources = new Set(producers.map((n2) => sourceId(n2.inputs.images)));
  return pickOne(
    sizes.filter((n2) => n2.type === "EmptyImage" && sources.has(n2.id)).map((n2) => num(n2.inputs.batch_size, bounds.frames))
  );
}
function params(nodes, kind, multiple) {
  const samplers = nodes.filter((n2) => sampler.test(n2.type));
  const sizes = nodes.filter((n2) => dimension.test(n2.type));
  const producers = nodes.filter((n2) => isVideoMaker.test(n2.type));
  const field = (nodes2, keys, max, frac = false) => pickOne(nodes2.flatMap((n2) => keys.map((k2) => num(n2.inputs[k2], max, frac))));
  const dims = !multiple && !nodes.some((n2) => resize.test(n2.type));
  const width = dims ? field(sizes, ["width"], bounds.width) : 0;
  const height = dims ? field(sizes, ["height"], bounds.height) : 0;
  const steps = samplers.length === 1 ? configuredSteps(nodes, samplers[0]) : 0;
  const isClip = kind === "video" && !multiple;
  const fps = isClip ? field(producers, ["fps", "frame_rate"], bounds.fps, true) : 0;
  const changed = nodes.some(
    (n2) => frameChanging.test(n2.type) || n2.inputs.extra_latents != null || n2.inputs.add_cond_latents != null || n2.inputs.meta_batch != null || n2.inputs.audio != null && (n2.inputs.trim_to_audio === true || n2.inputs.trim_to_audio === "True" || Array.isArray(n2.inputs.trim_to_audio)) || n2.inputs.pingpong === true || Array.isArray(n2.inputs.pingpong) || Array.isArray(n2.inputs.loop_count) || !!num(n2.inputs.loop_count, 1e3)
  );
  const frames = isClip && !changed ? configuredFrames(sizes, producers) : 0;
  const duration2 = fps && frames ? num(frames / fps, bounds.duration, true) : 0;
  const task = kind !== "video" ? "other" : nodes.some((n2) => n2.inputs.start_image != null && n2.inputs.end_image != null) ? "flf" : nodes.some(
    (n2) => /ImageToVideo|ImgToVideo|WanI2V|FirstLastFrameToVideo/i.test(n2.type) && ["start_image", "end_image", "image", "init_image", "start_frame"].some(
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
    (m3) => Array.isArray(m3) && isObject(m3[1]) && m3[1].prompt_id === signal.id && (m3[0] === "execution_start" || m3[0] === "execution_cached" || terminal.includes(m3[0]))
  );
  const timeline = messages.filter((m3) => m3[0] !== "execution_cached");
  if (timeline.length !== 2 || timeline[0][0] !== "execution_start" || timeline[1][0] !== signal.event || !terminal.includes(signal.event))
    return null;
  const start = timeline[0][1], end = timeline[1];
  if (signal.start && start.timestamp && signal.start !== start.timestamp) return null;
  if (signal.end && end[1].timestamp && signal.end !== end[1].timestamp) return null;
  const ms = clock(start.timestamp, end[1].timestamp);
  const cache = messages.length === 3 && messages[1][0] === "execution_cached" ? messages[1][1] : null;
  const evidence = Array.isArray(cache?.nodes) && (cache.timestamp == null || Number.isSafeInteger(cache.timestamp) && cache.timestamp >= start.timestamp && cache.timestamp <= end[1].timestamp) && cache.nodes.length <= bounds.cached && cache.nodes.every(
    (id) => typeof id === "string" && id.length > 0 || Number.isSafeInteger(id)
  );
  const cached = evidence ? new Set(cache.nodes.map(String)) : new Set(signal.cached);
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
  if (complete && evidence && (!!samplers.length && samplers.every((n2) => cached.has(n2.id)) || roots.length > 0 && roots.every((id) => cached.has(id)))) {
    return clean({ ...details, status: "cached", ms: 0 });
  }
  const fresh = complete && ms > 0 && evidence && signal.cached.every((id) => cached.has(id)) && !cachedOutput && !cachedSample && roots.length === 1 && selected.length === outputs.length && !!details.files && nodes.some((n2) => n2.id === roots[0]);
  const status = !fresh ? "review" : samplers.length ? "sampled" : "exported";
  return clean({ ...details, status });
}

// src/profile.ts
var maxChanges = 1024;
function running(nodes, prompt) {
  if (!isObject(nodes)) return null;
  let found = null, n2 = 0;
  for (const id in nodes) {
    if (!Object.hasOwn(nodes, id)) continue;
    if (++n2 > 4096) return null;
    const state = nodes[id];
    if (!isObject(state)) return null;
    if (state.state === "finished" || state.state === "pending") continue;
    if (state.state !== "running" || !id || id.length > 256 || state.prompt_id != null && state.prompt_id !== prompt || state.node_id != null && state.node_id !== id && !(Number.isSafeInteger(state.node_id) && String(state.node_id) === id))
      return null;
    if (found !== null) return false;
    found = id;
  }
  return found;
}
function stageFor(active, graph, cached) {
  if (active === false) return "overlap";
  if (active === null || cached.has(active)) return "gap";
  if (!isObject(graph) || !Object.hasOwn(graph, active)) return "other";
  const node = graph[active];
  const name = isObject(node) ? node.class_type : null;
  if (typeof name !== "string" || name.length > 128) return "other";
  if (/^(?:KSampler(?:Advanced)?|SamplerCustom(?:Advanced)?|WanVideoSampler(?:FromSettings|v2)?|FluxSampler|H3Sampler)$/i.test(
    name
  ))
    return "sample";
  if (/^(?:CheckpointLoader(?:Simple)?|UNETLoader|CLIPLoader|DualCLIPLoader|TripleCLIPLoader|VAELoader|LoraLoader(?:ModelOnly)?|ControlNetLoader|WanVideoModelLoader|DiffusionModelLoader|LoadImage|LoadVideo|VHS_LoadVideo)$/i.test(
    name
  ))
    return "load";
  if (/^(?:CLIPTextEncode(?:SDXL)?|WanImageToVideo|WanVideoImageToVideoEncode|VAEEncode(?:Tiled|ForInpaint)?|EmptyLatentImage|EmptyImage|LTXVImgToVideo)$/i.test(
    name
  ))
    return "prepare";
  if (/^(?:VAEDecode(?:Tiled)?|WanVideoDecode|LTXVVAEDecode|ImageScale(?:By)?|ImageUpscaleWithModel)$/i.test(
    name
  ))
    return "decode";
  if (/^(?:SaveImage|SaveVideo|SaveAnimatedWEBP|SaveAnimatedPNG|SaveWEBM|CreateVideo|VHS_VideoCombine|VideoCombine|PreviewImage)$/i.test(
    name
  ))
    return "output";
  return "other";
}
var ProgressTrace = class {
  changes = [];
  full = false;
  observe(nodes, prompt, elapsed2) {
    if (this.full) return;
    const node = running(nodes, prompt);
    const last = this.changes.at(-1);
    if (node === (last?.node ?? null)) return;
    if (!Number.isSafeInteger(elapsed2) || elapsed2 < (last?.at ?? 0) || elapsed2 > bounds.ms) return;
    if (last?.at === elapsed2) {
      last.node = node;
      return;
    }
    if (this.changes.length >= maxChanges) {
      this.full = true;
      this.changes = [];
      return;
    }
    this.changes.push({ at: elapsed2, node });
  }
  finish(elapsed2, serverMs, graph, cached) {
    if (this.full) return { intervals: [], unavailable: "limit" };
    if (!this.changes.length) return { intervals: [], unavailable: "missing" };
    if (!Number.isSafeInteger(elapsed2) || elapsed2 < (this.changes.at(-1)?.at ?? 0) || elapsed2 > bounds.ms || Math.abs(serverMs - elapsed2) > Math.max(250, serverMs * 0.15))
      return { intervals: [], unavailable: "lag" };
    const intervals = [];
    let from = 0, stage = "gap";
    const close = (to) => {
      const ms = to - from;
      if (!ms) return;
      const previous = intervals.at(-1);
      if (previous?.stage === stage) intervals[intervals.length - 1] = { stage, ms: previous.ms + ms };
      else intervals.push({ stage, ms });
      from = to;
    };
    for (const entry of this.changes) {
      close(entry.at);
      stage = stageFor(entry.node, graph, cached);
    }
    close(elapsed2);
    if (!intervals.some((i3) => i3.stage !== "gap")) return { intervals: [], unavailable: "missing" };
    return { intervals, unavailable: null };
  }
};
function timingFor(item, signal, slip, trace, elapsed2) {
  if (!isObject(item) || !Array.isArray(item.prompt) || item.prompt[1] !== signal.id || !isTimed(slip) && !isFailed(slip) || !slip.ms)
    return null;
  const messages = isObject(item.status) && Array.isArray(item.status.messages) ? item.status.messages : [];
  const timeline = messages.filter(
    (m3) => Array.isArray(m3) && isObject(m3[1]) && m3[1].prompt_id === signal.id && (m3[0] === "execution_start" || m3[0] === "execution_cached" || m3[0] === signal.event)
  );
  const start = timeline.find(([event]) => event === "execution_start")?.[1].timestamp;
  const end = timeline.find(([event]) => event === signal.event)?.[1].timestamp;
  if (typeof start !== "number" || typeof end !== "number" || !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start <= 0 || end - start !== slip.ms)
    return null;
  const queued = item.prompt[3]?.create_time;
  const queuedMs = Number.isSafeInteger(queued) && queued > 0 && queued <= start && start - queued <= bounds.ms ? start - queued : null;
  const cache = timeline.length === 3 && timeline[1][0] === "execution_cached" ? timeline[1][1] : null;
  const ids = cache?.nodes;
  const validCache = Array.isArray(ids) && ids.length <= bounds.cached && ids.every((id) => typeof id === "string" && id.length > 0 || Number.isSafeInteger(id));
  const stamp = cache?.timestamp;
  const beforeCacheMs = validCache && typeof stamp === "number" && Number.isSafeInteger(stamp) && stamp >= start && stamp <= end ? stamp - start : null;
  const cached = validCache ? new Set(ids.map(String)) : new Set(signal.cached);
  const observed = trace.finish(elapsed2, slip.ms, item.prompt[2], cached);
  if (queuedMs === null && !beforeCacheMs && observed.unavailable === "missing") return null;
  return { serverMs: slip.ms, queuedMs, beforeCacheMs, ...observed };
}
function totals(intervals) {
  const sums = /* @__PURE__ */ new Map();
  for (const { stage, ms } of intervals) sums.set(stage, (sums.get(stage) ?? 0) + ms);
  return Array.from(sums, ([stage, ms]) => ({ stage, ms })).sort((a4, b) => b.ms - a4.ms);
}

// src/collector.ts
var events = [
  "execution_start",
  "execution_cached",
  "executing",
  "progress",
  "progress_state",
  ...terminal
];
var elapsed = (job) => Math.max(0, Math.floor(performance.now() - job.started));
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var timestamp = (x3) => typeof x3 === "number" && Number.isSafeInteger(x3) && x3 > 0 ? x3 : 0;
var limit2 = 8 * 1024 * 1024;
async function boundedJSON(resp) {
  if (!resp.ok || !resp.body || Number(resp.headers.get("content-length")) > limit2) {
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
      if (n2 > limit2) {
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
  // The panel can read this on demand. No interval or storage writes run in the
  // collector, and the local clock is never used to construct a receipt.
  get live() {
    const job = Array.from(this.active.values()).at(-1);
    if (job)
      return {
        phase: "running",
        elapsedMs: elapsed(job),
        step: job.progress?.step ?? 0,
        total: job.progress?.total ?? 0
      };
    const last = Array.from(this.finishing.values()).at(-1);
    return last ? { phase: "finalizing", elapsedMs: last.elapsedMs, step: 0, total: 0 } : null;
  }
  count() {
    this.onCount(this.active.size + this.finishing.size);
  }
  start() {
    if (this.listening) return;
    this.listening = true;
    for (const type of events) this.api.addEventListener(type, this.event);
    this.api.addEventListener("reconnecting", this.disconnect);
  }
  disconnect = () => {
    this.active.clear();
    this.count();
  };
  reset() {
    for (const { controller } of this.finishing.values()) controller.abort();
    this.finishing.clear();
    this.active.clear();
    this.done.clear();
    this.count();
  }
  stop() {
    if (!this.listening) return;
    this.listening = false;
    for (const type of events) this.api.removeEventListener(type, this.event);
    this.api.removeEventListener("reconnecting", this.disconnect);
    this.reset();
  }
  event = (e3) => {
    const d3 = e3.detail;
    if (!this.listening) return;
    if (e3.type === "executing" && !isObject(d3)) {
      if (this.active.size === 1) this.active.values().next().value.progress = null;
      return;
    }
    if (!isObject(d3) || !idOK(d3.prompt_id)) return;
    const id = d3.prompt_id;
    if (this.done.has(id) || this.finishing.has(id)) return;
    if (e3.type === "execution_start") {
      if (this.active.has(id) || this.active.size >= 64) return;
      this.active.set(id, {
        signal: { id, start: timestamp(d3.timestamp), end: 0, event: "", oom: false, cached: [] },
        seq: ++this.seq,
        client: this.api.clientId,
        started: performance.now(),
        trace: new ProgressTrace(),
        progress: null
      });
      this.count();
      return;
    }
    const job = this.active.get(id);
    if (!job) return;
    if (e3.type === "progress") {
      const { value, max, node } = d3;
      job.progress = typeof value === "number" && Number.isFinite(value) && value >= 0 && typeof max === "number" && Number.isFinite(max) && max > 0 && value <= max ? {
        step: value,
        total: max,
        node: typeof node === "string" && node.length <= 256 ? node : void 0
      } : null;
      return;
    }
    if (e3.type === "executing") {
      job.progress = null;
      return;
    }
    if (e3.type === "progress_state") {
      job.trace.observe(d3.nodes, id, elapsed(job));
      const node = job.progress?.node;
      if (node && isObject(d3.nodes)) {
        const current = Object.hasOwn(d3.nodes, node) ? d3.nodes[node] : null;
        if (!isObject(current) || current.state !== "running") job.progress = null;
      }
      return;
    }
    if (e3.type === "execution_cached") {
      if (Array.isArray(d3.nodes)) job.signal.cached = d3.nodes.slice(0, 5e4).filter(idOK);
      return;
    }
    if (!terminal.includes(e3.type)) return;
    if (e3.type === "execution_error" && d3.exception_type === "ExecutionBlocked" && d3.timestamp == null)
      return;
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
    const elapsedMs = elapsed(job);
    this.finishing.set(id, { controller, elapsedMs });
    this.count();
    void this.finish(job, controller, elapsedMs).finally(() => {
      if (this.finishing.get(id)?.controller === controller) {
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
  async finish(job, controller, elapsedMs) {
    const { signal: s3, seq, client } = job;
    const abort = controller.signal;
    const device = this.read("/system_stats", abort).then(machine);
    let receipt = null;
    let timing2 = null;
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
        if (receipt && !abort.aborted) timing2 = timingFor(item, s3, receipt, job.trace, elapsedMs);
        break;
      }
    } catch {
    }
    const safe = receipt ?? missing(s3, await device);
    if (!abort.aborted) this.add(safe, seq, timing2);
  }
};

// src/session.ts
var storageKey = "renderslip.session.v1";
var keep = limit;
var Session = class {
  rows = [];
  lang;
  paused = false;
  count = 0;
  memoryOnly = false;
  hide = false;
  baseline = null;
  get live() {
    return this.collector.live;
  }
  // Observation detail lives only until refresh. Keeping it separate from Entry
  // prevents session storage, file exports and share links from carrying it.
  timings = /* @__PURE__ */ new Map();
  profile(key) {
    return this.timings.get(key) ?? null;
  }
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
      (r3, n2, timing2) => {
        const next = [{ key: n2, slip: clean(r3) }, ...this.rows].sort((a4, b) => b.key - a4.key);
        if (timing2) this.timings.set(n2, timing2);
        if (next.length > keep) {
          const [dropped] = next.splice(next.at(-1)?.key === this.baseline ? keep - 1 : keep, 1);
          this.timings.delete(dropped.key);
        }
        this.rows = next;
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
        for (const [index, wire] of p3.rows.slice(0, keep).entries()) {
          const slip = unpack(wire);
          if (!slip) continue;
          const key = --this.serial;
          this.rows.push({ key, slip });
          if (p3.baseline === index && isTimed(slip)) this.baseline = key;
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
            baseline: this.rows.findIndex((r3) => r3.key === this.baseline),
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
  pin(key) {
    if (key !== null && !this.rows.some((e3) => e3.key === key && isTimed(e3.slip))) return;
    this.baseline = key;
    this.notify(true);
  }
  clear() {
    this.baseline = null;
    this.rows = [];
    this.timings.clear();
    this.collector.reset();
    this.notify(true);
  }
  remove(key) {
    this.timings.delete(key);
    if (this.baseline === key) this.baseline = null;
    this.rows = this.rows.filter((r3) => r3.key !== key);
    this.notify(true);
  }
  update(key, slip) {
    const row = clean(slip);
    if (key === this.baseline && !isTimed(row)) this.baseline = null;
    this.rows = this.rows.map((x3) => x3.key === key ? { key, slip: row } : x3);
    this.notify(true);
  }
  dispose() {
    this.listeners.clear();
    this.timings.clear();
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
function j2() {
  for (var n2 = m2(11), t3 = r2.__v; !n2.__; ) {
    var u3 = t3.__c || t3, o4 = u3.__m || !t3.__ && (u3.__m = ["P0", 0]);
    o4 && (n2.__ = o4[0] + "-" + o4[1]++), t3 = t3.__;
  }
  return n2.__;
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
  expand: "M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5",
  groups: "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m5 0h7M9 3l2 3-2 3-2-3 2-3Zm6 6 2 3-2 3-2-3 2-3ZM11.5 15l2.5 3-2.5 3L9 18l2.5-3Z",
  report: "M5 3h10l4 4v14H5zM14 3v5h5M8 17v-2m4 2v-6m4 6v-4",
  spark: "M2 16h4l3-10 4 14 3-9 2 5h4",
  pin: "m15 3 6 6-3 1-4 5v4l-9-9h4l5-4 1-3ZM9 15l-6 6",
  chart: "M3 19.5h18M6 15.5v-5m6 5v-12m6 12V7",
  list: "M9 6h12M9 12h12M9 18h12M4 6h.1M4 12h.1M4 18h.1",
  timer: "M9 2h6m-3 0v3m7 2 1.5-1.5M12 9v4l3 2m5-2a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z",
  search: "M17 10.3a6.7 6.7 0 1 1-13.4 0 6.7 6.7 0 1 1 13.4 0ZM15.1 15.1l5.3 5.3",
  sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.3 1.3m11.4 11.4L19 19M5 19l1.3-1.3M18 6l1-1M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 1 1 8.8 0Z",
  moon: "M20.7 14.3A9 9 0 0 1 9.7 3.4a9 9 0 1 0 11 10.9Z",
  folder: "M3 7v-2a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 10h18",
  info: "M12 11v5m0-9v.25M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",
  enter: "M20 5v11H4m5-5-5 5 5 5",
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
      "stroke-width": "1.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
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

// src/analysis.ts
var conditions = [
  ["media", ["kind"]],
  ["model", ["family"]],
  ["task", ["task"]],
  ["hardware", ["device", "vram", "ram"]],
  ["size", ["width", "height"]],
  ["video", ["duration", "frames", "fps"]],
  ["sampling", ["steps", "samplers"]],
  ["cache", ["cached"]],
  ["evidence", ["origin", "confirmed"]]
];
var groupFields = conditions.flatMap(([, fields]) => fields);
function missingFields(r3) {
  const fields = [];
  if (r3.device === "unknown") fields.push("device");
  if (r3.device === "hidden") fields.push("hidden");
  if (r3.family === "other") fields.push("model");
  if (!r3.width || !r3.height) fields.push("size");
  if (!r3.steps) fields.push("steps");
  if (r3.kind === "video") {
    if (!r3.duration) fields.push("length");
    if (r3.task === "other") fields.push("input");
  }
  return fields;
}
function candidate(row) {
  let r3;
  try {
    r3 = clean(row);
  } catch {
    return "incomplete";
  }
  if (!isSample(r3)) return "not-sampled";
  if (r3.files !== 1) return "multiple-files";
  if (missingFields(r3).length) return "incomplete";
  return r3;
}
function compareEvidence(first, second) {
  const a4 = candidate(first);
  const b = candidate(second);
  const reasons = [];
  if (typeof a4 === "string" || typeof b === "string") {
    if (typeof a4 === "string") reasons.push(a4);
    if (typeof b === "string" && b !== a4) reasons.push(b);
    return { comparable: false, deltaMs: null, percent: null, reasons };
  }
  for (const [reason, fields] of conditions) {
    if (fields.some((field) => a4[field] !== b[field])) reasons.push(reason);
  }
  if (a4.kind !== b.kind) return { comparable: false, deltaMs: null, percent: null, reasons };
  const deltaMs = b.ms - a4.ms;
  return { comparable: !reasons.length, deltaMs, percent: 100 * deltaMs / a4.ms, reasons };
}
function analyze(rows) {
  const buckets = /* @__PURE__ */ new Map();
  const groups = [];
  let eligible = 0;
  let singles = 0;
  rows.forEach((row, index) => {
    const r3 = candidate(row);
    if (typeof r3 === "string") return;
    eligible++;
    const key = JSON.stringify(groupFields.map((field) => r3[field]));
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.indices.push(index);
      bucket.times.push(r3.ms);
    } else buckets.set(key, { indices: [index], times: [r3.ms] });
  });
  for (const { indices, times } of buckets.values()) {
    const count = times.length;
    if (count < 2) {
      singles++;
      continue;
    }
    times.sort((a4, b) => a4 - b);
    const middle = Math.floor(count / 2);
    groups.push({
      indices,
      count,
      medianMs: count % 2 ? times[middle] : (times[middle - 1] + times[middle]) / 2,
      fastestMs: times[0],
      slowestMs: times[count - 1]
    });
  }
  return { total: rows.length, eligible, excluded: rows.length - eligible, singles, groups };
}

// src/duel.ts
function seriesFor(rows, source = 0) {
  return analyze(rows).groups.map(({ indices, ...stats }, i3) => {
    const sample = clean(rows[indices[0]]);
    return {
      ...stats,
      source,
      ordinal: i3 + 1,
      sample,
      key: source + "/" + pack({ ...sample, ms: 1 }),
      times: indices.slice().reverse().map((index) => rows[index].ms)
    };
  });
}
function pickSeries(local, peer, picks) {
  const reversed = peer?.some((s3) => s3.key === picks?.[0]);
  const left = peer && reversed ? peer : local;
  const right = peer ? reversed ? local : peer : local;
  const initial = peer && !picks ? left.find((s3) => right.some((r3) => compareEvidence(s3.sample, r3.sample).comparable)) : void 0;
  const a4 = left.find((s3) => s3.key === picks?.[0]) ?? initial ?? left.find((s3) => s3.key !== picks?.[1]) ?? left[0];
  if (!a4) return null;
  const options = right.filter((s3) => s3.key !== a4.key);
  const b = options.find((s3) => s3.key === picks?.[1]) ?? options.find((s3) => compareEvidence(a4.sample, s3.sample).comparable) ?? options.find((s3) => s3.sample.kind === a4.sample.kind) ?? options[0];
  if (!b) return null;
  return { a: a4, b, left, right };
}
function difference(a4, b) {
  const { comparable, reasons } = compareEvidence(a4.sample, b.sample);
  const deltaMs = a4.sample.kind === b.sample.kind ? b.medianMs - a4.medianMs : null;
  return {
    comparable,
    reasons,
    deltaMs,
    percent: deltaMs === null ? null : 100 * deltaMs / a4.medianMs,
    overlap: Math.max(a4.fastestMs, b.fastestMs) <= Math.min(a4.slowestMs, b.slowestMs)
  };
}
function seconds(ms, l3) {
  return ms / 1e3 + tr(l3)(" s", " 秒");
}
function interval(s3, l3) {
  return s3.fastestMs / 1e3 + "–" + seconds(s3.slowestMs, l3);
}
function relative(percent) {
  if (!percent) return "0%";
  const sign = percent > 0 ? "+" : "−";
  if (Math.abs(percent) < 0.1) return "<0.1%";
  const value = Math.abs(percent).toLocaleString("en-US", { maximumFractionDigits: 1 });
  return sign + value + "%";
}
function seriesLabel(s3, l3) {
  const t3 = tr(l3);
  return (s3.source ? t3("File ", "文件 ") + s3.source + " · " : "") + t3("Group ", "组 ") + s3.ordinal;
}
function describeDuel(a4, b, l3, hide, demo = false) {
  const t3 = tr(l3);
  const { comparable, reasons, deltaMs, percent, overlap } = difference(a4, b);
  const first = redact(a4.sample, hide), second = redact(b.sample, hide);
  const fields = [];
  const field = (label2, reason, value) => {
    const va = String(value(first)), vb = String(value(second));
    const changed = reasons.includes(reason) && (reason === "hardware" || va !== vb);
    fields.push({ label: label2, a: va, b: vb, changed });
  };
  const device = (r3) => gpuLabel(r3, l3) + (r3.ram ? t3(" · RAM ", " · 内存 ") + r3.ram + " GB" : "");
  const video = (r3) => [
    r3.duration && r3.duration + t3(" s", " 秒"),
    r3.frames && r3.frames + t3(" frames", " 帧"),
    r3.fps && r3.fps + t3(" fps", " 帧/秒")
  ].filter(Boolean).join(" · ") || "—";
  field(
    t3("Media", "输出类型"),
    "media",
    (r3) => r3.kind === "video" ? t3("Video", "视频") : t3("Image", "图片")
  );
  field(t3("Model", "模型"), "model", (r3) => modelLabel(r3, l3));
  field(t3("Input", "输入"), "task", (r3) => inputLabel(r3, l3));
  field(t3("Hardware", "硬件"), "hardware", device);
  field(t3("Size", "画面尺寸"), "size", size);
  if (first.kind === "video" || second.kind === "video" || reasons.includes("video"))
    field(t3("Video", "视频规格"), "video", video);
  field(t3("Steps", "采样步数"), "sampling", (r3) => r3.steps);
  field(t3("Samplers", "采样器数"), "sampling", (r3) => r3.samplers);
  field(t3("Cache hits", "缓存节点数"), "cache", (r3) => r3.cached);
  field(t3("Source", "参数来源"), "evidence", (r3) => originLabel(r3, l3));
  field(t3("Checked", "已核对"), "evidence", (r3) => r3.confirmed ? t3("Yes", "是") : t3("No", "否"));
  const change = deltaMs === null || percent === null ? "" : (deltaMs > 0 ? "+" : deltaMs < 0 ? "−" : "") + seconds(Math.abs(deltaMs), l3) + " (" + relative(percent) + ")";
  const range = !change ? "" : overlap ? t3("Ranges overlap", "用时范围有重叠") : t3("Ranges do not overlap", "用时范围无重叠");
  const note = !change ? t3(
    "Image and video runs are shown separately. No time difference is calculated.",
    "图片与视频任务分开展示，不计算用时差。"
  ) : comparable ? t3(
    "Recorded settings match. Actual workflows and cached nodes may still differ.",
    "记录条件一致，实际工作流和缓存节点仍可能不同。"
  ) : t3(
    "Settings differ. The gap measures elapsed time only.",
    "记录条件不同，用时差无法说明快慢的原因。"
  );
  const caution = t3(
    "Queue time excluded. No significance test was performed.",
    "不含排队时间，未做显著性检验。"
  );
  const title = t3("Median change (B − A)", "中位数变化（B − A）");
  const report = [
    t3("**RenderSlip · ComfyUI group comparison**", "**RenderSlip · ComfyUI 两组复测对比**") + " · " + (demo ? t3("Sample data", "示例数据") : t3("Self-reported", "用户自报")),
    "",
    "| " + t3("Field", "字段") + " | A · " + seriesLabel(a4, l3) + " | B · " + seriesLabel(b, l3) + " |",
    "| --- | --- | --- |",
    ...[
      [t3("Runs", "次数"), a4.count, b.count],
      [t3("Median", "中位数"), seconds(a4.medianMs, l3), seconds(b.medianMs, l3)],
      [t3("Range", "范围"), interval(a4, l3), interval(b, l3)],
      ...fields.map((f4) => [f4.changed ? "**" + f4.label + "**" : f4.label, f4.a, f4.b])
    ].map((row) => "| " + row.join(" | ") + " |"),
    "",
    ...change ? ["**" + title + "** " + change + " · " + range, ""] : [],
    note + " " + caution,
    ...hide && reasons.includes("hardware") ? ["", t3("Hardware differs. Device details are hidden.", "两组硬件不同，设备信息已隐藏。")] : [],
    "",
    t3("**Individual times in seconds, oldest first**", "**每次用时（秒，从早到晚）**"),
    "",
    ...[a4, b].map(
      (s3, i3) => "- " + (i3 ? "B" : "A") + " · " + s3.times.map((ms) => ms / 1e3).join(" · ")
    )
  ].join("\n");
  return { fields, title, change, range, note, caution, report };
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
      for (let j3 = 0; j3 < numAlign; j3++) {
        if (!(i3 === 0 && j3 === 0 || i3 === 0 && j3 === numAlign - 1 || i3 === numAlign - 1 && j3 === 0))
          this.drawAlignmentPattern(alignPatPos[i3], alignPatPos[j3]);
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
      blocks.forEach((block, j3) => {
        if (i3 !== shortBlockLen - blockEccLen || j3 >= numShortBlocks)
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
        for (let j3 = 0; j3 < 2; j3++) {
          const x3 = right - j3;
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
    for (let j3 = 0; j3 < result2.length; j3++) {
      result2[j3] = reedSolomonMultiply(result2[j3], root);
      if (j3 + 1 < result2.length)
        result2[j3] ^= result2[j3 + 1];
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
function label(c3, r3, x3, width, l3, large, exact2 = false) {
  const t3 = tr(l3);
  const timed = isTimed(r3);
  const metric = timed ? exact2 ? r3.ms / 1e3 + "s" : clockText(r3.ms) : result(r3, l3);
  const d3 = r3.ms >= 36e5 ? "HH:MM:SS" : "MM:SS";
  const info = timed ? metricLabel(r3, l3) + (metric.includes(":") ? "   /   " + d3 : "") : r3.ms && isFailed(r3) ? t3("Stopped after ", "停止前用时 ") + duration(r3.ms, l3) : metricLabel(r3, l3);
  text(c3, info, x3, 191, width, 30, fog, 500);
  text(c3, metric, x3 - 4, 366, width, large ? 186 : 142, paper, 700, "left", timed ? -6 : -2);
}
function previewPNG(canvas, current) {
  return new Promise((resolve, reject) => {
    let done = false;
    function finish(blob) {
      if (done) return;
      done = true;
      clearTimeout(slow);
      if (blob && current()) resolve(blob);
      else reject(Error("Unavailable or outdated preview"));
    }
    const slow = setTimeout(() => {
      if (done) return;
      if (!current()) return finish(null);
      try {
        const data = canvas.toDataURL("image/png");
        const prefix = "data:image/png;base64,";
        if (!data.startsWith(prefix)) return finish(null);
        const bytes = atob(data.slice(prefix.length));
        const raw = new Uint8Array(bytes.length);
        for (let i3 = 0; i3 < bytes.length; i3++) raw[i3] = bytes.charCodeAt(i3);
        finish(new Blob([raw], { type: "image/png" }));
      } catch {
        finish(null);
      }
    }, 1e3);
    try {
      canvas.toBlob(finish, "image/png");
    } catch {
      finish(null);
    }
  });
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
  text(c3, "COMFYUI     /     " + tag, 1376, 82, 845, 24, demo ? "#ffb28d" : fog, 600, "right", 1.6);
  if (b) {
    const precise = isTimed(a4) && isTimed(b) && a4.ms !== b.ms && clockText(a4.ms) === clockText(b.ms);
    for (const [i3, r3] of rows.entries()) {
      const x3 = 64 + i3 * 685;
      text(c3, i3 ? "B" : "A", x3, 195, 50, 38, orange, 700);
      label(c3, r3, x3 + 60, 570, lang, false, precise);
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
  const source = (r3) => isFailed(r3) ? t3("Event log", "事件记录") : originLabel(r3, lang);
  if (b) {
    const diff = delta(rows, lang);
    text(c3, diff || t3("Settings comparison", "参数对比"), 64, 504, 980, 45, ink, 700, "left", -1);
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
      const batch = r3.files > 1 ? "   ·   " + r3.files + t3(" files", " 个文件") : "";
      text(c3, setting(r3, lang) + batch + "   ·   " + source(r3), 130, y3 + 42, 920, 27, muted, 500);
      if (!i3) line(c3, 65, y3 + 64, 1040, y3 + 64, "#deded7");
    }
    text(
      c3,
      diff ? t3(
        "Raw elapsed times. Settings and cache state may differ.",
        "原始用时对比。两次的设置和缓存状态可能不同。"
      ) : t3("No elapsed time comparison for these runs.", "这两条记录不计算用时差。"),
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
      source(a4),
      a4.confirmed ? t3("User checked", "已核对") : a4.files > 1 ? a4.files + t3(" files", " 个文件") : "",
      a4.cached ? a4.cached + t3(" cached nodes", " 个节点命中缓存") : ""
    ].filter(Boolean);
    text(c3, footer.join("    ·    "), 65, 769, 982, 26, muted, 500);
  }
  qr(c3, url);
  const scan = demo ? t3("Open sample", "扫码看示例") : b ? t3("Open comparison", "扫码看对比") : t3("Open receipt", "扫码看详情");
  text(c3, scan, 1270, 765, 280, 25, ink, 600, "center");
  for (const x3 of [0, w2]) {
    c3.fillStyle = "#f6f5ef";
    c3.beginPath();
    c3.arc(x3, fold, 19, 0, Math.PI * 2);
    c3.fill();
  }
  return url;
}
function paintRepeats(canvas, rows, lang, hide, demo = false) {
  const t3 = tr(lang), w2 = 1440, h3 = 810, fold = 456;
  canvas.width = w2;
  canvas.height = h3;
  const ctx = canvas.getContext("2d");
  const [group] = analyze(rows).groups;
  if (!ctx || !group || group.count !== rows.length) return false;
  const c3 = ctx;
  const r3 = redact(rows[0], hide);
  const ordered = rows.map((row) => row.ms).reverse();
  const seconds3 = (n2) => n2 / 1e3 + t3(" s", " 秒");
  c3.fillStyle = paper;
  c3.fillRect(0, 0, w2, h3);
  c3.fillStyle = ink;
  c3.fillRect(0, 0, w2, fold);
  logo(c3);
  const tag = demo ? t3("SAMPLE DATA", "示例数据") : t3("SELF-REPORTED", "用户自报");
  text(c3, "COMFYUI     /     " + tag, w2 - 62, 83, 670, 24, "#ffaf84", 700, "right", 1.1);
  const label2 = t3("Median time", "用时中位数") + "   /   " + ordered.length + t3(" runs", " 次复测");
  text(c3, label2, 63, 184, 535, 31, fog, 540);
  text(c3, seconds3(group.medianMs), 58, 314, 530, 115, paper, 710, "left", -3);
  const { fastestMs: lo, slowestMs: hi } = group;
  const low = seconds3(lo), high = seconds3(hi);
  text(c3, low + "   –   " + high, 65, 393, 528, 33, fog, 540);
  const x0 = 772, x1 = w2 - 82, y0 = 160, y1 = 351;
  const x3 = (i3) => x0 + i3 * (x1 - x0) / (ordered.length - 1);
  const y3 = (n2) => hi === lo ? (y0 + y1) / 2 : y1 - (n2 - lo) * (y1 - y0) / (hi - lo);
  const range = lo === hi ? [lo] : [lo, hi];
  for (const n2 of range) {
    text(c3, seconds3(n2), x0 - 28, y3(n2) + 9, 126, 25, fog, 500, "right");
    if (n2 !== group.medianMs) line(c3, x0 - 6, y3(n2), x1 + 6, y3(n2), "#38505b");
  }
  line(c3, x0 - 6, y3(group.medianMs), x1 + 6, y3(group.medianMs), "#b1c8cd", true);
  c3.lineWidth = 5;
  c3.strokeStyle = orange;
  c3.lineJoin = "round";
  c3.beginPath();
  ordered.forEach((n2, i3) => i3 ? c3.lineTo(x3(i3), y3(n2)) : c3.moveTo(x3(i3), y3(n2)));
  c3.stroke();
  for (const [i3, n2] of ordered.entries()) {
    c3.beginPath();
    c3.arc(x3(i3), y3(n2), ordered.length > 18 ? 5 : 9, 0, Math.PI * 2);
    c3.fillStyle = i3 === ordered.length - 1 ? orange : ink;
    c3.fill();
    c3.lineWidth = ordered.length > 18 ? 3 : 4;
    c3.strokeStyle = i3 === ordered.length - 1 ? paper : orange;
    c3.stroke();
  }
  text(c3, t3("First", "最早"), x0 - 6, 410, 160, 24, fog, 550);
  text(c3, t3("Latest", "最新"), x1 + 6, 410, 160, 24, fog, 550, "right");
  line(c3, 986, 401, 1040, 401, "#b1c8cd", true);
  text(c3, t3("Median", "中位数"), 1053, 410, 142, 24, fog, 550);
  const fields = [
    [
      t3("Model", "模型"),
      [modelLabel(r3, lang), r3.kind === "video" ? inputLabel(r3, lang) : t3("Image", "图片")].join(
        "   /   "
      )
    ],
    [t3("Device", "设备"), gpuLabel(r3, lang)],
    [t3("Settings", "参数"), setting(r3, lang)]
  ];
  for (const [i3, [key, val]] of fields.entries()) {
    text(c3, key, 66, 538 + i3 * 70, 175, 28, muted, 520);
    text(c3, val, 258, 540 + i3 * 70, 1115, 39, ink, 660, "left", -0.65);
  }
  line(c3, 65, 718, 1375, 718, "#d8dcd6");
  const source = [
    originLabel(r3, lang),
    r3.confirmed ? t3("User checked", "已核对") : "",
    r3.cached + t3(r3.cached === 1 ? " cache hit" : " cache hits", " 个缓存节点"),
    t3("Queue excluded", "不含排队")
  ].filter(Boolean).join("    ·    ");
  text(c3, source, 65, 770, 934, 26, muted, 510);
  text(c3, t3("Repeat runs", "同条件复测"), 1375, 770, 340, 28, "#a4380e", 650, "right");
  for (const x4 of [0, w2]) {
    c3.fillStyle = "#f3f4ef";
    c3.beginPath();
    c3.arc(x4, fold, 19, 0, Math.PI * 2);
    c3.fill();
  }
  return true;
}
function paintComparison(canvas, a4, b, lang, hide, demo) {
  const w2 = 1440, h3 = 900, fold = 463;
  canvas.width = w2;
  canvas.height = h3;
  const c3 = canvas.getContext("2d");
  if (!c3) return false;
  const t3 = tr(lang);
  const { title, change, note, caution, fields } = describeDuel(a4, b, lang, hide, demo);
  const teal = "#77ddd0", ember = "#ff9457";
  c3.fillStyle = paper;
  c3.fillRect(0, 0, w2, h3);
  c3.fillStyle = ink;
  c3.fillRect(0, 0, w2, fold);
  logo(c3);
  const tag = demo ? t3("SAMPLE DATA", "示例数据") : t3("SELF-REPORTED", "用户自报");
  text(c3, "COMFYUI     /     " + tag, w2 - 64, 84, 640, 25, "#ffaf84", 700, "right", 1);
  const low = Math.min(a4.fastestMs, b.fastestMs);
  const high = Math.max(a4.slowestMs, b.slowestMs);
  const x0 = 664, x1 = w2 - 85;
  const x3 = (ms) => high === low ? (x0 + x1) / 2 : x0 + (x1 - x0) * (ms - low) / (high - low);
  text(c3, t3("Median time", "用时中位数"), 66, 157, 480, 28, fog, 520);
  if (low === high) text(c3, seconds(low, lang), x3(low), 157, 330, 25, fog, 500, "center");
  else {
    text(c3, seconds(low, lang), x0 - 8, 157, 285, 25, fog, 500);
    text(c3, seconds(high, lang), x1 + 8, 157, 285, 25, fog, 500, "right");
    for (let i3 = 0; i3 < 5; i3++) {
      const dx = x0 + (x1 - x0) * i3 / 4;
      line(c3, dx, 181, dx, 421, "#334650", i3 > 0 && i3 < 4);
    }
  }
  for (const [i3, s3] of [a4, b].entries()) {
    const y3 = 227 + i3 * 143;
    const color = i3 ? ember : teal;
    const mark = i3 ? "B" : "A";
    text(c3, mark, 65, y3 + 14, 60, 45, color, 710);
    text(c3, seconds(s3.medianMs, lang), 137, y3 + 16, 465, 75, paper, 715, "left", -2);
    text(
      c3,
      s3.count + t3(" runs", " 次") + "    /    " + interval(s3, lang),
      140,
      y3 + 62,
      473,
      26,
      fog,
      500
    );
    line(c3, x0, y3, x1, y3, "#4b626d");
    line(c3, x3(s3.fastestMs), y3, x3(s3.slowestMs), y3, color);
    const median = x3(s3.medianMs);
    c3.fillStyle = color;
    c3.fillRect(median - 2, y3 - 39, 4, 78);
    c3.beginPath();
    c3.moveTo(median - 10, y3 - 47);
    c3.lineTo(median + 10, y3 - 47);
    c3.lineTo(median, y3 - 35);
    c3.fill();
    const used = [];
    const offsets = [0, -22, 22, -42, 42];
    for (const ms of s3.times.slice().sort((left2, right) => left2 - right)) {
      const dx = x3(ms);
      let column = used.findIndex((last) => dx - last > 23);
      if (column < 0) column = used.length;
      used[column] = dx;
      c3.save();
      c3.translate(dx, y3 + offsets[column % offsets.length]);
      c3.beginPath();
      if (i3) {
        c3.rotate(Math.PI / 4);
        c3.rect(-8, -8, 16, 16);
      } else c3.arc(0, 0, 10, 0, Math.PI * 2);
      c3.fillStyle = color;
      c3.fill();
      c3.strokeStyle = ink;
      c3.lineWidth = 3;
      c3.stroke();
      c3.restore();
    }
    const r3 = redact(s3.sample, hide);
    const left = 65 + i3 * 692;
    const model = [
      modelLabel(r3, lang),
      r3.kind === "video" ? inputLabel(r3, lang) : t3("Image", "图片")
    ].join("  /  ");
    text(c3, mark, left, 535, 42, 32, i3 ? "#a4380e" : "#0e6b67", 700);
    text(c3, model, left + 52, 535, 565, 36, ink, 690, "left", -0.6);
    text(c3, setting(r3, lang), left, 595, 610, 31, ink, 590);
    const device = [gpuLabel(r3, lang), r3.ram ? t3("RAM ", "内存 ") + r3.ram + " GB" : ""].filter(Boolean).join(" · ");
    text(c3, device, left, 646, 610, 28, muted, 520);
  }
  line(c3, 720, 504, 720, 653, "#cfd8d6", true);
  line(c3, 65, 688, w2 - 65, 688, "#cfd8d6");
  if (change) {
    text(c3, title, 65, 760, 415, 32, muted, 580);
    text(c3, change, w2 - 65, 764, 853, 57, ink, 710, "right", -1);
  } else
    text(
      c3,
      t3("Different media · No relative change", "输出类型不同 · 不计算用时差"),
      65,
      757,
      1280,
      42,
      ink,
      680
    );
  const differences = fields.filter((f4) => f4.changed).map((f4) => f4.label);
  const footer = differences.length ? t3("Different settings", "差异项") + "  /  " + differences.join(" · ") : note;
  text(c3, footer, 65, 817, 1300, 27, muted, 530);
  text(c3, differences.length ? note + " " + caution : caution, 65, 861, 1300, 25, muted, 480);
  for (const edge of [0, w2]) {
    c3.fillStyle = "#edf2f4";
    c3.beginPath();
    c3.arc(edge, fold, 18, 0, Math.PI * 2);
    c3.fill();
  }
  return true;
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
function DataTable({
  rows,
  lang,
  diffOnly = false
}) {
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
      if (diffOnly && b && v3 === other) return null;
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
function reasonText(items, l3) {
  const t3 = tr(l3);
  const labels = {
    "not-sampled": t3("No successful sampling pair", "两条不都是成功采样"),
    "multiple-files": t3("Batch output", "批量输出"),
    incomplete: t3("Missing or hidden fields", "部分条件缺失或已隐藏"),
    media: t3("Output type", "输出类型"),
    model: t3("Model", "模型系列"),
    task: t3("Input type", "输入方式"),
    hardware: t3("Hardware", "硬件"),
    size: t3("Dimensions", "画面尺寸"),
    video: t3("Video length or rate", "视频规格"),
    sampling: t3("Sampling settings", "采样参数"),
    cache: t3("Cache count", "缓存数"),
    evidence: t3("Source or review", "来源或核对状态")
  };
  return items.map((x3) => labels[x3]).join(l3 === "zh" ? "、" : ", ");
}
function Comparison({ rows, lang: l3 }) {
  const t3 = tr(l3);
  const diff = delta(rows, l3);
  const max = Math.max(...rows.map((r3) => r3.ms));
  const { comparable, reasons, percent } = compareEvidence(rows[0], rows[1]);
  const a4 = detailRows(rows[0], l3);
  const n2 = detailRows(rows[1], l3).filter(([, value], i3) => a4[i3][1] !== value).length;
  const [only, showOnly] = s2(true);
  const change = percent === null || !percent ? "" : Math.abs(percent) < 0.1 ? "< 0.1%" : (percent > 0 ? "+" : "−") + Math.abs(percent).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "%";
  return /* @__PURE__ */ a3("div", { class: "comp", children: [
    /* @__PURE__ */ a3("div", { class: "bars", children: rows.map((r3, i3) => /* @__PURE__ */ a3("div", { children: [
      /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("b", { children: i3 ? "B" : "A" }),
        /* @__PURE__ */ a3("span", { children: modelLabel(r3, l3) }),
        /* @__PURE__ */ a3("strong", { children: timing(r3, l3) })
      ] }),
      diff && /* @__PURE__ */ a3("span", { class: "bar", children: /* @__PURE__ */ a3("span", { style: { width: r3.ms / max * 100 + "%" } }) })
    ] }, i3)) }),
    diff && /* @__PURE__ */ a3("div", { class: "delta-line", children: [
      /* @__PURE__ */ a3("strong", { class: "delta", children: diff }),
      change && /* @__PURE__ */ a3("span", { class: "percent", title: t3("Elapsed time relative to A", "用时相对 A 的变化"), children: change })
    ] }),
    /* @__PURE__ */ a3("div", { class: "judgement" + (comparable ? " match" : ""), children: [
      /* @__PURE__ */ a3(Icon, { name: comparable ? "check" : "info", size: 16 }),
      /* @__PURE__ */ a3("span", { children: comparable ? t3(
        "Recorded settings match. This does not establish identical workflows.",
        "已记录的条件一致，仍无法确认工作流完全相同。"
      ) : !diff ? t3(
        "Timing comparison is off. Verify the output type, file count and run status.",
        "输出类型、文件数或运行状态不适合直接计算用时差。"
      ) : t3(
        "Raw time only. Check these conditions before interpreting the gap. ",
        "仅比较实际用时，判断原因前请核对"
      ) + reasonText(reasons, l3) + (l3 === "zh" ? "。" : "") })
    ] }),
    n2 > 0 ? /* @__PURE__ */ a3("div", { class: "compare-controls", children: [
      /* @__PURE__ */ a3("strong", { children: l3 === "zh" ? n2 + " 项不同" : n2 + (n2 === 1 ? " difference" : " differences") }),
      /* @__PURE__ */ a3("label", { class: "choice", children: [
        /* @__PURE__ */ a3(
          "input",
          {
            type: "checkbox",
            checked: only,
            onChange: (e3) => showOnly(e3.currentTarget.checked)
          }
        ),
        t3("Changes only", "只看差异")
      ] })
    ] }) : /* @__PURE__ */ a3("p", { class: "hint", children: t3("All displayed fields match.", "两条记录显示的字段相同。") }),
    /* @__PURE__ */ a3(DataTable, { rows, lang: l3, diffOnly: only && n2 > 0 })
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

// src/batch.ts
function batchGroup(rows) {
  const { groups } = analyze(rows);
  return groups.length === 1 && groups[0].count === rows.length ? groups[0] : null;
}
function numberField(value) {
  return value.trim().normalize("NFKC");
}
function hourlyRate(value) {
  const raw = numberField(value);
  if (!raw) return null;
  if (!/^(?:\d+(?:\.\d{0,4})?|\.\d{1,4})$/.test(raw) || Number(raw) > 1e5) return void 0;
  return Number(raw);
}
function projectBatch(group, mode, value) {
  const raw = numberField(value);
  const valid = mode === "runs" ? /^\d+$/ : /^(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/;
  if (!valid.test(raw)) return null;
  const target = Number(raw);
  if (target <= 0 || target > 1e6) return null;
  const budgetMs = mode === "minutes" ? Math.round(target * 6e4) : null;
  const scenario = (unit) => {
    const runs = budgetMs === null ? target : Math.floor(budgetMs / unit);
    return { runs, ms: runs * unit };
  };
  return {
    budgetMs,
    samples: group.count,
    paceMs: group.medianMs,
    median: scenario(group.medianMs),
    fastest: scenario(group.fastestMs),
    slowest: scenario(group.slowestMs)
  };
}
function span(ms, lang) {
  const zh = lang === "zh";
  if (ms < 6e4) return ms / 1e3 + (zh ? " 秒" : " s");
  const seconds3 = Math.round(ms / 1e3);
  const part = (n2, unit) => n2 ? n2 + unit : "";
  return [
    part(Math.floor(seconds3 / 86400), zh ? " 天" : "d"),
    part(Math.floor(seconds3 / 3600) % 24, zh ? " 小时" : "h"),
    part(Math.floor(seconds3 / 60) % 60, zh ? " 分" : "m"),
    part(seconds3 % 60, zh ? " 秒" : "s")
  ].filter(Boolean).join(" ");
}
function quote(elapsed2, rate, unit) {
  const amount = BigInt(elapsed2 * 2) * BigInt(Math.round(rate * 1e4));
  const perCent = 7200000n * 100n;
  if (amount > 0n && amount < perCent) return "< " + unit + " 0.01";
  const cents = (amount + perCent / 2n) / perCent;
  return unit + " " + (cents / 100n).toLocaleString("en-US") + "." + String(cents % 100n).padStart(2, "0");
}
function describeBatch(plan, l3, rate, unit, demo) {
  const t3 = tr(l3);
  const runs = (n2) => n2.toLocaleString("en-US") + t3(n2 === 1 ? " run" : " runs", " 次");
  const total = (s3) => plan.budgetMs === null ? span(s3.ms, l3) : runs(s3.runs);
  const job = plan.budgetMs === null ? runs(plan.median.runs) : span(plan.budgetMs, l3);
  const basis = t3("Median of " + runs(plan.samples), runs(plan.samples) + "用时中位数") + " · " + plan.paceMs / 1e3 + t3(" s", " 秒");
  const estimate = total(plan.median);
  const fastest = total(plan.fastest);
  const slowest = total(plan.slowest);
  const used = plan.budgetMs === null ? "" : t3("Run time ", "执行 ") + span(plan.median.ms, l3) + " · " + t3("Left ", "剩余 ") + span(plan.budgetMs - plan.median.ms, l3);
  const cost = rate === null ? "" : quote(plan.median.ms, rate, unit);
  const note = t3(
    "One run at a time. Excludes queue time. Actual times may vary.",
    "按串行执行估算，不含排队。实际用时可能有差异。"
  ) + (rate === null ? "" : t3(
    " Cost covers planned execution only. Billing rules may differ.",
    "费用只计预计执行时间，实际计费规则可能不同。"
  ));
  const text2 = [
    t3("RenderSlip batch plan", "RenderSlip 批量计划") + (demo ? t3(" · Sample data", " · 示例数据") : ""),
    basis,
    job + " → " + estimate,
    t3("At fastest pace ", "按最快用时 ") + fastest,
    t3("At slowest pace ", "按最慢用时 ") + slowest,
    used,
    rate !== null ? t3("Estimated cost ", "预计费用 ") + cost + " · " + rate + " " + unit + t3("/h", "/小时") : "",
    note
  ].filter(Boolean).join("\n");
  return { basis, job, estimate, fastest, slowest, used, cost, note, text: text2 };
}

// src/BatchPlan.tsx
function BatchPlan({ rows, lang, demo = false }) {
  const group = batchGroup(rows);
  return group && /* @__PURE__ */ a3(Planner, { group, lang, demo });
}
function Planner({ group, lang: l3, demo }) {
  const t3 = tr(l3);
  const id = j2();
  const [mode, choose] = s2("runs");
  const [targets, update] = s2({ runs: "10", minutes: "60" });
  const [unit, select] = s2(l3 === "zh" ? "CNY" : "USD");
  const [prices, setPrices] = s2({ CNY: "", USD: "" });
  const rate = hourlyRate(prices[unit]);
  const plan = projectBatch(group, mode, targets[mode]);
  const result2 = plan && describeBatch(plan, l3, rate ?? null, unit, demo);
  const text2 = rate !== void 0 && result2 ? result2.text : "";
  const [copied, feedback] = s2("");
  const revision = _2(0);
  d2(() => {
    feedback("");
    return () => {
      revision.current++;
    };
  }, [text2, unit]);
  const copy = async () => {
    if (!text2) return;
    const request = ++revision.current;
    try {
      await navigator.clipboard.writeText(text2);
      if (request === revision.current) feedback("copied");
    } catch {
      if (request === revision.current) feedback("manual");
    }
  };
  const byRuns = mode === "runs";
  return /* @__PURE__ */ a3("details", { class: "batch-plan", children: [
    /* @__PURE__ */ a3("summary", { children: [
      /* @__PURE__ */ a3("span", { class: "batch-name", children: [
        /* @__PURE__ */ a3(Icon, { name: "timer", size: 15 }),
        t3("Batch planner", "批量计划")
      ] }),
      result2 && /* @__PURE__ */ a3("span", { "aria-hidden": "true", class: "batch-teaser", children: [
        result2.job,
        " ≈ ",
        result2.estimate
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "batch-body", children: [
      /* @__PURE__ */ a3("div", { class: "batch-controls", children: [
        /* @__PURE__ */ a3("div", { class: "batch-modes", role: "group", "aria-label": t3("Plan by", "估算方式"), children: [
          /* @__PURE__ */ a3("button", { type: "button", "aria-pressed": byRuns, onClick: () => choose("runs"), children: t3("Run count", "按次数") }),
          /* @__PURE__ */ a3("button", { type: "button", "aria-pressed": !byRuns, onClick: () => choose("minutes"), children: t3("Time limit", "按时间") })
        ] }),
        /* @__PURE__ */ a3("label", { class: "batch-field", children: [
          byRuns ? t3("Runs to plan", "任务数") : t3("Minutes available", "可用时间（分钟）"),
          /* @__PURE__ */ a3(
            "input",
            {
              type: "text",
              inputMode: byRuns ? "numeric" : "decimal",
              autoComplete: "off",
              spellcheck: false,
              value: targets[mode],
              "aria-invalid": !plan,
              "aria-describedby": plan ? void 0 : id + "-target",
              onInput: (e3) => update({ ...targets, [mode]: e3.currentTarget.value })
            }
          )
        ] }),
        !plan && /* @__PURE__ */ a3("p", { class: "batch-error", id: id + "-target", children: byRuns ? t3("Enter 1 to 1,000,000 whole runs.", "请输入 1 到 1,000,000 之间的整数。") : t3(
          "Enter 0.001 to 1,000,000 minutes, up to 3 decimals.",
          "请输入 0.001 至 1,000,000 分钟，最多三位小数。"
        ) }),
        /* @__PURE__ */ a3("label", { class: "batch-field", for: id + "-rate", children: t3("Hourly rate (optional)", "每小时单价（可选）") }),
        /* @__PURE__ */ a3("div", { class: "batch-price", children: [
          /* @__PURE__ */ a3(
            "select",
            {
              value: unit,
              "aria-label": t3("Currency", "币种"),
              onChange: (e3) => select(e3.currentTarget.value),
              children: [
                /* @__PURE__ */ a3("option", { value: "CNY", children: "CNY" }),
                /* @__PURE__ */ a3("option", { value: "USD", children: "USD" })
              ]
            }
          ),
          /* @__PURE__ */ a3(
            "input",
            {
              type: "text",
              id: id + "-rate",
              inputMode: "decimal",
              autoComplete: "off",
              spellcheck: false,
              placeholder: "—",
              value: prices[unit],
              "aria-invalid": rate === void 0,
              "aria-describedby": rate === void 0 ? id + "-price" : void 0,
              onInput: (e3) => setPrices({ ...prices, [unit]: e3.currentTarget.value })
            }
          )
        ] }),
        rate === void 0 && /* @__PURE__ */ a3("p", { class: "batch-error", id: id + "-price", children: t3(
          "Use 0 to 100,000 with up to 4 decimals, or leave blank.",
          "请输入 0 至 100,000，最多四位小数，也可留空。"
        ) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "batch-results", role: "status", "aria-atomic": "true", children: plan && result2 && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("p", { class: "batch-basis", children: result2.basis }),
        /* @__PURE__ */ a3("div", { class: "batch-primary", children: [
          /* @__PURE__ */ a3("span", { children: byRuns ? t3("Estimated time", "预计用时") : t3("Full runs", "预计可完成") }),
          /* @__PURE__ */ a3("strong", { class: "batch-estimate", children: result2.estimate })
        ] }),
        plan.budgetMs !== null && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "batch-usage", "aria-hidden": "true", children: /* @__PURE__ */ a3("span", { style: { width: 100 * plan.median.ms / plan.budgetMs + "%" } }) }),
          /* @__PURE__ */ a3("p", { class: "batch-used", children: result2.used })
        ] }),
        /* @__PURE__ */ a3("dl", { class: "batch-stats", children: [
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("At fastest pace", "按最快用时") }),
            /* @__PURE__ */ a3("dd", { children: result2.fastest })
          ] }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("At slowest pace", "按最慢用时") }),
            /* @__PURE__ */ a3("dd", { children: result2.slowest })
          ] }),
          result2.cost && /* @__PURE__ */ a3("div", { class: "batch-quote", children: [
            /* @__PURE__ */ a3("dt", { children: t3("Estimated cost", "预计费用") }),
            /* @__PURE__ */ a3("dd", { children: result2.cost })
          ] })
        ] })
      ] }) })
    ] }),
    result2 && /* @__PURE__ */ a3("div", { class: "batch-footer", children: [
      /* @__PURE__ */ a3("p", { children: result2.note }),
      /* @__PURE__ */ a3("button", { type: "button", class: "batch-copy", disabled: !text2, onClick: copy, children: [
        /* @__PURE__ */ a3(Icon, { name: "copy", size: 15 }),
        t3("Copy plan", "复制计划")
      ] })
    ] }),
    /* @__PURE__ */ a3("div", { class: "announce", role: "status", children: [
      copied === "copied" && t3("Plan copied", "已复制计划"),
      copied === "manual" && t3("Select and copy the plan below.", "请选中下方计划并复制。")
    ] }),
    copied === "manual" && text2 && /* @__PURE__ */ a3(
      "textarea",
      {
        readOnly: true,
        spellcheck: false,
        class: "manual",
        "aria-label": t3("Batch plan", "批量计划内容"),
        value: text2,
        onFocus: (e3) => e3.currentTarget.select()
      }
    )
  ] });
}

// src/Preview.tsx
function Preview({
  children,
  canvas,
  stamp,
  lang
}) {
  const t3 = tr(lang);
  const trigger = _2(null);
  const modal = _2(null);
  const surface = _2(null);
  const [size2, setSize] = s2("");
  const [actual, scale2] = s2(null);
  d2(() => {
    const slot = surface.current;
    if (!slot) return;
    slot.scrollTo(
      actual ? slot.scrollWidth * actual.x - slot.clientWidth / 2 : 0,
      actual ? slot.scrollHeight * actual.y - slot.clientHeight / 2 : 0
    );
  }, [actual]);
  d2(() => {
    const src = canvas.current;
    setSize(src ? src.width + " × " + src.height : "");
    const dialog = modal.current;
    const slot = surface.current;
    return () => {
      if (dialog?.open) dialog.close();
      slot?.replaceChildren();
    };
  }, [stamp, lang, canvas]);
  function open() {
    const src = canvas.current, dialog = modal.current, slot = surface.current;
    if (!src || !slot || !dialog || dialog.open || !dialog.showModal) return;
    const copy = document.createElement("canvas");
    copy.width = src.width;
    copy.height = src.height;
    copy.setAttribute("role", "img");
    copy.setAttribute("aria-label", src.getAttribute("aria-label") || t3("Preview", "预览"));
    const ctx = copy.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(src, 0, 0);
    slot.replaceChildren(copy);
    scale2(null);
    trigger.current?.focus({ preventScroll: true });
    dialog.showModal();
    slot.scrollTo(0, 0);
  }
  const label2 = t3("Enlarge preview", "放大预览");
  return /* @__PURE__ */ a3(
    "div",
    {
      class: "art-preview",
      onClick: (e3) => {
        if (e3.target === canvas.current) open();
      },
      children: [
        children,
        /* @__PURE__ */ a3("div", { class: "art-caption", children: [
          /* @__PURE__ */ a3("span", { children: [
            "PNG ",
            /* @__PURE__ */ a3("span", { children: size2 })
          ] }),
          /* @__PURE__ */ a3("button", { class: "art-expand", type: "button", "aria-haspopup": "dialog", ref: trigger, onClick: open, children: [
            /* @__PURE__ */ a3(Icon, { name: "expand", size: 15 }),
            label2
          ] })
        ] }),
        /* @__PURE__ */ a3(
          "dialog",
          {
            class: "art-dialog",
            ref: modal,
            "aria-label": t3("Card preview", "票根大图"),
            onKeyDown: (e3) => e3.stopPropagation(),
            onClick: (e3) => {
              if (e3.target === e3.currentTarget) e3.currentTarget.close();
            },
            onClose: () => {
              if (!modal.current?.open) surface.current?.replaceChildren();
            },
            children: [
              /* @__PURE__ */ a3("div", { class: "art-header", children: [
                /* @__PURE__ */ a3("span", { children: "RenderSlip" }),
                /* @__PURE__ */ a3("button", { type: "button", onClick: () => scale2(actual ? null : { x: 0, y: 0 }), children: [
                  /* @__PURE__ */ a3(Icon, { name: actual ? "expand" : "search", size: 15 }),
                  actual ? t3("Fit", "适应窗口") : t3("Actual size", "原始尺寸")
                ] }),
                /* @__PURE__ */ a3(
                  "button",
                  {
                    class: "art-close",
                    type: "button",
                    "aria-label": t3("Close preview", "关闭预览"),
                    onClick: () => modal.current?.close(),
                    children: /* @__PURE__ */ a3(Icon, { name: "close", size: 18 })
                  }
                )
              ] }),
              /* @__PURE__ */ a3(
                "div",
                {
                  class: "art-surface" + (actual ? " actual" : ""),
                  ref: surface,
                  onClick: (e3) => {
                    if (!(e3.target instanceof HTMLCanvasElement)) return;
                    const rect = e3.target.getBoundingClientRect();
                    scale2(
                      actual ? null : {
                        x: (e3.clientX - rect.left) / rect.width,
                        y: (e3.clientY - rect.top) / rect.height
                      }
                    );
                    e3.currentTarget.focus({ preventScroll: true });
                  },
                  tabIndex: 0,
                  role: "region",
                  "aria-label": t3(
                    "Preview, use the arrows to scroll at actual size",
                    "票根预览，原始尺寸下可用方向键滚动"
                  )
                }
              )
            ]
          }
        )
      ]
    }
  );
}

// src/shareText.ts
function markdown(input, lang, demo = false) {
  if (!input.length || input.length > 2) throw Error("Expected one or two receipts");
  const rows = input.map(clean);
  if (!rows.every(canShare)) throw Error("Nothing to share");
  const t3 = tr(lang);
  const pair = rows.length === 2;
  const label2 = demo ? t3("Sample data", "示例数据") : t3("Self-reported", "用户自报");
  const field = t3("Field", "字段");
  const lines = [
    "**RenderSlip · ComfyUI** · " + label2,
    "",
    pair ? "| " + field + " | A | B |" : "| " + field + " | " + t3("Value", "数值") + " |",
    pair ? "| --- | --- | --- |" : "| --- | --- |"
  ];
  const add = (name, value) => {
    const cells = rows.map(value);
    if (cells.some(Boolean))
      lines.push("| " + [name, ...cells.map((s3) => s3 || "—")].join(" | ") + " |");
  };
  const seconds3 = (r3) => r3.ms / 1e3 + t3(" s", " 秒");
  add(t3("Status", "状态"), (r3) => result(r3, lang));
  add(t3("Elapsed", "执行用时"), (r3) => isTimed(r3) ? seconds3(r3) : "");
  add(t3("Until stopped", "停止前用时"), (r3) => isFailed(r3) && r3.ms ? seconds3(r3) : "");
  add(
    t3("Model", "模型"),
    (r3) => [modelLabel(r3, lang), r3.task !== "other" && inputLabel(r3, lang)].filter(Boolean).join(" · ")
  );
  add(t3("Device", "设备"), (r3) => gpuLabel(r3, lang));
  add(t3("Settings", "参数"), (r3) => setting(r3, lang));
  if (rows.some((r3) => r3.files > 1)) add(t3("Saved files", "保存文件数"), (r3) => String(r3.files));
  add(t3("Cache hits", "缓存节点数"), (r3) => String(r3.cached));
  add(
    t3("Output", "输出依据"),
    (r3) => isTimed(r3) ? originLabel(r3, lang) + (r3.confirmed ? t3(" · Checked", " · 已核对") : "") : ""
  );
  const difference2 = delta(rows, lang);
  if (difference2)
    lines.push("", difference2 + t3(". Settings and cache may differ.", "。设置和缓存状态可能不同。"));
  const action = demo ? t3("Open sample", "查看示例") : pair ? t3("Open comparison", "查看对比") : t3("Open receipt", "查看票根");
  lines.push("", "[" + action + "](" + linkFor(rows, lang, demo) + ")");
  return lines.join("\n");
}

// src/Share.tsx
function save(blob, name) {
  const a4 = document.createElement("a");
  const url = URL.createObjectURL(blob);
  a4.href = url;
  a4.download = name;
  try {
    document.body.append(a4);
    a4.click();
  } finally {
    a4.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3e4);
  }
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
  const [feedback, setFeedback] = s2(null);
  const request = _2(0);
  const canvasRef = _2(null);
  const rows = A2(
    () => input.map((r3) => redact(r3, hide && !demo)),
    [input[0], input[1], demo, hide]
  );
  const row = rows[0];
  const link = linkFor(rows, l3, demo);
  const appURL = !demo && rows.length === 1 ? platformURL(row, l3) : null;
  const name = demo ? "renderslip-demo" : rows.length === 2 ? "renderslip-compare" : "renderslip-run";
  const begin = () => {
    const id = ++request.current;
    setFeedback(null);
    return () => request.current === id;
  };
  d2(() => {
    setFeedback(null);
    return () => {
      request.current++;
    };
  }, [link]);
  y2(() => {
    if (feedback && !feedback.manual) {
      const timer = setTimeout(
        () => setFeedback((active) => active === feedback ? null : active),
        4500
      );
      return () => clearTimeout(timer);
    }
  }, [feedback]);
  const copy = async (value) => {
    const current = begin();
    try {
      await navigator.clipboard.writeText(value);
      if (current()) setFeedback({ message: t3("Copied to clipboard", "已复制到剪贴板") });
    } catch {
      if (current())
        setFeedback({
          message: t3("Select and copy the text below.", "请选中下方文字复制。"),
          manual: value
        });
    }
  };
  const image = async (copyToClipboard) => {
    const current = begin();
    const canvas = canvasRef.current;
    try {
      if (!canvas) throw Error("No preview");
      const png = previewPNG(canvas, current);
      if (copyToClipboard) {
        void png.catch(() => {
        });
        await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
        if (current()) setFeedback({ message: t3("Image copied", "图片已复制") });
      } else {
        const blob = await png;
        if (current()) save(blob, name + ".png");
      }
    } catch {
      if (current())
        setFeedback({
          message: copyToClipboard ? t3(
            "Image copy unavailable. Choose Save PNG instead.",
            "无法复制图片，请点「保存图片」。"
          ) : t3("Could not save the image. Try Copy link.", "图片保存失败，请试试复制链接。")
        });
    }
  };
  const downloadJSON = (platform) => {
    begin();
    const body = platform ? JSON.stringify(toPlatform(row), null, 2) : receiptJSON(rows);
    try {
      save(
        new Blob([body], { type: "application/json" }),
        (platform ? "renderslip-v1" : name) + ".json"
      );
    } catch {
      setFeedback({
        message: t3("Download unavailable. Copy the JSON below.", "暂时无法下载，请复制下方 JSON。"),
        manual: body
      });
    }
  };
  const nativeShare = async () => {
    const current = begin();
    try {
      await navigator.share({ title: "RenderSlip", url: link });
    } catch (err) {
      if (current() && !(err instanceof Error && err.name === "AbortError"))
        setFeedback({
          message: t3("Sharing unavailable. Try Copy link.", "系统分享不可用，请试试复制链接。")
        });
    }
  };
  const hasDevice = input.some((r3) => r3.device !== "hidden");
  return /* @__PURE__ */ a3("section", { class: "share", children: [
    /* @__PURE__ */ a3("div", { class: "card-preview", children: [
      /* @__PURE__ */ a3(Preview, { lang: l3, canvas: canvasRef, stamp: link, children: /* @__PURE__ */ a3(Card, { rows, lang: l3, demo, canvasRef }) }),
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
        /* @__PURE__ */ a3(
          "input",
          {
            type: "checkbox",
            checked: hide,
            onChange: (e3) => {
              begin();
              onHide(e3.currentTarget.checked);
            }
          }
        ),
        t3("Hide device and memory", "隐藏设备和内存")
      ] }),
      !site2 && /* @__PURE__ */ a3("p", { class: "hint", children: demo ? t3("Example data. The QR code opens this demo.", "仅为演示，扫码也会打开示例。") : t3(
        "The QR code and link include all fields below. They contain no prompt, file name, seed or media.",
        "二维码和链接包含下方全部字段，无提示词、文件名、种子或媒体。"
      ) }),
      /* @__PURE__ */ a3("div", { class: "actions share-main", children: [
        /* @__PURE__ */ a3("button", { class: "primary", onClick: () => copy(link), children: [
          /* @__PURE__ */ a3(Icon, { name: "link" }),
          t3("Copy link", "复制链接")
        ] }),
        /* @__PURE__ */ a3("button", { onClick: () => image(false), children: [
          /* @__PURE__ */ a3(Icon, { name: "download" }),
          t3("Save PNG", "保存图片")
        ] }),
        /* @__PURE__ */ a3("button", { class: "soft", onClick: () => image(true), children: [
          /* @__PURE__ */ a3(Icon, { name: "image" }),
          t3("Copy image", "复制图片")
        ] }),
        /* @__PURE__ */ a3(
          "button",
          {
            class: "soft",
            "aria-label": t3("Copy Markdown", "复制 Markdown"),
            title: t3("Copy Markdown", "复制 Markdown"),
            onClick: () => copy(markdown(rows, l3, demo)),
            children: [
              /* @__PURE__ */ a3(Icon, { name: "copy" }),
              "Markdown"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ a3("details", { class: "share-more", children: [
        /* @__PURE__ */ a3("summary", { children: t3("More formats", "更多格式") }),
        /* @__PURE__ */ a3("div", { class: "actions", children: [
          /* @__PURE__ */ a3("button", { class: "soft", onClick: () => copy(clipboardText(rows, l3, demo)), children: [
            /* @__PURE__ */ a3(Icon, { name: "copy" }),
            t3("Copy text", "复制文案")
          ] }),
          !demo && /* @__PURE__ */ a3("button", { class: "soft", onClick: () => downloadJSON(false), children: [
            /* @__PURE__ */ a3(Icon, { name: "code" }),
            "JSON"
          ] }),
          typeof navigator.share === "function" && /* @__PURE__ */ a3("button", { class: "soft", onClick: nativeShare, children: [
            /* @__PURE__ */ a3(Icon, { name: "export" }),
            t3("Share…", "系统分享")
          ] })
        ] }),
        appURL && /* @__PURE__ */ a3("button", { class: "soft offline", onClick: () => downloadJSON(true), children: [
          /* @__PURE__ */ a3(Icon, { name: "download", size: 15 }),
          t3("Offline app JSON", "离线版专用 JSON")
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "announce", role: "status", "aria-atomic": "true", children: feedback?.message }),
      feedback?.manual && /* @__PURE__ */ a3(
        "textarea",
        {
          class: "manual",
          "aria-label": t3("Copy manually", "手动复制"),
          readOnly: true,
          spellcheck: false,
          value: feedback.manual,
          onFocus: (e3) => e3.currentTarget.select()
        }
      ),
      appURL && /* @__PURE__ */ a3("a", { class: "link-button", ...external(appURL), children: [
        t3("Open in RenderSlip", "在 RenderSlip 中打开"),
        /* @__PURE__ */ a3(Icon, { name: "external", size: 15 })
      ] }),
      !appURL && !demo && !site2 && rows.length === 1 && isSample(row) && row.kind === "video" && /* @__PURE__ */ a3("p", { class: "hint", children: row.family === "wan" || row.family === "wan21" ? t3(
        "For Wan, the main app supports 2.2. Check the model version before transferring.",
        "主站的 Wan 系列仅支持 2.2。请先核对模型版本，当前票根可独立分享。"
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

// src/overview.ts
var lanes = ["sampled", "exported", "cached", "stopped", "review"];
function lane(row) {
  if (isSample(row)) return "sampled";
  if (row.status === "exported") return "exported";
  if (row.status === "cached") return "cached";
  return isFailed(row) ? "stopped" : "review";
}
function laneTitle(kind, lang) {
  const t3 = tr(lang);
  const names = {
    sampled: t3("Sampled", "含采样"),
    exported: t3("Processed", "仅处理"),
    cached: t3("Cached", "复用缓存"),
    stopped: t3("Stopped", "异常或中断"),
    review: t3("Unclear", "待核对")
  };
  return names[kind];
}
function summarize(rows) {
  const counts = { sampled: 0, exported: 0, cached: 0, stopped: 0, review: 0 };
  let sampleMs = 0, exportMs = 0, stoppedMs = 0, checked = 0, peak = 0;
  for (const raw of rows) {
    const r3 = clean(raw), kind = lane(r3);
    counts[kind]++;
    if (kind === "sampled") {
      sampleMs += r3.ms;
      if (r3.confirmed) checked++;
      peak = Math.max(peak, r3.ms);
    } else if (kind === "exported") exportMs += r3.ms;
    else if (kind === "stopped") stoppedMs += r3.ms;
  }
  return { counts, checked, sampleMs, exportMs, stoppedMs, peak };
}
var seconds2 = (ms, l3) => Number((ms / 1e3).toFixed(4)) + tr(l3)(" s", " 秒");
function barHeight(r3, peak) {
  return isSample(r3) && peak > 0 ? Math.max(4, Math.min(100, Math.round(100 * r3.ms / peak))) : 0;
}

// src/report.ts
function esc(s3) {
  return s3.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function makeReport(input, lang, hide, demo = false) {
  if (input.length < 1 || input.length > limit) throw Error("Choose 1–30 receipts");
  const raw = input.map(clean);
  const rows = raw.map((r3) => redact(r3, hide));
  const t3 = tr(lang);
  const totals2 = summarize(rows);
  const stats = analyze(raw);
  const title = t3("Session report", "运行报告");
  const badge = demo ? t3("Sample data", "演示数据") : t3("Self-reported", "用户自报");
  const sec = (ms) => seconds2(ms, lang);
  const settings = (r3) => {
    const fields = [
      modelLabel(r3, lang),
      r3.kind === "video" ? inputLabel(r3, lang) : r3.kind === "image" ? t3("Image", "图片") : "",
      setting(r3, lang)
    ];
    if (r3.kind === "video" && r3.frames && r3.duration) fields.push(r3.frames + t3(" frames", " 帧"));
    if (r3.kind === "video" && r3.fps) fields.push(r3.fps + t3(" fps", " 帧/秒"));
    if (r3.files > 1) fields.push(r3.files + t3(" files (whole batch)", " 个文件（整批）"));
    if (!hide) {
      fields.push(gpuLabel(r3, lang));
      if (r3.ram) fields.push(t3("RAM ", "内存 ") + r3.ram + " GB");
    }
    return esc(fields.filter((v3) => v3 && v3 !== "—").join(" · "));
  };
  const counts = lanes.filter((k2) => totals2.counts[k2]).map((k2) => `<li><i class="${k2}"></i>${laneTitle(k2, lang)} <b>${totals2.counts[k2]}</b></li>`).join("");
  const groups = stats.groups.map((g3, i3) => {
    const r3 = rows[g3.indices[0]];
    const points = g3.indices.slice().reverse().map((index) => {
      const sample = rows[index];
      const w2 = Math.max(1, Math.round(1e3 * sample.ms / g3.slowestMs) / 10);
      return `<li><span>#${rows.length - index}</span><span class="track"><i style="width:${w2}%"></i></span><b>${sec(sample.ms)}</b></li>`;
    }).join("");
    const meta = [
      originLabel(r3, lang),
      r3.confirmed ? t3("Output checked", "已核对输出") : "",
      r3.samplers + t3(" samplers", " 个采样器"),
      r3.cached + t3(" cached nodes", " 个缓存节点")
    ].filter(Boolean).join(" · ");
    return `<section class="group">
    <header><h3>${t3("Group", "组")} ${i3 + 1}</h3><span>${g3.count} ${t3("runs", "次")}</span></header>
    <p class="settings">${settings(r3)}</p><p>${esc(meta)}</p>
    <div class="stats"><strong>${t3("Median", "中位数")} ${sec(g3.medianMs)}</strong><span>${t3("Range", "范围")} ${sec(g3.fastestMs)} – ${sec(g3.slowestMs)}</span></div>
    <ol>${points}</ol>
    </section>`;
  }).join("");
  const groupByIndex = /* @__PURE__ */ new Map();
  stats.groups.forEach((group, n2) => group.indices.forEach((i3) => groupByIndex.set(i3, n2 + 1)));
  const lines = rows.slice().reverse().map((r3, i3) => {
    const group = groupByIndex.get(rows.length - 1 - i3);
    const ms = isTimed(r3) ? sec(r3.ms) : isFailed(r3) && r3.ms ? t3("Stopped at ", "停止于 ") + sec(r3.ms) : "—";
    const provenance = [
      originLabel(r3, lang),
      r3.confirmed ? t3("Checked", "已核对") : "",
      r3.cached + t3(" cached", " 个缓存节点"),
      group ? t3("Group ", "组 ") + group : ""
    ].filter(Boolean);
    return `<tr><td>${i3 + 1}</td><td><i class="${lane(r3)}"></i>${esc(result(r3, lang))}</td><td>${settings(r3)}<small>${esc(provenance.join(" · "))}</small></td><td>${ms}</td></tr>`;
  }).join("");
  const privacy = hide ? t3(
    "Hardware hidden. Groups were formed before masking.",
    "设备和内存已隐藏，分组在隐藏之前完成。"
  ) : t3("Device labels reflect the recorded hardware.", "设备标签来自记录。");
  return `<!doctype html>
<html lang="${lang === "zh" ? "zh-CN" : "en"}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>RenderSlip · ${title} · ${badge}</title><style>${sheet}</style></head><body>
<main>
<div class="cover"><header><b><i class="mark"></i>RenderSlip</b><span>ComfyUI &nbsp;/&nbsp; ${badge}</span></header>
<h1>${title}</h1>
<div class="sum"><div><span>${t3("Total runs", "运行次数")}</span><strong>${rows.length}</strong></div>
<div><span>${t3("Total sampling run time", "含采样任务总用时")}</span><strong>${totals2.counts.sampled ? sec(totals2.sampleMs) : "—"}</strong></div></div>
</div><ul>${counts}</ul>
<p>${t3("Total time only adds runs with fresh sampling. Processing, cached, stopped and uncertain records are separate.", "仅累加实际发生采样的任务用时。仅处理、复用缓存、停止和待核对的记录单独列出。")}</p>
${groups ? `<h2>${t3("Repeat groups", "同条件复测")}</h2><p>${t3("Within each group, bars start at zero and end at the slowest observed time. Compare numbers across groups.", "每组从零开始，以本组最慢一次为满刻度。跨组请看数值。")}</p>${groups}` : `<p>${t3("No matched repeat groups.", "没有满足条件的复测组。")}</p>`}
<h2>${t3("Every run, oldest first", "逐条记录，从早到晚")}</h2>
<table><thead><tr><th>#</th><th>${t3("Result", "状态")}</th><th>${t3("Recorded settings", "记录条件")}</th><th>${t3("Time", "用时")}</th></tr></thead><tbody>${lines}</tbody></table>
<footer>${privacy} ${t3("Matching fields do not establish identical workflows. Times exclude queue wait and can include loading and saving.", "字段相同不代表工作流完全相同。计时不含排队，可能包含加载和保存。")}
${demo ? t3("All numbers are illustrative.", "数值只作演示。") : ""}</footer></main></body></html>`;
}
var sheet = `
*{box-sizing:border-box}
body{margin:0;background:#edf2f4;color:#152c38;font:15px/1.55 'Segoe UI',Arial,'Microsoft YaHei',sans-serif;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
main{max-width:930px;margin:4vw auto;background:white;padding:clamp(16px,5vw,62px);border-radius:18px}
.cover{padding:clamp(15px,4vw,38px);background:#122b38;color:#fff;border-radius:14px;border-bottom:4px solid #ff8147}
header,.stats,ul,.sum{display:flex;align-items:center;gap:10px 22px;flex-wrap:wrap}
header,.stats{justify-content:space-between}
header>b{font-size:21px;letter-spacing:-.7px}header>span{font-size:13px}
h1{font-size:clamp(32px,6vw,52px);line-height:1.08;letter-spacing:-.045em;margin:.75em 0 .55em}
h2{font-size:22px;line-height:1.2;margin:34px 0 10px}h3,p{margin:0}
p,small,footer,.stats span{color:#485e6b;font-size:14px}small{display:block;font-size:12px;margin-top:3px}
ul{list-style:none;padding:0;margin:21px 0 12px;gap:8px 20px}
ul li{white-space:nowrap}ul b{margin-left:4px}
i{display:inline-block;background:#637b89;vertical-align:middle;width:9px;height:9px;border-radius:3px;margin:0 7px 2px 0}
.mark{height:19px;width:16px;background:#ff8147}.sampled{background:#0c786d}.exported{background:#446cb2}.stopped{background:#bc4027}.review{background:#b06d19}
.sum{gap:10px 40px}.sum strong{display:block;font-size:clamp(23px,4vw,34px);line-height:1.25}.sum span{color:#ccdae0;font-size:13px}
.group{margin:16px 0 0;border-top:2px solid #1b3949;padding:14px 0;break-inside:avoid}
.group header{font-size:14px;margin-bottom:5px}.settings{font-weight:600;color:#193643}
.stats{margin:14px 0}.stats strong{font-size:19px;color:#ac3b10}
ol{list-style:none;padding:0}ol li{display:grid;align-items:center;grid-template-columns:32px minmax(28px,1fr) minmax(79px,auto);gap:9px;font-size:13px;line-height:1.9}
.track,.track i{display:block;height:8px;background:#e6edf0;border-radius:2px;margin:0}.track i{background:#12796f}ol b{text-align:right}
table{width:100%;border-collapse:collapse;border-top:2px solid #152c38;margin:16px 0 0;font-size:14px;text-align:left}
td,th{padding:12px 7px;border-bottom:1px solid #d3dde3;vertical-align:top}tr{break-inside:avoid}
td:last-child,th:last-child{text-align:right;font-weight:600}td:first-child,th{color:#4d6370}
footer{border-top:1px dashed #9eb0bb;margin-top:24px;padding:20px 0 0}
@media(max-width:600px){main{margin:0;border-radius:0}header>span{font-size:12px}.sum{gap:12px 20px}
table,tbody{display:block}thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
tr{display:grid;grid-template-columns:21px 1fr 35%;gap:3px 7px;padding:11px 0;border-bottom:1px solid #d3dde3}td{padding:0;border:0}td:nth-child(3){grid-area:2/2/3/4}td:last-child{grid-area:1/3}}
@media print{body,main{margin:0;padding:0;background:white;font-size:11pt}.cover,.track,.track i,i{print-color-adjust:exact;-webkit-print-color-adjust:exact}.cover{border:2px solid #152c38}h2,h3{break-after:avoid}td,th{padding:6px}.group{break-inside:auto}ol li{break-inside:avoid}}
`;

// src/RunStrip.tsx
function RunStrip({
  rows,
  lang: l3,
  onSelect
}) {
  const t3 = tr(l3);
  const [key, inspect2] = s2(null);
  const chosen = rows.some((e3) => e3.key === key);
  d2(() => {
    if (!chosen && key !== null) inspect2(null);
  }, [chosen, key]);
  if (rows.length < 2) return null;
  const sorted = rows.slice().reverse();
  const total = summarize(sorted.map((e3) => e3.slip));
  const mark = chosen ? sorted.findIndex((e3) => e3.key === key) : sorted.length - 1;
  const selected = sorted[mark];
  const caption = (entry, n2) => {
    const r3 = entry.slip;
    return [
      "#" + (n2 + 1),
      modelLabel(r3, l3),
      result(r3, l3),
      lane(r3) === "sampled" || r3.status === "exported" || isFailed(r3) && r3.ms ? duration(r3.ms, l3) : ""
    ].filter(Boolean).join(" · ");
  };
  const label2 = caption(selected, mark);
  return /* @__PURE__ */ a3("section", { class: "run-strip", "aria-label": t3("Run timeline", "运行时间线"), children: [
    /* @__PURE__ */ a3("header", { children: [
      /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("span", { children: t3("Total sampling run time", "含采样任务累计用时") }),
        /* @__PURE__ */ a3("strong", { children: total.sampleMs ? duration(total.sampleMs, l3) : "—" })
      ] }),
      /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("span", { children: t3("Sampled", "含采样") }),
        /* @__PURE__ */ a3("strong", { children: [
          total.counts.sampled,
          /* @__PURE__ */ a3("small", { children: [
            " / ",
            sorted.length
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a3(
      "div",
      {
        class: "strip-track",
        role: "group",
        "aria-label": t3("Open a run, earliest first", "打开记录，从早到晚"),
        children: sorted.map((entry, i3) => {
          const r3 = entry.slip;
          const step = lane(r3);
          return /* @__PURE__ */ a3(
            "button",
            {
              class: "strip-bar " + step,
              type: "button",
              title: caption(entry, i3),
              tabIndex: i3 === mark ? 0 : -1,
              "aria-label": caption(entry, i3),
              "data-mark": i3 === mark ? "on" : void 0,
              onFocus: () => inspect2(entry.key),
              onPointerMove: (e3) => {
                if (e3.pointerType === "mouse" && !e3.currentTarget.parentElement?.matches(":focus-within"))
                  inspect2(entry.key);
              },
              onClick: () => onSelect(entry),
              onKeyDown: (e3) => {
                const next = e3.key === "ArrowRight" ? Math.min(i3 + 1, sorted.length - 1) : e3.key === "ArrowLeft" ? Math.max(i3 - 1, 0) : e3.key === "Home" ? 0 : e3.key === "End" ? sorted.length - 1 : null;
                if (next === null) return;
                e3.preventDefault();
                e3.stopPropagation();
                const el = e3.currentTarget.parentElement?.children[next];
                el?.focus();
              },
              children: /* @__PURE__ */ a3(
                "i",
                {
                  style: step === "sampled" ? { height: barHeight(r3, total.peak) + "%" } : void 0
                }
              )
            },
            entry.key
          );
        })
      }
    ),
    /* @__PURE__ */ a3(
      "button",
      {
        class: "strip-focus",
        title: timeText(selected.slip, l3),
        onClick: () => onSelect(selected),
        children: [
          /* @__PURE__ */ a3("span", { children: label2 }),
          /* @__PURE__ */ a3(Icon, { name: "next", size: 14 })
        ]
      }
    ),
    /* @__PURE__ */ a3("div", { class: "strip-keys", children: lanes.filter((k2) => total.counts[k2]).map((k2) => /* @__PURE__ */ a3("span", { class: k2, children: [
      /* @__PURE__ */ a3("i", {}),
      laneTitle(k2, l3),
      " ",
      total.counts[k2]
    ] }, k2)) }),
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "Only sampling times set bar height. Oldest on the left.",
      "柱高只表示含采样的任务用时，从左到右按执行顺序排列。"
    ) })
  ] });
}
function SaveReport({
  rows,
  lang: l3,
  hidden,
  demo = false
}) {
  const t3 = tr(l3);
  const [error, failed] = s2(false);
  const perform = () => {
    try {
      save(
        new Blob([makeReport(rows, l3, hidden, demo)], { type: "text/html;charset=utf-8" }),
        demo ? "renderslip-example.html" : "renderslip-report.html"
      );
      failed(false);
    } catch {
      failed(true);
    }
  };
  return /* @__PURE__ */ a3("div", { class: "html-export", children: [
    /* @__PURE__ */ a3("button", { type: "button", class: "full", disabled: !rows.length, onClick: perform, children: [
      /* @__PURE__ */ a3(Icon, { name: "report" }),
      demo ? t3("Save sample report", "保存示例报告") : t3("Save HTML report", "保存 HTML 报告")
    ] }),
    /* @__PURE__ */ a3("p", { class: "hint", children: error ? t3("Report unavailable. Review the selection.", "报告生成失败，请检查所选记录。") : t3(
      "Print or read offline. Includes every selected record.",
      "包含全部已选记录，可离线阅读或打印。"
    ) })
  ] });
}
function FileReport({
  rows,
  lang,
  masked,
  mask,
  demo
}) {
  const t3 = tr(lang);
  return /* @__PURE__ */ a3("details", { class: "file-report", children: [
    /* @__PURE__ */ a3("summary", { children: [
      t3("Printable report", "导出可打印报告"),
      " · ",
      rows.length
    ] }),
    /* @__PURE__ */ a3("label", { class: "choice", children: [
      /* @__PURE__ */ a3("input", { type: "checkbox", checked: masked, onChange: (e3) => mask(e3.currentTarget.checked) }),
      t3("Hide hardware in report", "报告中隐藏硬件信息")
    ] }),
    /* @__PURE__ */ a3(SaveReport, { rows: rows.map((e3) => e3.slip), hidden: masked, lang, demo })
  ] });
}

// src/DuelCard.tsx
function DuelCard({ a: a4, b, lang: l3, hide, demo, report }) {
  const t3 = tr(l3);
  const canvas = _2(null);
  const revision = _2(0);
  const [error, fail] = s2(false);
  const [available, ready] = s2(false);
  d2(() => {
    fail(false);
    ready(!!canvas.current && paintComparison(canvas.current, a4, b, l3, hide, demo));
    return () => {
      revision.current++;
    };
  }, [report, hide, l3, demo]);
  const download = async () => {
    if (!available || !canvas.current) return;
    const epoch = ++revision.current;
    const current = () => epoch === revision.current;
    fail(false);
    try {
      const blob = await previewPNG(canvas.current, current);
      if (current())
        save(blob, demo ? "renderslip-comparison-sample.png" : "renderslip-comparison.png");
    } catch {
      if (current()) fail(true);
    }
  };
  return /* @__PURE__ */ a3("section", { class: "duel-card", "aria-label": t3("Comparison card", "对比图"), children: [
    /* @__PURE__ */ a3(Preview, { lang: l3, canvas, stamp: report || "", children: /* @__PURE__ */ a3(
      "canvas",
      {
        ref: canvas,
        role: "img",
        width: "1440",
        height: "900",
        "aria-label": t3(
          "Selected groups on the same time scale. Values shown in the comparison.",
          "与当前对比一致的两组复测图，共用时间刻度。"
        )
      }
    ) }),
    /* @__PURE__ */ a3("button", { class: "full", disabled: !available, onClick: download, type: "button", children: [
      /* @__PURE__ */ a3(Icon, { name: "download" }),
      demo ? t3("Save sample card", "保存示例对比图") : t3("Save comparison PNG", "保存对比图 PNG")
    ] }),
    /* @__PURE__ */ a3("p", { class: "hint", role: "status", children: error ? t3("Could not save this image. Try again.", "图片保存失败，请重试。") : hide ? t3(
      "Hardware hidden in both the card and Markdown.",
      "对比图和 Markdown 已隐藏设备和内存。"
    ) : t3("Device details included. No links or QR codes.", "图中含硬件信息，无链接或二维码。") })
  ] });
}

// src/Duel.tsx
function GroupMenu({
  s: s3,
  groups,
  side,
  lang,
  hide,
  choose
}) {
  const t3 = tr(lang);
  return /* @__PURE__ */ a3("label", { class: "duel-set duel-" + side, children: [
    /* @__PURE__ */ a3("span", { children: [
      /* @__PURE__ */ a3("b", { children: side }),
      side === "A" ? t3("Baseline", "基准") : t3("Comparison", "对照"),
      s3.source !== 0 && /* @__PURE__ */ a3("em", { children: t3("File ", "文件 ") + s3.source })
    ] }),
    /* @__PURE__ */ a3(
      "select",
      {
        "aria-label": t3("Group ", "复测组 ") + side,
        value: s3.ordinal,
        disabled: groups.length === 1,
        onChange: (e3) => choose(groups[e3.currentTarget.selectedIndex]),
        children: groups.map((g3) => {
          const r3 = g3.sample;
          const peers = groups.filter(
            ({ key, sample }) => key !== g3.key && sample.family === r3.family && sample.steps === r3.steps
          );
          const hint = !peers.length ? "" : !hide && peers.some((v3) => v3.sample.device !== r3.device || v3.sample.vram !== r3.vram) ? gpuLabel(r3, lang) : peers.some((v3) => size(v3.sample) !== size(r3)) ? size(r3) : peers.some((v3) => v3.sample.cached !== r3.cached) ? r3.cached + t3(" cache hits", " 个缓存节点") : seconds(g3.medianMs, lang);
          return /* @__PURE__ */ a3("option", { value: g3.ordinal, children: ["#" + g3.ordinal, modelLabel(r3, lang), r3.steps + t3(" steps", " 步"), hint].filter(Boolean).join(" · ") }, g3.ordinal);
        })
      }
    )
  ] });
}
function Rail({
  s: s3,
  side,
  low,
  high,
  lang
}) {
  const t3 = tr(lang);
  const x3 = (ms) => low === high ? 50 : 100 * (ms - low) / (high - low);
  const clusters = [];
  for (const ms of s3.times.slice().sort((a4, b) => a4 - b)) {
    const pct = x3(ms);
    const cluster = clusters.at(-1);
    if (!cluster || pct - cluster[0] >= 6) clusters.push([pct]);
    else cluster.push(pct);
  }
  const depth = Math.max(...clusters.map((cluster) => cluster.length));
  const stride = depth > 12 ? 6 : 11;
  const height = 24 + depth * stride;
  const dots = clusters.flatMap(
    (cluster) => cluster.map((pct, i3) => ({ pct, offset: (i3 - (cluster.length - 1) / 2) * stride }))
  );
  const times = s3.times.map((ms) => ms / 1e3).join(" · ");
  return /* @__PURE__ */ a3("div", { class: "duel-row duel-" + side, children: [
    /* @__PURE__ */ a3("div", { class: "duel-markhead", children: [
      /* @__PURE__ */ a3("b", { children: side }),
      /* @__PURE__ */ a3("strong", { class: "duel-value", children: seconds(s3.medianMs, lang) }),
      /* @__PURE__ */ a3("span", { children: [
        s3.count + t3(" runs", " 次"),
        " · ",
        interval(s3, lang)
      ] })
    ] }),
    /* @__PURE__ */ a3(
      "div",
      {
        class: "duel-rail",
        role: "img",
        style: { height },
        "aria-label": side + t3(" · seconds, oldest first · ", " · 每次用时（秒，从早到晚） · ") + times,
        children: [
          high !== low && /* @__PURE__ */ a3("div", { class: "duel-grid" }),
          /* @__PURE__ */ a3(
            "div",
            {
              class: "duel-span",
              style: { left: x3(s3.fastestMs) + "%", right: 100 - x3(s3.slowestMs) + "%" }
            }
          ),
          /* @__PURE__ */ a3("div", { class: "duel-med", style: { left: x3(s3.medianMs) + "%" } }),
          dots.map(({ pct, offset }, i3) => /* @__PURE__ */ a3("i", { style: { left: pct + "%", top: "calc(50% + " + offset + "px)" } }, i3))
        ]
      }
    )
  ] });
}
function Report({
  text: text2,
  lang,
  hide,
  onMask
}) {
  const t3 = tr(lang);
  const [notice, status] = s2("");
  const generation = _2(0);
  const manual = _2(null);
  const box = _2(null);
  d2(() => {
    status("");
    return () => {
      generation.current++;
    };
  }, [text2]);
  async function copy() {
    const token = ++generation.current;
    status("");
    try {
      await navigator.clipboard.writeText(text2);
      if (token === generation.current) status(t3("Comparison copied", "已复制对比报告"));
    } catch {
      if (token !== generation.current) return;
      status(t3("Copy the selected Markdown below.", "请手动复制下方已选中的 Markdown。"));
      if (manual.current) manual.current.open = true;
      box.current?.focus();
      box.current?.select();
    }
  }
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("div", { class: "duel-actions", children: [
      /* @__PURE__ */ a3("label", { class: "choice", children: [
        /* @__PURE__ */ a3("input", { type: "checkbox", checked: hide, onChange: (e3) => onMask(e3.currentTarget.checked) }),
        t3("Hide device and memory", "隐藏设备和内存")
      ] }),
      /* @__PURE__ */ a3("button", { class: "primary", type: "button", onClick: copy, children: [
        /* @__PURE__ */ a3(Icon, { name: "copy", size: 16 }),
        t3("Copy comparison", "复制对比报告")
      ] })
    ] }),
    /* @__PURE__ */ a3("p", { role: "status", class: "announce", children: notice }),
    /* @__PURE__ */ a3("details", { ref: manual, children: [
      /* @__PURE__ */ a3("summary", { children: t3("Markdown preview", "预览 Markdown") }),
      /* @__PURE__ */ a3(
        "textarea",
        {
          ref: box,
          class: "manual",
          "aria-label": t3("Comparison Markdown", "对比报告 Markdown"),
          readOnly: true,
          spellcheck: false,
          value: text2,
          onFocus: (e3) => e3.currentTarget.select()
        }
      )
    ] })
  ] });
}
function Duel({
  rows,
  peer,
  lang: l3,
  hidden: hide = false,
  demo = false,
  guide,
  onPrivacy
}) {
  const t3 = tr(l3);
  const [picks, setPicks] = s2();
  const local = seriesFor(rows, peer ? 1 : 0);
  const remote = peer ? seriesFor(peer, 2) : void 0;
  const picked = pickSeries(local, remote, picks);
  const aKey = picked?.a.key, bKey = picked?.b.key;
  d2(() => {
    if (aKey !== picks?.[0] || bKey !== picks?.[1]) setPicks(aKey && bKey ? [aKey, bKey] : void 0);
  }, [aKey, bKey]);
  if (!picked) {
    const source = remote ? local.length ? 2 : 1 : null;
    return /* @__PURE__ */ a3("p", { class: "hint duel-empty", role: "status", children: [
      source ? t3("File " + source + " has no repeat group.", "文件 " + source + " 中没有合格的复测组。") : t3("Choose two repeat groups.", "需要两组复测记录。"),
      " ",
      t3(
        "Each group needs at least two sampling runs with matching settings and visible hardware.",
        "每组至少需要两次记录条件一致的采样，且需保留设备信息。"
      )
    ] });
  }
  const { a: a4, b, left, right } = picked;
  const { fields, title, change, range, note, caution, report } = describeDuel(a4, b, l3, hide, demo);
  const changed = fields.filter((f4) => f4.changed);
  const low = Math.min(a4.fastestMs, b.fastestMs);
  const high = Math.max(a4.slowestMs, b.slowestMs);
  const swap = () => setPicks([b.key, a4.key]);
  return /* @__PURE__ */ a3($, { children: [
    /* @__PURE__ */ a3("section", { class: "duel", "aria-label": t3("Repeat group comparison", "两组复测对比"), children: [
      /* @__PURE__ */ a3("div", { class: "duel-picker", children: [
        /* @__PURE__ */ a3(
          GroupMenu,
          {
            s: a4,
            groups: left,
            side: "A",
            lang: l3,
            hide,
            choose: (s3) => s3.key === b.key ? swap() : setPicks([s3.key, b.key])
          }
        ),
        /* @__PURE__ */ a3(
          "button",
          {
            type: "button",
            class: "duel-swap",
            "aria-label": t3("Swap groups", "交换两组"),
            title: t3("Swap groups", "交换两组"),
            onClick: swap,
            children: /* @__PURE__ */ a3(Icon, { name: "swap", size: 18 })
          }
        ),
        /* @__PURE__ */ a3(
          GroupMenu,
          {
            s: b,
            groups: right,
            side: "B",
            lang: l3,
            hide,
            choose: (s3) => s3.key === a4.key ? swap() : setPicks([a4.key, s3.key])
          }
        )
      ] }),
      /* @__PURE__ */ a3("figure", { class: "duel-figure", children: [
        /* @__PURE__ */ a3("figcaption", { children: [
          /* @__PURE__ */ a3("strong", { children: t3("Execution time", "执行用时") }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("i", {}),
            " ",
            t3("Run", "每次用时"),
            " ",
            /* @__PURE__ */ a3("b", {}),
            " ",
            t3("Median", "中位数")
          ] })
        ] }),
        /* @__PURE__ */ a3(Rail, { s: a4, side: "A", lang: l3, low, high }),
        /* @__PURE__ */ a3(Rail, { s: b, side: "B", lang: l3, low, high }),
        /* @__PURE__ */ a3("div", { class: "duel-axis" + (low === high ? " flat" : ""), children: [
          /* @__PURE__ */ a3("span", { children: seconds(low, l3) }),
          high !== low && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("span", { children: seconds((low + high) / 2, l3) }),
            /* @__PURE__ */ a3("span", { children: seconds(high, l3) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "duel-finding", "aria-live": "polite", "aria-atomic": "true", children: [
        change && /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("span", { children: title }),
          /* @__PURE__ */ a3("strong", { class: "duel-change", children: change }),
          /* @__PURE__ */ a3("small", { children: range })
        ] }),
        /* @__PURE__ */ a3("p", { children: [
          note,
          " ",
          caution
        ] })
      ] }),
      changed.length > 0 && /* @__PURE__ */ a3("table", { class: "duel-fields", children: [
        /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
          /* @__PURE__ */ a3("th", { scope: "col", children: t3("Differences", "差异项") }),
          /* @__PURE__ */ a3("th", { scope: "col", children: "A" }),
          /* @__PURE__ */ a3("th", { scope: "col", children: "B" })
        ] }) }),
        /* @__PURE__ */ a3("tbody", { children: changed.map((f4) => /* @__PURE__ */ a3("tr", { children: [
          /* @__PURE__ */ a3("th", { scope: "row", children: f4.label }),
          /* @__PURE__ */ a3("td", { children: f4.a }),
          /* @__PURE__ */ a3("td", { children: f4.b })
        ] }, f4.label)) })
      ] }),
      fields.some((f4) => !f4.changed) && /* @__PURE__ */ a3("details", { children: [
        /* @__PURE__ */ a3("summary", { children: t3("Shared settings", "相同条件") }),
        /* @__PURE__ */ a3("dl", { class: "duel-shared", children: fields.filter((f4) => !f4.changed).map((f4) => /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: f4.label }),
          /* @__PURE__ */ a3("dd", { children: f4.a })
        ] }, f4.label)) })
      ] }),
      /* @__PURE__ */ a3("details", { children: [
        /* @__PURE__ */ a3("summary", { children: t3("Every run, oldest first", "每次用时，从早到晚") }),
        [a4, b].map((s3, i3) => /* @__PURE__ */ a3("div", { class: "duel-observations", children: [
          /* @__PURE__ */ a3("b", { children: (i3 ? "B" : "A") + " · " + seriesLabel(s3, l3) }),
          /* @__PURE__ */ a3("p", { children: s3.times.map((ms) => seconds(ms, l3)).join(" · ") })
        ] }, i3))
      ] }),
      /* @__PURE__ */ a3(Report, { lang: l3, text: report, hide, onMask: onPrivacy })
    ] }),
    /* @__PURE__ */ a3("div", { class: "duel-export", children: [
      /* @__PURE__ */ a3(DuelCard, { a: a4, b, lang: l3, hide, demo, report }),
      guide?.(hide)
    ] })
  ] });
}

// src/GroupLab.tsx
var exampleRuns = [261920, 264500, 251200, 273110, 268400].map((ms) => ({ ...demoA, ms }));
var exampleGroups = [
  ...exampleRuns,
  ...[381400, 391730, 373500, 388230, 397950].map((ms) => ({ ...demoA, steps: 30, ms }))
];
function GroupLab({
  rows,
  lang,
  hidden = false,
  onMask,
  peer,
  onPeer,
  demo = false,
  guide
}) {
  const t3 = tr(lang);
  const [opening, open] = s2(false);
  const [demoHidden, maskDemo] = s2(false);
  const [revision, reset] = s2(0);
  const target = _2(null);
  const groups = analyze(rows).groups.length;
  const paired = !!peer;
  const ready = groups > 0 && (paired || groups > 1);
  d2(() => {
    if (!revision && !opening) return;
    const el = target.current;
    if (!el) return;
    if (opening) el.querySelector(".import button")?.focus({ preventScroll: true });
    else el.querySelector(".duel-mount")?.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest" });
  }, [opening, revision]);
  function update(list2) {
    onPeer?.(list2);
    open(false);
    reset((n2) => n2 + 1);
  }
  return /* @__PURE__ */ a3(
    "div",
    {
      class: "group-lab" + (demo ? " sample-lab" : ""),
      ref: target,
      onKeyDown: (e3) => {
        if (e3.key === "Escape" && opening) {
          e3.stopPropagation();
          e3.preventDefault();
          open(false);
        }
      },
      children: [
        !demo && groups > 0 && onPeer && (ready || opening) && /* @__PURE__ */ a3("div", { class: "group-sources", children: [
          /* @__PURE__ */ a3("div", { class: "sources-top", children: [
            /* @__PURE__ */ a3("strong", { children: paired ? t3("Two sources", "两份记录") : t3("Group comparison", "复测组对比") }),
            /* @__PURE__ */ a3("button", { class: "mini", type: "button", "aria-expanded": opening, onClick: () => open(!opening), children: [
              /* @__PURE__ */ a3(Icon, { name: opening ? "close" : "folder", size: 15 }),
              opening ? t3("Cancel", "取消") : paired ? t3("Replace file 2", "更换文件 2") : t3("Add a second session", "添加第二份记录")
            ] })
          ] }),
          peer && /* @__PURE__ */ a3("div", { class: "sources-meta", children: [
            /* @__PURE__ */ a3("span", { children: [
              t3("File 1", "文件 1"),
              " · ",
              rows.length,
              t3(" runs", " 条")
            ] }),
            /* @__PURE__ */ a3("span", { children: [
              t3("File 2", "文件 2"),
              " · ",
              peer.length,
              t3(" runs", " 条")
            ] }),
            /* @__PURE__ */ a3("button", { class: "mini", onClick: () => update(), children: t3("Close file 2", "关闭文件 2") })
          ] }),
          opening && /* @__PURE__ */ a3(ImportReceipt, { lang, seriesOnly: true, onJournal: (list2) => update(list2) })
        ] }),
        !ready && /* @__PURE__ */ a3("div", { class: "group-suggest", children: [
          /* @__PURE__ */ a3(Icon, { name: "groups", size: 32 }),
          /* @__PURE__ */ a3("h3", { children: groups ? t3("Compare with a second group", "和另一组复测比一比") : t3("No repeat group yet", "还没有可对比的复测组") }),
          /* @__PURE__ */ a3("p", { class: "hint", children: groups ? t3(
            "Add another session or paste a group link. You can compare identical settings across files without mixing the measurements.",
            "添加另一份整组 JSON 或粘贴复测链接。两份记录单独分组，设置相同也能比较。"
          ) : t3(
            "Run twice with matching settings and a new seed. Save one output each time and keep the device in the session.",
            "保持设置不变，更换种子跑两次。每次保存单个文件，导出记录时保留设备信息。"
          ) }),
          groups === 1 && onPeer && !opening && /* @__PURE__ */ a3("button", { onClick: () => open(true), children: [
            /* @__PURE__ */ a3(Icon, { name: "compare" }),
            t3("Choose file or link", "选择文件或链接")
          ] })
        ] }),
        ready && /* @__PURE__ */ a3("div", { class: "duel-mount", tabIndex: -1, children: /* @__PURE__ */ a3(
          Duel,
          {
            rows,
            lang,
            peer,
            hidden: onMask ? hidden : demoHidden,
            onPrivacy: onMask ?? maskDemo,
            demo,
            guide
          }
        ) }, revision)
      ]
    }
  );
}

// src/repeatText.ts
function repeatMarkdown(rows, l3, hide) {
  const { groups } = analyze(rows);
  const group = groups[0];
  if (groups.length !== 1 || group.count !== rows.length) return null;
  const t3 = tr(l3);
  const r3 = redact(rows[0], hide);
  const unit = t3(" s", " 秒");
  const output = [
    size(r3),
    mediaLabel(r3, l3),
    r3.kind === "video" && r3.frames && r3.frames + t3(" frames", " 帧"),
    r3.kind === "video" && r3.fps && r3.fps + t3(" fps", " 帧/秒")
  ].filter(Boolean).join(" · ");
  const fields = [
    [t3("Model", "模型"), modelLabel(r3, l3) + (r3.task === "other" ? "" : " · " + inputLabel(r3, l3))],
    [t3("Output", "输出"), output],
    [
      t3("Device", "设备"),
      gpuLabel(r3, l3) + (r3.ram ? t3(" · System RAM ", " · 系统内存 ") + r3.ram + " GB" : "")
    ],
    [t3("Steps", "采样步数"), r3.steps],
    [t3("Samplers", "采样器数"), r3.samplers],
    [t3("Cache hits", "缓存节点数"), r3.cached],
    [
      t3("Source", "参数来源"),
      originLabel(r3, l3) + (r3.confirmed ? t3(" · Checked", " · 已核对") : t3(" · Unchecked", " · 未核对"))
    ],
    [t3("Samples", "样本数"), group.count],
    [t3("Median", "用时中位数"), group.medianMs / 1e3 + unit],
    [t3("Range", "用时范围"), group.fastestMs / 1e3 + "–" + group.slowestMs / 1e3 + unit]
  ];
  const times = group.indices.map((i3) => rows[i3].ms / 1e3).reverse();
  return [
    t3(
      "**RenderSlip · ComfyUI repeat runs** · Self-reported",
      "**RenderSlip · ComfyUI 复测** · 用户自报"
    ),
    "",
    t3("| Field | Value |", "| 字段 | 数值 |"),
    "| --- | --- |",
    ...fields.map(([key, value]) => "| " + key + " | " + value + " |"),
    "",
    t3("**Elapsed seconds, oldest first** ", "**原始用时（秒，从早到晚）** ") + times.join(" · "),
    "",
    t3(
      "Times exclude queueing. Recorded settings match, but workflows and cached nodes may differ.",
      "用时不含排队。记录的条件一致，实际工作流和命中缓存的节点仍可能不同。"
    )
  ].join("\n");
}

// src/seriesLink.ts
function groupHash(rows) {
  if (rows.length < 2 || rows.length > limit) return null;
  try {
    const list2 = rows.map(clean);
    const [head, ...rest] = list2;
    const wire = pack(head);
    if (analyze(list2).groups[0]?.count !== list2.length) return null;
    if (!rest.every((row) => pack({ ...row, ms: head.ms }) === wire)) return null;
    return "#g1=" + wire + "!" + rest.map((r3) => r3.ms).join("!");
  } catch {
    return null;
  }
}
function groupURL(rows, lang) {
  const hash = groupHash(rows);
  return hash ? site + "?lang=" + lang + hash : null;
}
function decodeGroup(hash) {
  if (!hash.startsWith("#g1=") || hash.length > 520) return null;
  const [first, ...values] = hash.slice(4).split("!");
  const head = unpack(first);
  if (!head || !values.length || values.length >= limit) return null;
  if (values.some((n2) => !/^[1-9][0-9]{0,8}$/.test(n2) || Number(n2) > bounds.ms)) return null;
  const rows = [head, ...values.map((ms) => ({ ...head, ms: Number(ms) }))];
  return groupHash(rows) === hash ? rows : null;
}
function readGroupLink(input) {
  if (input.length > 660) return null;
  const raw = input.trim();
  if (raw.startsWith("#g1=")) return decodeGroup(raw);
  for (const prefix of [site, site + "?lang=en", site + "?lang=zh"]) {
    if (raw.startsWith(prefix + "#g1=")) return decodeGroup(raw.slice(prefix.length));
  }
  return null;
}
function readSeriesFile(raw) {
  return raw.trimStart().startsWith("{") ? readJournal(raw) : readGroupLink(raw);
}
function canGroup(rows) {
  return analyze(rows).groups.length > 0;
}

// src/GroupShare.tsx
function ShareGroup(props) {
  const [open, setOpen] = s2(false);
  return /* @__PURE__ */ a3("details", { class: "group-copy", onToggle: (e3) => setOpen(e3.currentTarget.open), children: [
    /* @__PURE__ */ a3("summary", { children: tr(props.lang)("Share group", "分享复测报告") }),
    open && /* @__PURE__ */ a3(GroupPreview, { ...props })
  ] });
}
function GroupPreview({ members, lang: l3, hide: hidden, demo = false, onMask }) {
  const t3 = tr(l3);
  const rows = members.map((e3) => e3.slip);
  const report = repeatMarkdown(rows, l3, hidden);
  const href = !demo && !hidden ? groupURL(rows, l3) : null;
  const [fallback, manual] = s2(false);
  const [notice, display] = s2("");
  const canvas = _2(null);
  const active = _2(0);
  const [available, ready] = s2(false);
  d2(() => {
    display("");
    manual(false);
    ready(!!canvas.current && !!report && paintRepeats(canvas.current, rows, l3, hidden, demo));
    return () => {
      active.current++;
    };
  }, [report, hidden, demo, l3, href]);
  const perform = async (action) => {
    if (!report || !canvas.current) return;
    const request = ++active.current;
    const current = () => active.current === request;
    display("");
    manual(false);
    try {
      if (action === "png") {
        const blob = await previewPNG(canvas.current, current);
        if (current()) save(blob, demo ? "renderslip-repeats-sample.png" : "renderslip-repeats.png");
      } else if (action === "link") {
        if (!href) return;
        await navigator.clipboard.writeText(href);
        if (current()) display(t3("Group link copied", "已复制复测链接"));
      } else if (!demo) {
        await navigator.clipboard.writeText(report);
        if (current()) display(t3("Report copied", "已复制报告"));
      }
    } catch {
      if (current() && action === "link") manual(true);
      if (current())
        display(
          action === "png" ? t3("Could not save the image.", "图片保存失败。") : t3("Select and copy the text below.", "请选中下方文字手动复制。")
        );
    }
  };
  if (!report) return null;
  return /* @__PURE__ */ a3("div", { class: "group-preview", children: [
    !demo && /* @__PURE__ */ a3("label", { class: "choice", children: [
      /* @__PURE__ */ a3(
        "input",
        {
          type: "checkbox",
          checked: hidden,
          onChange: (e3) => onMask?.(e3.currentTarget.checked)
        }
      ),
      t3("Hide device and memory", "隐藏设备和内存")
    ] }),
    /* @__PURE__ */ a3(Preview, { lang: l3, canvas, stamp: report || "", children: /* @__PURE__ */ a3(
      "canvas",
      {
        class: "print",
        width: "1440",
        height: "810",
        role: "img",
        "aria-label": demo ? t3("Illustrative repeat card", "复测示例图") : t3("Repeat card for the group above", "上方复测组的分享图片"),
        ref: canvas
      }
    ) }),
    /* @__PURE__ */ a3("div", { class: "actions", children: [
      /* @__PURE__ */ a3("button", { disabled: !available, class: demo ? "" : "primary", onClick: () => perform("png"), children: [
        /* @__PURE__ */ a3(Icon, { name: "download", size: 16 }),
        demo ? t3("Save sample PNG", "保存示例图") : t3("Save PNG", "保存图片")
      ] }),
      !demo && /* @__PURE__ */ a3(
        "button",
        {
          onClick: () => perform("text"),
          "aria-label": t3("Copy group report", "复制复测报告"),
          title: t3("Copy group report", "复制复测报告"),
          children: [
            /* @__PURE__ */ a3(Icon, { name: "copy", size: 16 }),
            t3("Copy group report", "复制复测报告")
          ]
        }
      )
    ] }),
    !demo && (href ? /* @__PURE__ */ a3("div", { class: "share-series", children: [
      /* @__PURE__ */ a3("button", { class: "full", onClick: () => perform("link"), children: [
        /* @__PURE__ */ a3(Icon, { name: "link" }),
        t3("Copy group link", "复制复测链接")
      ] }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Opens the chart in a browser. Anyone with this link can see all times, settings, device and memory.",
        "收件人可直接打开图表，看到各次用时、参数、设备和内存。"
      ) }),
      fallback && /* @__PURE__ */ a3(
        "input",
        {
          type: "text",
          class: "manual",
          "aria-label": t3("Group link", "复测链接"),
          readOnly: true,
          value: href,
          onFocus: (e3) => e3.currentTarget.select()
        }
      )
    ] }) : hidden && /* @__PURE__ */ a3("p", { class: "hint series-private", children: t3(
      "Links need device details to match runs. Share the masked image or Markdown. Existing links still show hardware.",
      "复测链接包含设备信息。可分享已隐藏硬件的图片或 Markdown，原有链接仍含设备信息。"
    ) })),
    /* @__PURE__ */ a3("div", { class: "announce", role: "status", children: notice }),
    !demo && /* @__PURE__ */ a3("label", { class: "group-markdown", children: [
      "Markdown",
      /* @__PURE__ */ a3(
        "textarea",
        {
          class: "manual",
          "aria-label": t3("Group Markdown", "本组 Markdown"),
          readOnly: true,
          spellcheck: false,
          value: report,
          onFocus: (e3) => e3.currentTarget.select()
        }
      )
    ] })
  ] });
}

// src/History.tsx
function RunList({ rows, lang: l3, current, pinned, onSelect }) {
  const t3 = tr(l3);
  return /* @__PURE__ */ a3("ul", { class: "runlist", children: rows.map((e3) => {
    const r3 = e3.slip, pin = e3.key === pinned;
    const extra = isSample(r3) ? r3.confirmed ? t3("Checked", "已核对") : "" : isTimed(r3) ? t3("Export", "仅处理") : "";
    return /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        "aria-current": e3.key === current ? "true" : void 0,
        onClick: () => onSelect(e3),
        children: [
          /* @__PURE__ */ a3("span", { class: "r-status " + r3.status, "aria-hidden": "true" }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("span", { class: "r-line", children: [
              /* @__PURE__ */ a3("b", { children: modelLabel(r3, l3) }),
              /* @__PURE__ */ a3("strong", { children: timeText(r3, l3) })
            ] }),
            /* @__PURE__ */ a3("span", { class: "r-detail", children: [setting(r3, l3), extra].filter(Boolean).join(" · ") }),
            pin && /* @__PURE__ */ a3("span", { class: "pin-tag", children: [
              /* @__PURE__ */ a3(Icon, { name: "pin", size: 13 }),
              t3("Baseline A", "基准 A")
            ] })
          ] }),
          /* @__PURE__ */ a3(Icon, { name: "next", size: 14 })
        ]
      }
    ) }, e3.key);
  }) });
}
function History({
  rows,
  lang: l3,
  query,
  change,
  onExport,
  reportPreview,
  ...list2
}) {
  const t3 = tr(l3);
  const shown = filterRows(rows, query);
  const chronological = alignedWindow(rows, query);
  const filters = [
    ["all", t3("All runs", "全部记录")],
    ["sampled", t3("Sampling runs", "含采样")],
    ["checked", t3("Checked runs", "已核对")],
    ["video", t3("Video", "视频")],
    ["image", t3("Image", "图片")],
    ["exported", t3("Media export", "仅处理")],
    ["cached", t3("Cache hits", "复用缓存")],
    ["review", t3("Needs review", "待核对")],
    ["stopped", t3("Failed or stopped", "异常和中断")]
  ];
  return /* @__PURE__ */ a3("section", { class: "journal", children: [
    /* @__PURE__ */ a3("div", { class: "filters", children: [
      /* @__PURE__ */ a3("label", { class: "find", children: [
        /* @__PURE__ */ a3(Icon, { name: "search", size: 16 }),
        /* @__PURE__ */ a3(
          "input",
          {
            type: "search",
            value: query.text,
            maxLength: 96,
            autoComplete: "off",
            spellcheck: false,
            placeholder: t3("Model, GPU or size", "搜索模型、设备或尺寸"),
            "aria-label": t3("Search runs", "搜索记录"),
            onInput: (e3) => change({ ...query, text: e3.currentTarget.value }),
            onKeyDown: (e3) => {
              if (e3.key === "Escape" && query.text) {
                e3.stopPropagation();
                e3.preventDefault();
                change({ ...query, text: "" });
              }
            }
          }
        )
      ] }),
      /* @__PURE__ */ a3(
        "select",
        {
          "aria-label": t3("Filter runs", "筛选记录"),
          value: query.filter,
          onChange: (e3) => change({ ...query, filter: e3.currentTarget.value }),
          children: filters.map(([v3, name]) => /* @__PURE__ */ a3("option", { value: v3, children: name }, v3))
        }
      ),
      /* @__PURE__ */ a3(
        "select",
        {
          "aria-label": t3("Sort runs", "记录排序"),
          value: query.sort,
          onChange: (e3) => change({ ...query, sort: e3.currentTarget.value }),
          children: [
            /* @__PURE__ */ a3("option", { value: "recent", children: t3("Latest first", "最新优先") }),
            /* @__PURE__ */ a3("option", { value: "oldest", children: t3("Oldest first", "最早优先") }),
            /* @__PURE__ */ a3("option", { value: "fastest", children: t3("Fast samples first", "采样用时升序") })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a3("div", { class: "session-overview", children: [
      /* @__PURE__ */ a3(RunStrip, { rows: chronological, lang: l3, onSelect: list2.onSelect }),
      reportPreview !== void 0 && shown.length > 0 && /* @__PURE__ */ a3(FileReport, { rows: chronological, lang: l3, ...reportPreview })
    ] }),
    /* @__PURE__ */ a3("div", { class: "list-legend", children: [
      /* @__PURE__ */ a3("span", { role: "status", children: l3 === "zh" ? "显示 " + shown.length + " / " + rows.length + " 条" : shown.length + " of " + rows.length + " runs" }),
      (query.text || query.filter !== "all" || query.sort !== "recent") && /* @__PURE__ */ a3("button", { class: "mini", onClick: () => change(emptyQuery), children: t3("Reset", "重置") }),
      onExport && /* @__PURE__ */ a3("button", { class: "mini", disabled: !shown.length, onClick: () => onExport(chronological), children: [
        /* @__PURE__ */ a3(Icon, { name: "download", size: 14 }),
        t3("Export", "导出")
      ] })
    ] }),
    shown.length ? /* @__PURE__ */ a3(RunList, { lang: l3, rows: shown, ...list2 }) : /* @__PURE__ */ a3("p", { class: "hint empty-message", children: rows.length ? t3(
      "No matching runs. Clear your search or change the filter.",
      "没有匹配记录，请清除搜索或更换筛选条件。"
    ) : t3("Saved results will appear here.", "执行结束后，记录会出现在这里。") })
  ] });
}
function exact(ms, l3) {
  return String(Number((ms / 1e3).toFixed(4))) + tr(l3)(" s", " 秒");
}
function Plot({ rows, group, lang: l3 }) {
  const t3 = tr(l3);
  const ordered = group.indices.slice().reverse().map((i3) => rows[i3].slip.ms);
  const [current, select] = s2(null);
  const last = ordered.length - 1;
  const active = current === null ? last : Math.min(current, last);
  const low = group.fastestMs, high = group.slowestMs;
  const x3 = (i3) => 10 + 240 * i3 / last;
  const y3 = (n2) => high === low ? 41 : 73 - 64 * (n2 - low) / (high - low);
  const path = ordered.map((n2, i3) => (i3 ? "L" : "M") + x3(i3) + "," + y3(n2)).join(" ");
  const mid = y3(group.medianMs);
  const label2 = (l3 === "zh" ? "第 " + (active + 1) + " / " + ordered.length + " 次" : "Run " + (active + 1) + " of " + ordered.length) + " · " + exact(ordered[active], l3);
  return /* @__PURE__ */ a3("figure", { class: "trend", children: [
    /* @__PURE__ */ a3("figcaption", { children: [
      /* @__PURE__ */ a3("strong", { children: label2 }),
      /* @__PURE__ */ a3("span", { children: t3("Median", "中位数") })
    ] }),
    /* @__PURE__ */ a3("div", { class: "graph-area", children: [
      /* @__PURE__ */ a3("div", { class: "graph-labels" + (low === high ? " flat" : ""), children: [
        /* @__PURE__ */ a3("span", { children: exact(high, l3) }),
        low !== high && /* @__PURE__ */ a3("span", { children: exact(low, l3) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "trace", children: [
        /* @__PURE__ */ a3(
          "svg",
          {
            viewBox: "0 0 260 82",
            preserveAspectRatio: "none",
            role: "img",
            "aria-label": t3("Execution times, oldest first", "按执行顺序排列的用时") + " · " + ordered.map((n2) => exact(n2, l3)).join(", "),
            children: [
              /* @__PURE__ */ a3(
                "path",
                {
                  d: "M0 73H260 M0 41H260 M0 9H260",
                  stroke: "var(--line)",
                  "stroke-width": "1",
                  fill: "none",
                  "vector-effect": "non-scaling-stroke"
                }
              ),
              /* @__PURE__ */ a3(
                "path",
                {
                  d: "M0 " + mid + "H260",
                  stroke: "var(--muted)",
                  fill: "none",
                  "stroke-dasharray": "4 4",
                  "stroke-width": "1",
                  "vector-effect": "non-scaling-stroke"
                }
              ),
              /* @__PURE__ */ a3(
                "path",
                {
                  d: "M" + x3(active) + " 4V78",
                  stroke: "var(--accent)",
                  opacity: ".44",
                  "stroke-width": "1",
                  "vector-effect": "non-scaling-stroke"
                }
              ),
              /* @__PURE__ */ a3(
                "path",
                {
                  d: path,
                  fill: "none",
                  stroke: "var(--accent)",
                  "stroke-width": "2",
                  "stroke-linejoin": "round",
                  "vector-effect": "non-scaling-stroke"
                }
              ),
              ordered.map((n2, i3) => /* @__PURE__ */ a3(
                "circle",
                {
                  cx: x3(i3),
                  cy: y3(n2),
                  r: i3 === active ? 4.3 : ordered.length > 16 ? 2.1 : 3.5,
                  fill: i3 === active ? "var(--accent)" : "var(--surface)",
                  stroke: i3 === active ? "var(--surface)" : "var(--accent)",
                  "stroke-width": "1.6",
                  "vector-effect": "non-scaling-stroke"
                },
                i3
              ))
            ]
          }
        ),
        /* @__PURE__ */ a3(
          "input",
          {
            type: "range",
            min: "1",
            max: ordered.length,
            step: "1",
            value: active + 1,
            "aria-label": t3("Inspect run time", "查看单次用时"),
            "aria-valuetext": label2,
            onInput: (e3) => select(e3.currentTarget.valueAsNumber - 1),
            onPointerMove: (e3) => {
              if (e3.pointerType !== "mouse" || e3.buttons) return;
              const rect = e3.currentTarget.getBoundingClientRect();
              const index = Math.round(
                ((e3.clientX - rect.left) / rect.width * 260 - 10) / 240 * last
              );
              select(Math.min(last, Math.max(0, index)));
            }
          }
        )
      ] }),
      /* @__PURE__ */ a3("div", { class: "plot-range", "aria-hidden": "true", children: [
        /* @__PURE__ */ a3("span", { children: t3("First", "最早") }),
        /* @__PURE__ */ a3("span", { children: t3("Latest", "最新") })
      ] })
    ] })
  ] });
}
function Unmatched({ rows, lang: l3, onSelect, groups }) {
  const used = new Set(groups.flatMap((g3) => g3.indices));
  const remaining = rows.filter((_3, i3) => !used.has(i3));
  if (!remaining.length) return null;
  const t3 = tr(l3);
  const labels = {
    device: t3("device unknown", "设备未识别"),
    hidden: t3("device hidden", "设备已隐藏"),
    model: t3("model family", "模型系列"),
    size: t3("output size", "输出尺寸"),
    steps: t3("steps", "采样步数"),
    length: t3("video length", "成片时长"),
    input: t3("input type", "输入方式")
  };
  return /* @__PURE__ */ a3("details", { class: "unmatched", open: !groups.length, children: [
    /* @__PURE__ */ a3("summary", { children: t3("Why runs are ungrouped", "哪些记录没有分组") + " · " + remaining.length }),
    /* @__PURE__ */ a3("ul", { children: remaining.map((row) => {
      const r3 = row.slip, gaps = missingFields(r3);
      const why = r3.status === "cached" ? t3("Change the seed to run sampling again", "更换种子，重新执行采样") : r3.status === "review" ? t3("Insufficient evidence of a fresh output", "缺少本次新输出的证据") : r3.status === "exported" ? t3("No recognized sampling step", "没有识别到采样步骤") : !isSample(r3) ? t3("Stopped before a successful save", "未成功完成保存") : r3.files !== 1 ? t3("Multiple files saved", "保存了多个文件") : gaps.length ? t3("Check ", "请核对") + gaps.map((f4) => labels[f4]).join(l3 === "zh" ? "、" : ", ") : t3("No second run with these settings", "还没有记录条件一致的第二次采样");
      return /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { onClick: () => onSelect(row), children: [
        /* @__PURE__ */ a3("span", { children: [
          /* @__PURE__ */ a3("b", { children: [
            modelLabel(r3, l3),
            " · ",
            timeText(r3, l3)
          ] }),
          /* @__PURE__ */ a3("span", { children: why })
        ] }),
        /* @__PURE__ */ a3(Icon, { name: "next", size: 15 })
      ] }) }, row.key);
    }) })
  ] });
}
function Repeats({
  rows,
  lang: l3,
  onPair,
  onSelect,
  onExport,
  onDuel,
  onMask,
  hide = false,
  demo = false
}) {
  const t3 = tr(l3);
  const report = analyze(rows.map((e3) => e3.slip));
  return /* @__PURE__ */ a3("section", { class: "repeats", children: [
    /* @__PURE__ */ a3("div", { class: "sample-count", children: [
      report.groups.length + t3(report.groups.length === 1 ? " repeat group" : " repeat groups", " 组复测"),
      report.singles ? report.singles + t3(report.singles === 1 ? " single" : " singles", " 条单次记录") : "",
      report.excluded ? report.excluded + t3(" excluded", " 条未纳入") : ""
    ].filter(Boolean).join(l3 === "zh" ? "，" : ", ") }),
    onDuel && report.groups.length > 0 && /* @__PURE__ */ a3("button", { class: "group-launch full", onClick: onDuel, children: [
      /* @__PURE__ */ a3(Icon, { name: "groups" }),
      report.groups.length > 1 ? t3("Compare groups", "比较复测组") : t3("Compare with a session", "与另一组记录对比"),
      /* @__PURE__ */ a3(Icon, { name: "next", size: 14 })
    ] }),
    !report.groups.length && /* @__PURE__ */ a3("div", { class: "empty-message", children: [
      /* @__PURE__ */ a3(Icon, { name: "chart", size: 29 }),
      /* @__PURE__ */ a3("h3", { children: t3("Match two runs", "再做一次同条件测试") }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Use the same settings and change only the seed. A fully cached repeat has no new time. Check any missing output details.",
        "保持参数一致，只换种子再运行一次。完全复用缓存没有新计时。缺失的输出信息可以先核对补全。"
      ) })
    ] }),
    report.groups.map((group) => {
      const [a4, b] = firstAndLast(rows, group.indices);
      const r3 = b.slip;
      const members = group.indices.map((i3) => rows[i3]);
      return /* @__PURE__ */ a3("article", { class: "group-report", children: [
        /* @__PURE__ */ a3("div", { class: "group-heading", children: [
          /* @__PURE__ */ a3("h3", { children: modelLabel(r3, l3) }),
          /* @__PURE__ */ a3("span", { children: group.count + t3(" runs", " 次") })
        ] }),
        /* @__PURE__ */ a3("p", { class: "group-by", children: [
          gpuLabel(r3, l3),
          " · ",
          setting(r3, l3)
        ] }),
        /* @__PURE__ */ a3("p", { class: "group-by", children: [
          r3.kind === "video" ? inputLabel(r3, l3) : t3("Image", "图片"),
          originLabel(r3, l3),
          r3.confirmed ? t3("Checked", "已核对") : "",
          String(r3.cached) + t3(r3.cached === 1 ? " cache hit" : " cache hits", " 个缓存节点")
        ].filter(Boolean).join(" · ") }),
        /* @__PURE__ */ a3("dl", { class: "group-stats", children: [
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("Median", "中位数") }),
            /* @__PURE__ */ a3("dd", { children: exact(group.medianMs, l3) })
          ] }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("Fastest", "最快") }),
            /* @__PURE__ */ a3("dd", { children: exact(group.fastestMs, l3) })
          ] }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("Slowest", "最慢") }),
            /* @__PURE__ */ a3("dd", { children: exact(group.slowestMs, l3) })
          ] })
        ] }),
        /* @__PURE__ */ a3(Plot, { group, rows, lang: l3 }),
        /* @__PURE__ */ a3("div", { class: "actions", children: [
          /* @__PURE__ */ a3("button", { onClick: () => onPair(a4, b), children: [
            /* @__PURE__ */ a3(Icon, { name: "compare", size: 16 }),
            t3("First vs last", "对比首尾")
          ] }),
          onExport && /* @__PURE__ */ a3("button", { onClick: () => onExport(members), children: [
            /* @__PURE__ */ a3(Icon, { name: "download", size: 16 }),
            t3("Export group", "导出本组")
          ] })
        ] }),
        /* @__PURE__ */ a3(BatchPlan, { rows: members.map((e3) => e3.slip), lang: l3, demo }),
        !demo && /* @__PURE__ */ a3(ShareGroup, { members, lang: l3, hide, onMask }),
        /* @__PURE__ */ a3("details", { children: [
          /* @__PURE__ */ a3("summary", { children: t3("Runs in this group", "本组记录") }),
          /* @__PURE__ */ a3(RunList, { lang: l3, rows: members, onSelect })
        ] })
      ] }, a4.key);
    }),
    /* @__PURE__ */ a3(Unmatched, { rows, groups: report.groups, lang: l3, onSelect }),
    /* @__PURE__ */ a3("details", { class: "repeat-rules", open: !report.groups.length && !report.excluded, children: [
      /* @__PURE__ */ a3("summary", { children: t3("How groups work", "分组规则") }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Only single-output sampling runs with a model, visible device, size and step count qualify. Video also needs an input type and length. Matching fields include cache count, media source and check status. No slow runs are discarded.",
        "仅纳入单文件采样，需有模型、可见设备、尺寸和步数。视频还需输入方式和时长。缓存数、参数来源和核对状态等也需一致。慢速结果不会被剔除。"
      ) }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Matching fields do not prove the workflows or cached nodes are identical. Compare the original settings before drawing conclusions.",
        "记录字段相符，仍可能使用了不同的工作流或缓存节点。判断变化原因前请核对原始设置。"
      ) })
    ] })
  ] });
}
function FileHistory({
  rows,
  lang: l3,
  onOpen,
  onPair,
  onClose,
  hide,
  onMask,
  active,
  pinned,
  startAt = "runs",
  demo = false,
  other
}) {
  const [query, setQuery] = s2(emptyQuery);
  const [tab, setTab] = s2(other ? "groups" : startAt);
  const [peer, setPeer] = s2(other);
  if (!active) return null;
  const t3 = tr(l3);
  return /* @__PURE__ */ a3("section", { class: "file-history", children: [
    !demo && /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("div", { class: "list-legend", children: [
        /* @__PURE__ */ a3("strong", { children: [
          startAt === "repeats" ? t3("Shared group", "分享的复测组") : t3("Session file", "本次打开的记录文件"),
          " ",
          "· ",
          rows.length
        ] }),
        /* @__PURE__ */ a3("button", { class: "mini", onClick: onClose, children: [
          t3("Close file", "关闭文件"),
          /* @__PURE__ */ a3(Icon, { name: "close", size: 15 })
        ] })
      ] }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Local preview only. These runs stay outside your history.",
        "只在本地预览，不会合并到采集记录中。"
      ) }),
      /* @__PURE__ */ a3("div", { class: "section-switch", children: [
        /* @__PURE__ */ a3("button", { "aria-pressed": tab === "runs", onClick: () => setTab("runs"), children: t3("Runs", "记录") }),
        /* @__PURE__ */ a3("button", { "aria-pressed": tab === "repeats", onClick: () => setTab("repeats"), children: t3("Repeats", "复测") }),
        /* @__PURE__ */ a3("button", { "aria-pressed": tab === "groups", onClick: () => setTab("groups"), children: t3("Groups", "组间对比") })
      ] })
    ] }),
    tab === "groups" && !demo ? /* @__PURE__ */ a3(
      GroupLab,
      {
        rows: rows.map((e3) => e3.slip),
        lang: l3,
        hidden: hide,
        onMask,
        peer,
        onPeer: setPeer
      }
    ) : tab === "repeats" && !demo ? /* @__PURE__ */ a3(
      Repeats,
      {
        hide,
        onMask,
        rows,
        lang: l3,
        onPair,
        onSelect: onOpen,
        onDuel: () => setTab("groups")
      }
    ) : /* @__PURE__ */ a3(
      History,
      {
        pinned,
        reportPreview: { masked: hide, mask: onMask, demo },
        rows,
        lang: l3,
        query,
        change: setQuery,
        onSelect: onOpen
      }
    )
  ] });
}

// src/Import.tsx
function ImportReceipt({
  lang: l3,
  single = false,
  onJournal,
  onTwo,
  seriesOnly = false,
  onRead
}) {
  const t3 = tr(l3);
  const [error, announce] = s2(null);
  const message = (en, zh) => [en, zh];
  const input = _2(null);
  const paste = _2(null);
  const [drag, dragging] = s2(false);
  const [pick, setPick] = s2([]);
  const generation = _2(0);
  y2(
    () => () => {
      generation.current++;
    },
    []
  );
  const process = (raw) => {
    generation.current++;
    setPick([]);
    const batch = readSeriesFile(raw);
    if (seriesOnly && (!batch || !canGroup(batch))) {
      announce(
        message(
          "Use a group link or a session with at least two matching, sampled runs and visible hardware.",
          "请提供复测链接，或含至少两条同条件采样、保留硬件信息的整组 JSON。"
        )
      );
      return;
    }
    if (batch) {
      announce(null);
      if (paste.current) paste.current.value = "";
      if (onJournal && !single) onJournal(batch, !raw.trimStart().startsWith("{"));
      else {
        const available = batch.filter(canShare);
        if (available.length) setPick(available);
        else announce(message("No shareable runs in this file.", "文件中没有可用于对比的记录。"));
      }
      return;
    }
    const rows = readShared(raw);
    if (!rows)
      announce(
        message(
          "Use a RenderSlip receipt link or capture JSON. Examples cannot be imported.",
          "请使用有效的分享链接或插件导出的 JSON，不支持导入示例。"
        )
      );
    else if (single && rows.length !== 1)
      announce(message("Choose one run, not a comparison.", "请选单次记录，不能导入对比组。"));
    else {
      announce(null);
      if (paste.current) paste.current.value = "";
      onRead?.(rows);
    }
  };
  const read = async (files) => {
    setPick([]);
    const id = ++generation.current;
    if (!files.length || files.length > (onTwo ? 2 : 1)) {
      announce(
        onTwo ? message("Choose one file or two sessions.", "请选择一个文件或两份整组 JSON。") : message("Drop a single JSON file.", "每次请只拖入一个 JSON 文件。")
      );
      return;
    }
    try {
      if (files.some((file) => file.size > 16384)) {
        announce(
          message(
            "This file is too large. Choose a RenderSlip JSON under 16 KB.",
            "文件过大。请选择不超过 16 KB 的 RenderSlip JSON。"
          )
        );
        return;
      }
      const text2 = await Promise.all(files.map((file) => file.text()));
      if (id !== generation.current) return;
      if (text2.length === 2 && onTwo) {
        const a4 = readSeriesFile(text2[0]), b = readSeriesFile(text2[1]);
        if (!a4 || !b || !canGroup(a4) || !canGroup(b)) {
          announce(
            message(
              "Each session needs a repeat group with visible device information. Open one file to review unmatched runs.",
              "两份文件都需要可识别设备的复测组。可先单独打开一份文件，查看未分组原因。"
            )
          );
          return;
        }
        announce(null);
        if (paste.current) paste.current.value = "";
        onTwo(a4, b);
      } else process(text2[0]);
    } catch {
      if (id === generation.current) process("");
    }
  };
  return /* @__PURE__ */ a3(
    "form",
    {
      class: "import" + (drag ? " dragging" : ""),
      onDragOver: (e3) => {
        if (e3.dataTransfer?.types.includes("Files")) {
          e3.preventDefault();
          e3.stopPropagation();
          dragging(true);
        }
      },
      onDragLeave: (e3) => {
        if (!e3.currentTarget.contains(e3.relatedTarget)) dragging(false);
      },
      onDrop: (e3) => {
        e3.preventDefault();
        e3.stopPropagation();
        dragging(false);
        void read(Array.from(e3.dataTransfer?.files || []));
      },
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
            multiple: !!onTwo,
            onChange: (e3) => {
              const files = Array.from(e3.currentTarget.files || []);
              e3.currentTarget.value = "";
              if (files.length) void read(files);
            }
          }
        ),
        /* @__PURE__ */ a3("button", { type: "button", onClick: () => input.current?.click(), children: [
          /* @__PURE__ */ a3(Icon, { name: "checkFile" }),
          seriesOnly ? t3("Choose a session JSON", "选择整组 JSON") : t3("Open receipt JSON", "打开票根 JSON")
        ] }),
        /* @__PURE__ */ a3("div", { class: "paste", children: [
          /* @__PURE__ */ a3(
            "input",
            {
              type: "text",
              ref: paste,
              "aria-label": seriesOnly ? t3("Paste a group link", "粘贴复测链接") : t3("Paste receipt link", "粘贴分享链接"),
              placeholder: seriesOnly ? t3("Paste a group link", "粘贴复测链接") : t3("Paste receipt link", "粘贴分享链接"),
              onInput: () => {
                generation.current++;
                announce(null);
                setPick([]);
              },
              maxLength: 16384,
              autoComplete: "off",
              spellcheck: false
            }
          ),
          /* @__PURE__ */ a3("button", { type: "submit", children: t3("Open", "打开") })
        ] }),
        /* @__PURE__ */ a3("p", { class: "hint", children: seriesOnly ? t3(
          "Drop a session JSON or paste a repeat link. Both stay local.",
          "也可拖入整组 JSON 或粘贴复测链接。只在本地解析。"
        ) : onTwo ? t3(
          "Drop a receipt here, or open two session files together to compare their groups. Files stay local.",
          "拖入票根，或一次选择两份整组 JSON 比较复测结果。文件只在本地解析。"
        ) : t3(
          "You can also drop a receipt or session JSON. No uploads.",
          "也可拖入票根或整组 JSON，文件不上传。"
        ) }),
        !!pick.length && /* @__PURE__ */ a3("div", { class: "pick-run", children: [
          /* @__PURE__ */ a3("h3", { children: t3("Choose one run from the file", "从文件中选一条记录") }),
          /* @__PURE__ */ a3(RunList, { lang: l3, rows: entries(pick), onSelect: (row) => onRead?.([row.slip]) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "announce", role: "alert", children: error && t3(...error) })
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
    if (!file || pending) return;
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
    if (pending) return;
    if (draft.confirmed && (!draft.width || !draft.height || clip && !draft.duration)) {
      announce(
        t3(
          "Add dimensions and, for video, length before marking the output checked.",
          "请补全尺寸和视频时长，再标记为已核对。"
        )
      );
      return;
    }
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

// src/Controls.tsx
function Archive({ session: s3, input }) {
  const t3 = tr(s3.lang);
  const [snapshot] = s2(() => input.map((r3) => r3.slip));
  const [only, setOnly] = s2(false);
  const hide = s3.hide;
  const rows = only ? snapshot.filter((r3) => isSample(r3) && r3.confirmed) : snapshot;
  const counts = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const key = result(row, s3.lang);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return /* @__PURE__ */ a3("div", { class: "archive", children: [
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "This selection is frozen. Runs that finish later will stay out.",
      "仅导出选定的记录。之后完成的任务不会混入。"
    ) }),
    /* @__PURE__ */ a3("label", { class: "choice", children: [
      /* @__PURE__ */ a3("input", { type: "checkbox", checked: only, onChange: (e3) => setOnly(e3.currentTarget.checked) }),
      t3("Only checked sampling runs", "仅导出已核对的采样记录")
    ] }),
    /* @__PURE__ */ a3("label", { class: "choice", children: [
      /* @__PURE__ */ a3(
        "input",
        {
          type: "checkbox",
          checked: hide,
          onChange: (e3) => s3.setHidden(e3.currentTarget.checked)
        }
      ),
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
    /* @__PURE__ */ a3(
      "button",
      {
        class: "full backup",
        disabled: !rows.length,
        onClick: () => save(
          new Blob([writeJournal(rows, hide)], { type: "application/json" }),
          "renderslip-session.json"
        ),
        children: [
          /* @__PURE__ */ a3(Icon, { name: "folder" }),
          t3("Save session JSON", "保存整组 JSON")
        ]
      }
    ),
    /* @__PURE__ */ a3(SaveReport, { rows, lang: s3.lang, hidden: hide }),
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "Reopen the session JSON in this sidebar or in the viewer. Hidden hardware cannot be restored or used to group repeats.",
      "整组 JSON 可在侧栏或查看页重新打开。隐藏的设备信息无法还原，也无法用于复测分组。"
    ) }),
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "CSV is oldest first. Sampling runs, processing and time to failure have separate columns in milliseconds. Cache hits and uncertain runs have no elapsed value.",
      "CSV 按最早的记录在前排列。采样、处理和停止前用时分列，以毫秒计。复用缓存或证据不足的记录不填用时。"
    ) })
  ] });
}
function Settings({
  session: s3,
  onLoad,
  onClear
}) {
  const t3 = tr(s3.lang);
  const [deleting, setDeleting] = s2(null);
  const confirm = deleting === s3.rows;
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
        "Up to 30 runs in this tab, including one pinned baseline. Clearing leaves ComfyUI history and files intact.",
        "最多保留 30 条，含一条可固定的基准。清空只影响插件记录，ComfyUI 历史和文件会保留。"
      ) }),
      /* @__PURE__ */ a3("button", { class: "full", onClick: onLoad, children: [
        /* @__PURE__ */ a3(Icon, { name: "folder" }),
        t3("Open receipt or session", "打开票根或整组记录")
      ] }),
      !!s3.rows.length && (confirm ? /* @__PURE__ */ a3("div", { class: "actions", children: [
        /* @__PURE__ */ a3("button", { onClick: () => setDeleting(null), children: t3("Cancel", "取消") }),
        /* @__PURE__ */ a3(
          "button",
          {
            class: "danger",
            onClick: () => {
              s3.clear();
              onClear();
              setDeleting(null);
            },
            children: t3("Clear all", "确认清空")
          }
        )
      ] }) : /* @__PURE__ */ a3("button", { class: "full", onClick: () => setDeleting(s3.rows), children: [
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
function Empty({
  session: s3,
  example,
  onLoad
}) {
  const t3 = tr(s3.lang);
  return /* @__PURE__ */ a3("div", { class: "empty", children: [
    /* @__PURE__ */ a3("article", { class: "ticket", children: [
      /* @__PURE__ */ a3("div", { class: "ticket-head", children: [
        /* @__PURE__ */ a3(Ribbon, {}),
        /* @__PURE__ */ a3("div", { class: "ticket-kicker", children: t3("First run", "首次记录") }),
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
    /* @__PURE__ */ a3("button", { class: "full primary", onClick: example, children: [
      /* @__PURE__ */ a3(Icon, { name: "compare" }),
      t3("Explore a sample run", "体验示例与对比")
    ] }),
    /* @__PURE__ */ a3("button", { class: "full soft", onClick: onLoad, children: [
      /* @__PURE__ */ a3(Icon, { name: "folder" }),
      t3("Open receipt or session", "打开票根或整组记录")
    ] }),
    /* @__PURE__ */ a3("p", { class: "hint", children: t3(
      "Keep this tab open. RenderSlip starts with the next run and does not scan past history.",
      "请保持此标签页打开。插件从下一次运行开始记录，不会扫描既有历史。"
    ) })
  ] });
}
function liveTime(ms) {
  const sec = Math.floor(ms / 1e3);
  return [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60].slice(sec >= 3600 ? 0 : 1).map((n2) => String(n2).padStart(2, "0")).join(":");
}
function CaptureBar({ session: s3 }) {
  const [, render] = s2(0);
  y2(() => {
    if (!s3.count) return;
    const timer = setInterval(() => {
      if (!document.hidden) render((n2) => n2 + 1);
    }, 350);
    return () => clearInterval(timer);
  }, [!!s3.count]);
  const t3 = tr(s3.lang), info = s3.live, running2 = info?.phase === "running";
  return /* @__PURE__ */ a3("div", { class: "capture-state" + (info ? " active" : ""), children: [
    /* @__PURE__ */ a3("div", { class: "capture-bar", children: [
      /* @__PURE__ */ a3("span", { role: "status", children: [
        /* @__PURE__ */ a3("i", { class: s3.paused ? "off" : info ? "busy" : "" }),
        s3.paused ? t3("Paused", "采集已暂停") : info ? running2 ? t3("Running", "执行中") : t3("Checking output", "核对结果中") : t3("Auto capture on", "自动采集已开启"),
        s3.count > 1 ? " · " + s3.count : ""
      ] }),
      info && /* @__PURE__ */ a3(
        "span",
        {
          class: "live-duration",
          role: "timer",
          "aria-label": t3("Local timer", "本地计时"),
          title: t3(
            "Live preview. Receipts use ComfyUI timestamps.",
            "本地计时仅供参考，票根以服务器计时为准。"
          ),
          children: liveTime(info.elapsedMs)
        }
      ),
      /* @__PURE__ */ a3(
        "button",
        {
          class: "mini",
          "aria-label": s3.paused ? t3("Resume capture", "恢复采集") : t3("Pause capture", "暂停采集"),
          onClick: () => s3.pause(),
          children: [
            /* @__PURE__ */ a3(Icon, { name: s3.paused ? "play" : "pause", size: 13 }),
            s3.paused ? t3("Resume", "恢复") : t3("Pause", "暂停")
          ]
        }
      )
    ] }),
    running2 && info.total > 0 && /* @__PURE__ */ a3("div", { class: "node-progress", children: [
      /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("span", { children: t3("Current node", "当前节点") }),
        /* @__PURE__ */ a3("strong", { children: [
          info.step,
          " / ",
          info.total
        ] })
      ] }),
      /* @__PURE__ */ a3(
        "progress",
        {
          "aria-label": t3("Current node progress", "当前节点进度"),
          value: info.step,
          max: info.total
        }
      )
    ] })
  ] });
}

// src/SessionViewer.tsx
function SessionViewer({
  runs,
  lang: l3,
  onClose,
  hide = false,
  direct = false,
  demo = false,
  startAt,
  peer
}) {
  const t3 = tr(l3);
  const rows = A2(() => entries(runs), [runs]);
  const [picked, set] = s2(direct ? rows : null);
  const [pin, choose] = s2(null);
  const [sharing, share2] = s2(false);
  const [hidden, mask] = s2(hide);
  const back = () => {
    if (sharing) share2(false);
    else if (picked && !direct) set(null);
    else onClose();
  };
  const focus = _2(null);
  const opened = _2(false);
  d2(() => {
    if (opened.current && focus.current) {
      focus.current.focus({ preventScroll: true });
      if (focus.current.getBoundingClientRect().top < 0 || focus.current.getRootNode() instanceof ShadowRoot)
        focus.current.scrollIntoView({ block: "start" });
    }
    opened.current = true;
  }, [picked, sharing]);
  const one = picked?.[0];
  return /* @__PURE__ */ a3(
    "div",
    {
      class: "session-view",
      ref: focus,
      tabIndex: -1,
      onKeyDown: (e3) => {
        if (e3.key === "Escape" && !e3.defaultPrevented) {
          e3.stopPropagation();
          back();
        }
      },
      children: [
        pin && !picked && /* @__PURE__ */ a3("div", { class: "baseline-line", children: [
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3(Icon, { name: "pin", size: 15 }),
            "A · ",
            modelLabel(pin.slip, l3),
            " · ",
            timeText(pin.slip, l3)
          ] }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "mini",
              "aria-label": t3("Unpin baseline", "取消固定基准"),
              onClick: () => choose(null),
              children: /* @__PURE__ */ a3(Icon, { name: "close", size: 15 })
            }
          )
        ] }),
        /* @__PURE__ */ a3(
          FileHistory,
          {
            demo,
            active: !picked,
            startAt,
            other: peer,
            pinned: pin?.key,
            hide: hidden,
            onMask: mask,
            rows,
            lang: l3,
            onOpen: (e3) => set([e3]),
            onPair: (a4, b) => set([a4, b]),
            onClose
          }
        ),
        picked && one && /* @__PURE__ */ a3("div", { class: "file-detail", children: [
          /* @__PURE__ */ a3("div", { class: "list-legend", children: [
            /* @__PURE__ */ a3("button", { class: "mini", onClick: back, children: [
              /* @__PURE__ */ a3(Icon, { name: "back", size: 16 }),
              sharing ? t3("Back to details", "返回详情") : direct ? t3("Close file", "关闭文件") : demo ? t3("All sample runs", "示例全部记录") : t3("All file records", "文件内全部记录")
            ] }),
            /* @__PURE__ */ a3("span", { children: demo ? t3("Sample data", "示例数据") : t3("Imported", "外部记录") })
          ] }),
          sharing ? /* @__PURE__ */ a3(Share, { input: picked.map((e3) => e3.slip), lang: l3, hide: hidden, onHide: mask }) : /* @__PURE__ */ a3($, { children: [
            picked.length === 1 ? /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3(Ticket, { row: one.slip, lang: l3, demo }),
              /* @__PURE__ */ a3(Evidence, { row: one.slip, lang: l3, demo })
            ] }) : /* @__PURE__ */ a3(Comparison, { rows: picked.map((e3) => e3.slip), lang: l3 }),
            /* @__PURE__ */ a3("div", { class: "actions", children: [
              !demo && picked.every((e3) => canShare(e3.slip)) && /* @__PURE__ */ a3("button", { class: "primary", onClick: () => share2(true), children: [
                /* @__PURE__ */ a3(Icon, { name: "export" }),
                t3("Share", "分享")
              ] }),
              picked.length === 2 ? /* @__PURE__ */ a3("button", { onClick: () => set([...picked].reverse()), children: [
                /* @__PURE__ */ a3(Icon, { name: "swap" }),
                t3("Swap", "交换")
              ] }) : /* @__PURE__ */ a3($, { children: [
                !direct && isTimed(one.slip) && /* @__PURE__ */ a3(
                  "button",
                  {
                    onClick: () => {
                      choose(one);
                      set(null);
                    },
                    children: [
                      /* @__PURE__ */ a3(Icon, { name: "pin" }),
                      t3("Use as A", "设为基准 A")
                    ]
                  }
                ),
                pin && pin !== one && canShare(one.slip) && /* @__PURE__ */ a3("button", { onClick: () => set([pin, one]), children: [
                  /* @__PURE__ */ a3(Icon, { name: "compare" }),
                  t3("Compare with A", "与基准 A 对比")
                ] })
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}

// src/RunProfile.tsx
function stageName(stage, lang) {
  const t3 = tr(lang);
  return {
    load: t3("Loading", "加载"),
    prepare: t3("Inputs", "输入处理"),
    sample: t3("Sampling", "采样"),
    decode: t3("Decode & scale", "解码与缩放"),
    output: t3("Output", "输出"),
    other: t3("Other nodes", "其他节点"),
    overlap: t3("Overlapping", "并行区间"),
    gap: t3("Unassigned", "未归因")
  }[stage];
}
function time(ms, lang) {
  return ms < 1e3 ? ms + (lang === "zh" ? " 毫秒" : " ms") : duration(ms, lang);
}
function share(ms, total) {
  const value = 100 * ms / total;
  return value < 1 ? "<1%" : value > 99 && value < 100 ? ">99%" : Math.round(value) + "%";
}
function Observed({
  timing: timing2,
  lang,
  groups,
  total
}) {
  const t3 = tr(lang);
  const [ordered, order] = s2(false);
  const [visible, more] = s2(10);
  const rows = ordered ? timing2.intervals : groups;
  const next = Math.min(10, rows.length - visible);
  const stage = t3("By stage", "按阶段");
  const event = t3("Time order", "按顺序");
  return /* @__PURE__ */ a3("section", { class: "profile-observed", "aria-label": t3("Browser estimate", "浏览器估计"), children: [
    /* @__PURE__ */ a3("h3", { children: [
      t3("Browser estimate", "浏览器估计"),
      " ",
      /* @__PURE__ */ a3("span", { children: time(total, lang) })
    ] }),
    /* @__PURE__ */ a3("div", { class: "profile-switch", role: "group", "aria-label": t3("Group intervals", "区间视图"), children: [
      /* @__PURE__ */ a3("button", { type: "button", "aria-pressed": !ordered, onClick: () => order(false), children: stage }),
      /* @__PURE__ */ a3("button", { type: "button", "aria-pressed": ordered, onClick: () => order(true), children: event })
    ] }),
    /* @__PURE__ */ a3("div", { "aria-hidden": "true", class: "profile-ruler", children: rows.map(({ stage: stage2, ms }, i3) => /* @__PURE__ */ a3(
      "i",
      {
        "data-phase": stage2,
        style: { width: ms / total * 100 + "%" },
        title: stageName(stage2, lang) + " · " + time(ms, lang)
      },
      i3
    )) }),
    /* @__PURE__ */ a3("ol", { class: "profile-list", "aria-label": ordered ? event : stage, children: rows.slice(0, visible).map(({ stage: stage2, ms }, i3) => /* @__PURE__ */ a3("li", { "data-phase": stage2, children: [
      /* @__PURE__ */ a3("span", { class: "profile-stage", children: [
        /* @__PURE__ */ a3("i", { "aria-hidden": "true" }),
        ordered && /* @__PURE__ */ a3("span", { class: "profile-ndx", children: i3 + 1 }),
        stageName(stage2, lang)
      ] }),
      /* @__PURE__ */ a3("strong", { children: time(ms, lang) }),
      /* @__PURE__ */ a3("span", { class: "profile-ratio", children: share(ms, total) }),
      !ordered && /* @__PURE__ */ a3("span", { class: "profile-bar", "aria-hidden": "true", children: /* @__PURE__ */ a3("i", { style: { width: ms / total * 100 + "%" } }) })
    ] }, i3)) }),
    next > 0 && /* @__PURE__ */ a3("button", { type: "button", class: "profile-more", onClick: () => more((n2) => n2 + next), children: t3("Show " + next + " more", "再显示 " + next + " 段") }),
    /* @__PURE__ */ a3("p", { children: t3(
      "Intervals use the active nodes reported to this tab. Network and tab delays can affect them. GPU time is unavailable.",
      "按此页收到的运行状态估计，受网络和页面延迟影响。无法据此计算 GPU 用时。"
    ) }),
    groups.some((i3) => i3.stage === "gap" || i3.stage === "overlap") && /* @__PURE__ */ a3("p", { children: t3(
      "Concurrent nodes share one interval. Gaps have no identified active node.",
      "多个节点同时运行只计一段。未归因表示没有明确的运行节点。"
    ) })
  ] });
}
function RunProfile({ profile, lang }) {
  if (!profile) return null;
  const t3 = tr(lang);
  const { serverMs, queuedMs, beforeCacheMs, intervals, unavailable } = profile;
  const groups = totals(intervals);
  const total = groups.reduce((n2, row) => n2 + row.ms, 0);
  const largest = groups[0];
  const keyStat = largest ? stageName(largest.stage, lang) + " ≈ " + Math.round(100 * largest.ms / total) + "%" : queuedMs !== null ? t3("Queue ", "排队 ") + time(queuedMs, lang) : t3("Server clock", "服务端计时");
  return /* @__PURE__ */ a3("details", { class: "run-profile", children: [
    /* @__PURE__ */ a3("summary", { children: [
      /* @__PURE__ */ a3(Icon, { name: "timer", size: 15 }),
      /* @__PURE__ */ a3("span", { children: t3("Timing", "耗时明细") }),
      /* @__PURE__ */ a3("span", { class: "profile-key", children: keyStat })
    ] }),
    /* @__PURE__ */ a3("section", { class: "profile-server", "aria-label": t3("Server clock", "服务端计时"), children: [
      /* @__PURE__ */ a3("h3", { children: [
        t3("Server clock", "服务端计时"),
        " ",
        /* @__PURE__ */ a3("span", { children: time(serverMs, lang) })
      ] }),
      /* @__PURE__ */ a3("dl", { children: [
        beforeCacheMs !== null && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("Until cache report", "开始到缓存确认") }),
            /* @__PURE__ */ a3("dd", { children: time(beforeCacheMs, lang) })
          ] }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("After cache report", "缓存确认到结束") }),
            /* @__PURE__ */ a3("dd", { children: time(serverMs - beforeCacheMs, lang) })
          ] })
        ] }),
        queuedMs !== null && /* @__PURE__ */ a3("div", { class: "profile-queue", children: [
          /* @__PURE__ */ a3("dt", { children: t3("Queue wait · excluded", "排队等待（另计）") }),
          /* @__PURE__ */ a3("dd", { children: time(queuedMs, lang) })
        ] })
      ] })
    ] }),
    !!total && /* @__PURE__ */ a3(Observed, { timing: profile, lang, groups, total }),
    unavailable && /* @__PURE__ */ a3("p", { children: unavailable === "lag" ? t3(
      "Timing differs between the browser and server. The local estimate is hidden.",
      "浏览器与服务端的计时相差较大，已隐藏本地估计。"
    ) : unavailable === "limit" ? t3(
      "Too many state changes to show a complete trace.",
      "节点状态切换过多，无法展示完整区间。"
    ) : t3("No usable running intervals were observed.", "未观察到可用的节点运行区间。") }),
    /* @__PURE__ */ a3("p", { class: "profile-private", children: [
      /* @__PURE__ */ a3(Icon, { name: "lock", size: 12 }),
      t3("Cleared on reload. Excluded from exports.", "刷新后清除，不随票根导出。")
    ] })
  ] });
}

// src/RepeatExample.tsx
var examples = entries(exampleRuns);
function RepeatExample({ lang: l3, compact = false }) {
  const t3 = tr(l3);
  const [picked, show] = s2([]);
  const result2 = _2(null);
  d2(() => {
    if (picked.length && result2.current) {
      result2.current.focus({ preventScroll: true });
      result2.current.scrollIntoView({ block: "nearest" });
    }
  }, [picked]);
  return /* @__PURE__ */ a3("div", { class: "sample-report", children: [
    /* @__PURE__ */ a3("div", { class: "report-column", children: [
      /* @__PURE__ */ a3(
        Repeats,
        {
          demo: true,
          rows: examples,
          lang: l3,
          onPair: (a4, b) => show([a4, b]),
          onSelect: (entry) => show([entry])
        }
      ),
      picked.length > 0 && /* @__PURE__ */ a3("div", { class: "example-result", tabIndex: -1, ref: result2, children: [
        /* @__PURE__ */ a3("div", { class: "list-legend", children: [
          /* @__PURE__ */ a3("strong", { children: picked.length === 2 ? t3("First vs last", "首尾两次执行") : t3("Selected run", "所选记录") }),
          /* @__PURE__ */ a3("button", { class: "mini", onClick: () => show([]), children: [
            t3("Close", "关闭"),
            /* @__PURE__ */ a3(Icon, { name: "close", size: 15 })
          ] })
        ] }),
        picked.length === 1 && /* @__PURE__ */ a3(Ticket, { row: picked[0].slip, demo: true, lang: l3 }),
        picked.length === 2 && /* @__PURE__ */ a3(Comparison, { rows: picked.map((e3) => e3.slip), lang: l3 })
      ] })
    ] }),
    !compact && /* @__PURE__ */ a3("div", { class: "guide", children: [
      /* @__PURE__ */ a3("h2", { children: t3("How long does a run usually take?", "同样的设置，通常要跑多久？") }),
      /* @__PURE__ */ a3("p", { children: t3(
        "These five sample runs have the same recorded settings. The median gives the middle time even when a run takes longer.",
        "这五条示例的记录条件一致。按用时排序后，取中间那次的用时作为中位数，较慢的记录也会保留。"
      ) }),
      /* @__PURE__ */ a3("ol", { children: [
        /* @__PURE__ */ a3("li", { children: t3("Run the same workflow with a different seed.", "用同一工作流，更换种子后再运行。") }),
        /* @__PURE__ */ a3("li", { children: t3(
          "Check the output size, steps and video length.",
          "核对输出尺寸、采样步数和成片时长。"
        ) }),
        /* @__PURE__ */ a3("li", { children: t3(
          "Open Repeats in the sidebar, or open a session JSON here.",
          "在侧栏点击「复测」，或在本页打开整组 JSON。"
        ) })
      ] }),
      /* @__PURE__ */ a3(GroupPreview, { members: examples, lang: l3, hide: false, demo: true }),
      /* @__PURE__ */ a3("p", { class: "hint", children: t3(
        "Example data only. No performance claim is made about the listed hardware.",
        "以上均为示例数据，不代表所列显卡的实际性能。"
      ) })
    ] })
  ] });
}

// src/Panel.tsx
function Panel({ session: s3 }) {
  const [, tick] = s2(0);
  d2(() => s3.subscribe(() => tick((n2) => n2 + 1)), [s3]);
  const root = _2(null);
  const title = _2(null);
  const [screen, go] = s2("home");
  const [tab, switchTab] = s2("runs");
  const [selected, select] = s2(null);
  const [query, setQuery] = s2(emptyQuery);
  const [snapshot, snap] = s2(null);
  const [pair, setPair] = s2([]);
  const [outside, source] = s2(null);
  const [archive, snapshotExport] = s2([]);
  const [file, loaded] = s2(null);
  const [duelRows, hold] = s2([]);
  const [peer, setPeer] = s2();
  const [sampleView, sampleTab] = s2("run");
  const [demo, showDemo] = s2(false);
  const [removing, confirm] = s2(null);
  const [dark, theme] = s2(true);
  const l3 = s3.lang, t3 = tr(l3), home = screen === "home";
  const cur = s3.rows.find((e3) => e3.key === selected) ?? s3.rows[0];
  const r3 = demo ? demoA : cur?.slip;
  const base = s3.rows.find((e3) => e3.key === s3.baseline);
  const currentIsA = cur && base?.key === cur.key;
  const anchored = !demo && base && !currentIsA ? base : null;
  const options = s3.rows.filter((e3) => e3.key !== snapshot?.key && canShare(e3.slip));
  const headings = {
    archive: t3("Export runs", "导出记录"),
    home: t3("Receipts", "执行票根"),
    settings: t3("Settings", "设置"),
    check: t3("Check output", "核对输出"),
    choose: t3("Choose run A", "选择基准 A"),
    compare: t3("Compare runs", "对比两次执行"),
    share: t3("Share preview", "分享预览"),
    file: t3("Open locally", "在本地打开"),
    duel: t3("Compare groups", "复测组对比")
  };
  const changeTab = (next) => {
    switchTab(next);
    confirm(null);
  };
  const reset = (sample = false) => {
    snap(null);
    setPair([]);
    loaded(null);
    if (!sample) sampleTab("run");
    hold([]);
    setPeer(void 0);
    snapshotExport([]);
    source(null);
    confirm(null);
    showDemo(sample);
    go("home");
    if (sample) changeTab("runs");
  };
  const back = () => {
    if (screen === "share" && pair.length === 2) {
      go("compare");
      return;
    }
    if (home && !demo && tab !== "runs") {
      changeTab("runs");
      return;
    }
    if (!demo && selected !== null && (s3.rows[0]?.key === selected || !s3.rows.some((e3) => e3.key === selected)))
      select(null);
    reset(!home && demo);
  };
  const focusRun = (entry) => {
    select(entry.key === s3.rows[0]?.key ? null : entry.key);
    changeTab("runs");
    reset();
  };
  const compare = (a4, b, imported = false) => {
    source(imported ? a4 : null);
    setPair([a4, b]);
    confirm(null);
    go("compare");
  };
  const open = (dest) => {
    confirm(null);
    if (cur && !demo && ["check", "share", "choose"].includes(dest)) {
      select(cur.key);
      snap(cur);
    }
    if (dest === "choose" && demo) compare(demoA, demoB);
    else if (dest === "choose" && anchored && cur) compare(anchored.slip, cur.slip);
    else go(dest);
  };
  const openFile = () => {
    loaded(null);
    open("file");
  };
  const exportRows = (rows) => {
    snapshotExport(rows);
    open("archive");
  };
  const first = _2(true);
  d2(() => {
    const host = root.current?.getRootNode()?.host;
    if (host) {
      host.scrollTop = 0;
      if (host.getBoundingClientRect().top < 0)
        host.scrollIntoView({ block: "start", behavior: "instant" });
    }
    if (!first.current) title.current?.focus({ preventScroll: true });
    first.current = false;
  }, [screen, selected, demo, tab, file, sampleView]);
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
  const shareRows = pair.length ? pair : demo ? [demoA] : snapshot ? [snapshot.slip] : [];
  const currentVisible = !!snapshot && s3.rows.some((e3) => e3.key === snapshot.key);
  return /* @__PURE__ */ a3(
    "section",
    {
      ref: root,
      class: "rs panel " + (dark ? "dark" : "light"),
      lang: l3 === "zh" ? "zh-CN" : "en",
      "aria-label": "RenderSlip",
      onKeyDown: (e3) => {
        if (e3.key === "Escape" && !e3.defaultPrevented) {
          if (removing !== null) {
            e3.stopPropagation();
            confirm(null);
          } else if (!home || demo || tab !== "runs") {
            e3.stopPropagation();
            back();
          }
        } else if (e3.target?.matches("input,select,textarea,button,summary"))
          e3.stopPropagation();
      },
      children: [
        /* @__PURE__ */ a3("header", { class: "panel-header", children: [
          !home && /* @__PURE__ */ a3("button", { class: "square", "aria-label": t3("Back", "返回"), onClick: back, children: /* @__PURE__ */ a3(Icon, { name: "back", size: 19 }) }),
          /* @__PURE__ */ a3("h2", { tabIndex: -1, ref: title, children: home ? /* @__PURE__ */ a3(Brand, {}) : headings[screen] }),
          /* @__PURE__ */ a3(
            "button",
            {
              class: "square lang",
              lang: l3 === "en" ? "zh-CN" : "en",
              title: l3 === "en" ? "切换到中文" : "Switch to English",
              "aria-label": l3 === "en" ? "切换到中文" : "Switch to English",
              onClick: () => s3.toggleLanguage(),
              children: l3 === "en" ? "中文" : "English"
            }
          ),
          home && !demo && /* @__PURE__ */ a3(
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
        home && demo && /* @__PURE__ */ a3(
          "div",
          {
            class: "section-switch demo-switch",
            role: "group",
            "aria-label": t3("Sample views", "演示视图"),
            children: [
              /* @__PURE__ */ a3("button", { "aria-pressed": sampleView === "run", onClick: () => sampleTab("run"), children: t3("Run", "票根") }),
              /* @__PURE__ */ a3("button", { "aria-pressed": sampleView === "repeats", onClick: () => sampleTab("repeats"), children: t3("Repeats", "复测") }),
              /* @__PURE__ */ a3("button", { "aria-pressed": sampleView === "groups", onClick: () => sampleTab("groups"), children: t3("Groups", "组间对比") })
            ]
          }
        ),
        home && demo && sampleView === "repeats" && /* @__PURE__ */ a3(RepeatExample, { lang: l3, compact: true }),
        home && demo && sampleView === "groups" && /* @__PURE__ */ a3(GroupLab, { lang: l3, rows: exampleGroups, demo: true }),
        home && !demo && /* @__PURE__ */ a3($, { children: [
          s3.rows.length > 0 && /* @__PURE__ */ a3("div", { class: "section-switch", role: "group", "aria-label": t3("Run views", "记录视图"), children: [
            /* @__PURE__ */ a3("button", { "aria-pressed": tab === "runs", onClick: () => changeTab("runs"), children: [
              /* @__PURE__ */ a3(Icon, { name: "timer", size: 15 }),
              t3("Run", "票根")
            ] }),
            /* @__PURE__ */ a3("button", { "aria-pressed": tab === "history", onClick: () => changeTab("history"), children: [
              /* @__PURE__ */ a3(Icon, { name: "list", size: 15 }),
              t3("History", "历史")
            ] }),
            /* @__PURE__ */ a3("button", { "aria-pressed": tab === "repeats", onClick: () => changeTab("repeats"), children: [
              /* @__PURE__ */ a3(Icon, { name: "chart", size: 15 }),
              t3("Repeats", "复测")
            ] })
          ] }),
          /* @__PURE__ */ a3(CaptureBar, { session: s3 })
        ] }),
        home && !r3 && /* @__PURE__ */ a3(Empty, { session: s3, example: () => reset(true), onLoad: openFile }),
        home && !demo && r3 && tab === "history" && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(
            History,
            {
              rows: s3.rows,
              current: cur?.key,
              pinned: s3.baseline,
              lang: l3,
              query,
              change: setQuery,
              onSelect: focusRun,
              onExport: exportRows
            }
          ),
          /* @__PURE__ */ a3("button", { class: "full soft file-open", onClick: openFile, children: [
            /* @__PURE__ */ a3(Icon, { name: "folder" }),
            t3("Open receipt or session", "打开票根或整组记录")
          ] })
        ] }),
        home && !demo && r3 && tab === "repeats" && /* @__PURE__ */ a3(
          Repeats,
          {
            rows: s3.rows,
            lang: l3,
            hide: s3.hide,
            onMask: (v3) => s3.setHidden(v3),
            onSelect: focusRun,
            onDuel: () => {
              hold(s3.rows.map((e3) => e3.slip));
              setPeer(void 0);
              open("duel");
            },
            onPair: (a4, b) => compare(a4.slip, b.slip),
            onExport: exportRows
          }
        ),
        screen === "duel" && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("p", { class: "hint frozen-note", children: t3(
            "Snapshot of the current session. Later runs stay out of the comparison.",
            "已固定当前记录，新完成的任务不会混入对比。"
          ) }),
          /* @__PURE__ */ a3(
            GroupLab,
            {
              rows: duelRows,
              peer,
              onPeer: setPeer,
              hidden: s3.hide,
              onMask: (v3) => s3.setHidden(v3),
              lang: l3
            }
          )
        ] }),
        home && r3 && tab === "runs" && (!demo || sampleView === "run") && /* @__PURE__ */ a3($, { children: [
          !demo && selected !== null && cur?.key !== s3.rows[0]?.key && /* @__PURE__ */ a3(
            "button",
            {
              class: "recent",
              onClick: () => {
                select(null);
                confirm(null);
              },
              children: [
                /* @__PURE__ */ a3(Icon, { name: "history" }),
                t3("Back to latest", "回到最新一条")
              ]
            }
          ),
          /* @__PURE__ */ a3(Ticket, { row: r3, lang: l3, demo }),
          canShare(r3) && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "actions home-actions", children: [
              /* @__PURE__ */ a3("button", { class: "primary", onClick: () => open("share"), children: [
                /* @__PURE__ */ a3(Icon, { name: "export" }),
                t3("Share", "分享")
              ] }),
              /* @__PURE__ */ a3("button", { onClick: () => open("choose"), children: [
                /* @__PURE__ */ a3(Icon, { name: "compare" }),
                anchored ? t3("Compare to A", "与 A 对比") : t3("Compare", "对比")
              ] })
            ] }),
            !demo && isTimed(r3) && /* @__PURE__ */ a3("div", { class: "run-tools", children: [
              isSample(r3) && r3.files === 1 && /* @__PURE__ */ a3("button", { class: "mini", onClick: () => open("check"), children: [
                /* @__PURE__ */ a3(Icon, { name: r3.confirmed ? "check" : "checkFile", size: 15 }),
                r3.confirmed ? t3("Edit checks", "修改核对结果") : t3("Check output", "核对输出")
              ] }),
              /* @__PURE__ */ a3(
                "button",
                {
                  class: "mini",
                  "aria-pressed": !!currentIsA,
                  onClick: () => s3.pin(currentIsA ? null : cur.key),
                  children: [
                    /* @__PURE__ */ a3(Icon, { name: "pin", size: 15 }),
                    currentIsA ? t3("Unpin A", "取消固定 A") : anchored ? t3("Replace A", "替换基准 A") : t3("Pin as A", "设为基准 A")
                  ]
                }
              )
            ] })
          ] }),
          anchored && /* @__PURE__ */ a3("div", { class: "baseline-line", children: [
            /* @__PURE__ */ a3("button", { class: "mini", onClick: () => focusRun(anchored), children: [
              /* @__PURE__ */ a3(Icon, { name: "pin", size: 14 }),
              "A · ",
              modelLabel(anchored.slip, l3),
              " ·",
              " ",
              timeText(anchored.slip, l3)
            ] }),
            /* @__PURE__ */ a3(
              "button",
              {
                class: "mini",
                "aria-label": t3("Unpin baseline", "取消固定基准"),
                onClick: () => s3.pin(null),
                children: /* @__PURE__ */ a3(Icon, { name: "close", size: 14 })
              }
            )
          ] }),
          currentIsA && !demo && /* @__PURE__ */ a3("p", { class: "pin-hint", role: "status", children: t3(
            "Baseline saved. The next run can be compared in one click.",
            "已固定基准。跑完下一次即可一键对比。"
          ) }),
          !demo && cur && /* @__PURE__ */ a3(RunProfile, { lang: l3, profile: s3.profile(cur.key) }, cur.key),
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
                  onClick: () => exportRows(s3.rows),
                  "aria-label": t3("Export CSV / JSON", "导出 CSV / JSON"),
                  title: t3("Export CSV or session JSON", "导出 CSV 或整组 JSON"),
                  children: [
                    /* @__PURE__ */ a3(Icon, { name: "download", size: 14 }),
                    "CSV / JSON"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ a3(
              RunList,
              {
                rows: s3.rows.slice(0, 3),
                current: cur?.key,
                pinned: s3.baseline,
                lang: l3,
                onSelect: focusRun
              }
            ),
            s3.rows.length > 3 && /* @__PURE__ */ a3("button", { class: "full soft", onClick: () => changeTab("history"), children: [
              t3("View all runs", "查看全部记录"),
              " (",
              s3.rows.length,
              ")",
              /* @__PURE__ */ a3(Icon, { name: "next", size: 14 })
            ] }),
            /* @__PURE__ */ a3("div", { class: "history-tools", children: removing !== cur?.key ? /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("button", { class: "mini", onClick: () => reset(true), children: t3("Try sample", "查看示例") }),
              /* @__PURE__ */ a3(
                "button",
                {
                  class: "mini",
                  onClick: () => {
                    select(cur.key);
                    confirm(cur.key);
                  },
                  children: [
                    /* @__PURE__ */ a3(Icon, { name: "trash", size: 14 }),
                    t3("Remove selected", "移除选中记录")
                  ]
                }
              )
            ] }) : /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("button", { class: "mini", onClick: () => confirm(null), children: t3("Cancel", "取消") }),
              /* @__PURE__ */ a3(
                "button",
                {
                  class: "mini danger",
                  onClick: () => {
                    if (removing !== null) s3.remove(removing);
                    confirm(null);
                    select(null);
                  },
                  children: t3("Confirm removal", "确认移除")
                }
              )
            ] }) })
          ] })
        ] }),
        screen === "file" && (file ? /* @__PURE__ */ a3(
          SessionViewer,
          {
            runs: file.rows,
            direct: !file.journal,
            peer: file.peer,
            startAt: file.group ? "repeats" : void 0,
            lang: l3,
            hide: s3.hide,
            onClose: () => reset()
          }
        ) : /* @__PURE__ */ a3(
          ImportReceipt,
          {
            lang: l3,
            onRead: (rows) => loaded({ rows, journal: false }),
            onJournal: (rows, group) => loaded({ rows, group, journal: true }),
            onTwo: (rows, peer2) => loaded({ rows, peer: peer2, journal: true })
          }
        )),
        screen === "archive" && /* @__PURE__ */ a3(Archive, { session: s3, input: archive }),
        screen === "settings" && /* @__PURE__ */ a3(
          Settings,
          {
            session: s3,
            onLoad: openFile,
            onClear: () => {
              setQuery(emptyQuery);
              select(null);
              changeTab("runs");
            }
          }
        ),
        screen === "check" && snapshot && (currentVisible ? /* @__PURE__ */ a3(
          Check,
          {
            row: snapshot.slip,
            lang: l3,
            onSave: (next) => {
              s3.update(snapshot.key, next);
              back();
            }
          }
        ) : /* @__PURE__ */ a3("p", { class: "hint", role: "alert", children: t3(
          "This run has left the 30-run history. Return to the latest receipt.",
          "这条记录已移出最近 30 条。请返回查看最新票根。"
        ) })),
        screen === "choose" && snapshot && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "choose-current", children: [
            /* @__PURE__ */ a3("b", { children: "B" }),
            /* @__PURE__ */ a3("span", { children: modelLabel(snapshot.slip, l3) }),
            /* @__PURE__ */ a3("strong", { children: timeText(snapshot.slip, l3) })
          ] }),
          /* @__PURE__ */ a3("p", { class: "hint", children: t3("Use a local or shared receipt as A.", "选择一条本地记录或导入票根作为基准 A。") }),
          !!options.length && /* @__PURE__ */ a3(
            RunList,
            {
              rows: options,
              pinned: s3.baseline,
              lang: l3,
              onSelect: (entry) => compare(entry.slip, snapshot.slip)
            }
          ),
          /* @__PURE__ */ a3(ImportReceipt, { lang: l3, single: true, onRead: (rows) => compare(rows[0], snapshot.slip, true) })
        ] }),
        screen === "compare" && pair.length === 2 && /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "actions", children: [
            /* @__PURE__ */ a3("button", { class: "primary", onClick: () => go("share"), children: [
              /* @__PURE__ */ a3(Icon, { name: "export" }),
              t3("Share pair", "分享对比")
            ] }),
            !demo && /* @__PURE__ */ a3("button", { onClick: () => setPair([...pair].reverse()), children: [
              /* @__PURE__ */ a3(Icon, { name: "swap" }),
              t3("Swap", "交换")
            ] })
          ] }),
          outside && /* @__PURE__ */ a3("p", { class: "hint", children: [
            t3("Imported run", "外部记录"),
            " ",
            pair[0] === outside ? "A" : "B",
            " ·",
            " ",
            t3("Self-reported", "用户自报")
          ] }),
          /* @__PURE__ */ a3(Comparison, { rows: pair, lang: l3 }),
          snapshot && !demo && /* @__PURE__ */ a3(
            "button",
            {
              class: "full soft",
              onClick: () => {
                setPair([]);
                source(null);
                go("choose");
              },
              children: t3("Choose another baseline", "更换对比基准")
            }
          )
        ] }),
        screen === "share" && shareRows.length > 0 && /* @__PURE__ */ a3(Share, { input: shareRows, lang: l3, demo, hide: s3.hide, onHide: (v3) => s3.setHidden(v3) }),
        home && !demo && /* @__PURE__ */ a3("div", { class: "foot", children: [
          /* @__PURE__ */ a3(Icon, { name: "lock", size: 13 }),
          s3.memoryOnly ? t3("Memory only", "仅在内存中") : t3("Stored in this tab", "仅保留在当前标签页")
        ] })
      ]
    }
  );
}

// src/common.css
var common_default = ".rs {\n  --ink: #122835;\n  --teal: #127476;\n  --paper-shadow: 0 2px 3px #16334507, 0 12px 28px -18px #1434492a;\n  --sheet: #fcfaf3;\n  --signal: #ff743d;\n  --hot: #af3710;\n  --night: #0d202b;\n  --sans: Inter, 'Segoe UI', 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif;\n  --mono: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;\n  --text: #122e3e;\n  --muted: #506570;\n  --line: #d3dfe4;\n  --base: #edf2f4;\n  --surface: #fff;\n  --tint: #e0e9ed;\n  --accent: #a33510;\n  --edge: #b7c8d0;\n  --focus: #b33c0e;\n  --act: #ff783e;\n  --danger: #ab261c;\n  --ok: #097250;\n  --dim: #4d616b;\n  color-scheme: light;\n  font: 400 14px/1.5 var(--sans);\n  color: var(--text);\n  font-variant-numeric: tabular-nums;\n  text-align: start;\n  letter-spacing: 0;\n  box-sizing: border-box;\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n  overflow-wrap: anywhere;\n}\n.rs.dark {\n  color-scheme: dark;\n  --base: #111b27;\n  --teal: #74d4cc;\n  --paper-shadow: 0 14px 38px -21px #0005;\n  --surface: #1a2836;\n  --text: #f0f5f9;\n  --muted: #b2c3cf;\n  --line: #304251;\n  --edge: #52697b;\n  --tint: #243745;\n  --accent: #ffa277;\n  --focus: #ff995c;\n  --act: #ff864c;\n  --danger: #ffa598;\n  --ok: #6fdaab;\n  --dim: #b2babe;\n}\n.rs *,\n.rs *:before,\n.rs *:after {\n  box-sizing: border-box;\n}\n.rs :where(h1, h2, h3, p, figure, dl, dt, dd, fieldset, legend, ul) {\n  margin: 0;\n  padding: 0;\n}\n.rs :where(button, textarea, select, input) {\n  font: inherit;\n  color: inherit;\n  letter-spacing: inherit;\n  margin: 0;\n}\n.rs :where(svg) {\n  display: block;\n  flex: none;\n}\n.rs :where(button, a, summary, label.choice) {\n  -webkit-tap-highlight-color: transparent;\n  touch-action: manipulation;\n}\n.rs :where(button, a, summary, select, input[type='checkbox'], .choice) {\n  cursor: pointer;\n}\n.rs :where(button, a, summary, textarea, select, input):focus-visible {\n  outline: 3px solid var(--focus);\n  outline-offset: 3px;\n}\n.rs a {\n  color: inherit;\n  text-decoration-thickness: 1px;\n  text-underline-offset: 3px;\n}\n.rs :where(button, .link-button) {\n  background: var(--surface);\n  color: var(--text);\n  border: 1px solid var(--edge);\n  padding: 8px 12px;\n  border-radius: 9px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  font-size: 13px;\n  line-height: 1.3;\n  font-weight: 600;\n  text-decoration: none;\n  min-height: 38px;\n  transition:\n    background 0.14s,\n    border-color 0.14s,\n    transform 0.14s;\n  min-width: 0;\n}\n.rs button:hover,\n.rs .link-button:hover {\n  background: var(--tint);\n  border-color: var(--muted);\n}\n.rs button:active,\n.rs .link-button:active {\n  transform: translateY(1px);\n}\n.rs button:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n.rs button.primary,\n.rs .link-button.primary {\n  color: #23170f;\n  border-color: var(--act);\n  background: var(--act);\n  font-weight: 700;\n}\n.rs button.primary:hover,\n.rs .link-button.primary:hover {\n  background: #ff9c66;\n  border-color: #ff9c66;\n}\n.rs button.soft {\n  border-color: transparent;\n  background: transparent;\n  color: var(--muted);\n}\n.rs button.soft:hover {\n  background: var(--tint);\n  color: var(--text);\n}\n.rs button.danger {\n  color: var(--danger);\n}\n.rs .actions {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 7px;\n}\n.rs .actions > :only-child,\n.rs .actions > :last-child:nth-child(odd) {\n  grid-column: 1/-1;\n}\n.rs .actions > button {\n  padding-inline: 6px;\n}\n.rs .mark,\n.rs .mark svg {\n  display: block;\n  width: 1.42em;\n  height: 1.42em;\n  flex: none;\n}\n.rs .brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35em;\n  font-size: 18px;\n  letter-spacing: -0.045em;\n  font-weight: 725;\n  line-height: 1;\n}\n.rs .hint {\n  font-size: 13px;\n  line-height: 1.6;\n  color: var(--muted);\n  margin: 10px 0;\n}\n.rs .choice {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  line-height: 1.5;\n  min-height: 30px;\n  padding: 5px 0;\n  font-size: 13px;\n  font-weight: 500;\n}\n.rs .choice input {\n  flex: none;\n  accent-color: var(--accent);\n  width: 17px;\n  height: 17px;\n  margin-top: 1px;\n}\n.rs .print {\n  display: block;\n  width: 100%;\n  height: auto;\n  aspect-ratio: 16/9;\n  border-radius: 10px;\n  box-shadow: 0 3px 10px #162e3814;\n}\n.rs .share-tools {\n  margin-top: 13px;\n}\n.rs .share-tools .actions {\n  margin-top: 10px;\n}\n.rs .share-tools .link-button {\n  width: 100%;\n  margin-top: 10px;\n}\n.rs .announce {\n  color: var(--accent);\n  font-size: 13px;\n  font-weight: 550;\n  line-height: 1.45;\n}\n.rs .announce:not(:empty) {\n  margin: 9px 0;\n}\n.rs .manual {\n  display: block;\n  width: 100%;\n  min-height: 100px;\n  border: 1px solid var(--edge);\n  background: var(--surface);\n  border-radius: 8px;\n  font: 12px/1.45 var(--mono);\n  padding: 9px;\n}\n.rs details {\n  border-top: 1px solid var(--line);\n  margin: 14px 0;\n}\n.rs summary {\n  font-size: 13px;\n  font-weight: 600;\n  list-style: none;\n  display: flex;\n  gap: 6px;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 0;\n}\n.rs summary::-webkit-details-marker {\n  display: none;\n}\n.rs summary:after {\n  content: '';\n  height: 7px;\n  width: 7px;\n  border-right: 1.6px solid;\n  border-bottom: 1.6px solid;\n  transform: rotate(45deg);\n  margin: -4px 6px 0 0;\n}\n.rs details[open] > summary:after {\n  transform: rotate(225deg);\n  margin: 4px 6px 0 0;\n}\n.rs .data-table {\n  border-collapse: collapse;\n  table-layout: fixed;\n  width: 100%;\n  font-size: 12px;\n  line-height: 1.42;\n  text-align: start;\n}\n.rs .data-table th,\n.rs .data-table td {\n  padding: 8px 4px;\n  text-align: left;\n  border-bottom: 1px solid var(--line);\n  vertical-align: top;\n}\n.rs .data-table td {\n  font-weight: 550;\n}\n.rs .data-table th {\n  font-weight: 450;\n  color: var(--muted);\n}\n.rs .data-table th:first-child {\n  width: 42%;\n}\n.rs .data-table.paired th:first-child {\n  width: 30%;\n}\n.rs .data-table thead th {\n  color: var(--text);\n  font-weight: 650;\n}\n.rs .data-table .diff td {\n  color: var(--accent);\n  font-weight: 660;\n}\n.rs .data-table .diff {\n  background: color-mix(in srgb, var(--act) 6%, transparent);\n}\n.rs .bars {\n  display: grid;\n  gap: 16px;\n  margin: 20px 0 13px;\n}\n.rs .bars > div > div {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 500;\n}\n.rs .bars b {\n  color: var(--accent);\n}\n.rs .bars strong {\n  margin-left: auto;\n  text-align: right;\n}\n.rs .bar {\n  display: block;\n  height: 6px;\n  background: var(--line);\n  border-radius: 3px;\n  overflow: hidden;\n  margin-top: 8px;\n}\n.rs .bar span {\n  display: block;\n  height: 100%;\n  background: var(--muted);\n  border-radius: inherit;\n}\n.rs .bars > div + div .bar span {\n  background: var(--signal);\n}\n.rs .delta {\n  font-size: 17px;\n  font-weight: 650;\n  letter-spacing: -0.015em;\n}\n.rs .ribbon {\n  position: absolute;\n  pointer-events: none;\n  display: block;\n  overflow: hidden;\n}\n.rs .ribbon svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n@media (prefers-reduced-motion: reduce) {\n  .rs *,\n  .rs *:before,\n  .rs *:after {\n    transition: none !important;\n    animation: none !important;\n  }\n}\n@media (forced-colors: active) {\n  .rs button {\n    border: 1px solid ButtonText;\n  }\n  .rs .bar span,\n  .rs .r-status {\n    background: CanvasText;\n  }\n}\n.rs .import {\n  margin: 14px 0;\n}\n.rs .import > button {\n  width: 100%;\n}\n.rs .paste {\n  display: flex;\n  gap: 8px;\n  margin: 10px 0;\n}\n.rs .paste input {\n  background: var(--surface);\n  min-width: 0;\n  width: 100%;\n  border: 1px solid var(--edge);\n  border-radius: 9px;\n  font-size: 13px;\n  padding: 7px 10px;\n}\n.rs .paste input::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n.rs .paste button {\n  flex: none;\n}\n.rs .share-tools .offline {\n  display: flex;\n  margin: 4px auto 0;\n}\n\n.rs [hidden] {\n  display: none !important;\n}\n.rs button.mini {\n  min-height: 32px;\n  border: none;\n  background: transparent;\n  color: var(--muted);\n  border-radius: 7px;\n  font-size: 12px;\n  font-weight: 560;\n  padding: 5px 7px;\n  gap: 5px;\n}\n.rs .mini:hover:not(:disabled),\n.rs .mini[aria-pressed='true'] {\n  background: var(--tint);\n  color: var(--text);\n}\n.rs .mini[aria-pressed='true'] {\n  color: var(--accent);\n}\n.rs .mini.danger {\n  color: var(--danger);\n}\n.rs .delta-line,\n.rs .compare-controls,\n.rs .judgement {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.rs .delta-line {\n  flex-wrap: wrap;\n  row-gap: 4px;\n}\n.rs .percent {\n  font: 600 13px/1.45 var(--mono);\n  color: var(--accent);\n  padding-inline-start: 10px;\n  border-left: 1px solid var(--edge);\n}\n.rs .judgement {\n  align-items: flex-start;\n  color: var(--muted);\n  margin: 12px 0 18px;\n  font-size: 13px;\n  line-height: 1.55;\n  gap: 7px;\n}\n.rs .judgement svg {\n  color: var(--accent);\n  margin-top: 2px;\n}\n.rs .judgement.match svg {\n  color: var(--ok);\n}\n.rs .compare-controls {\n  border-top: 1px solid var(--line);\n  padding: 9px 1px 3px;\n  justify-content: space-between;\n  font-size: 13px;\n}\n.rs .compare-controls strong {\n  font-weight: 620;\n}\n.rs .comp {\n  margin-bottom: 18px;\n}\n.rs .section-switch {\n  display: grid;\n  grid-auto-flow: column;\n  grid-auto-columns: minmax(0, 1fr);\n  border-bottom: 1px solid var(--line);\n  gap: 4px;\n}\n.rs .section-switch button {\n  padding: 6px 0;\n  font-size: 13px;\n  font-weight: 540;\n  background: none;\n  color: var(--muted);\n  gap: 6px;\n  border: none;\n  border-radius: 5px 5px 0 0;\n  position: relative;\n}\n.rs .section-switch button:hover {\n  color: var(--text);\n  background: var(--tint);\n}\n.rs .section-switch button[aria-pressed='true'] {\n  color: var(--text);\n  font-weight: 650;\n}\n.rs .section-switch button[aria-pressed='true'] svg {\n  color: var(--accent);\n}\n.rs .section-switch button[aria-pressed='true']:after {\n  content: '';\n  position: absolute;\n  inset: auto 0 -1px;\n  height: 2px;\n  background: var(--act);\n}\n.rs .baseline-line,\n.rs .pin-tag,\n.rs .baseline-line > span {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--accent);\n}\n.rs .baseline-line {\n  background: color-mix(in srgb, var(--act) 8%, transparent);\n  justify-content: space-between;\n  padding: 1px 3px 1px 7px;\n  border-radius: 7px;\n  margin: 6px 0;\n}\n.rs .baseline-line .mini:first-child {\n  padding-inline-start: 0;\n  color: inherit;\n}\n.rs .baseline-line .mini:last-child {\n  flex: none;\n}\n.rs .pin-tag {\n  margin-top: 5px;\n  font-size: 11.5px;\n}\n.rs .runlist .pin-tag svg {\n  color: inherit;\n}\n.rs .filters {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 7px;\n  margin: 6px 0;\n}\n.rs .filters .find,\n.rs .filters select {\n  border: 1px solid var(--edge);\n  border-radius: 8px;\n  font-size: 13px;\n  min-height: 37px;\n  min-width: 0;\n  background: var(--surface);\n  color: var(--text);\n  padding: 6px 7px;\n}\n.rs .filters .find {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding-inline: 11px;\n  color: var(--muted);\n  grid-column: 1/-1;\n}\n.rs .find input {\n  font-size: inherit;\n  min-width: 0;\n  width: 100%;\n  background: none;\n  outline: none;\n  border: 0;\n  padding: 0;\n  color: var(--text);\n}\n.rs .find input::placeholder {\n  color: var(--muted);\n  opacity: 1;\n}\n.rs .find:focus-within {\n  outline: 2px solid var(--focus);\n  outline-offset: 2px;\n}\n.rs .list-legend {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 3px;\n  font-size: 12px;\n  color: var(--muted);\n  min-height: 38px;\n}\n.rs .list-legend strong {\n  color: var(--text);\n  font-size: 14px;\n}\n.rs .list-legend [role='status'] {\n  margin-inline-end: auto;\n}\n.rs .list-legend .mini:last-child {\n  color: var(--accent);\n}\n.rs .list-legend .mini:first-child {\n  margin-left: -5px;\n}\n.rs .list-legend > .mini:disabled {\n  color: var(--muted);\n}\n.rs .journal .runlist li + li {\n  border-top: 1px solid var(--line);\n}\n.rs .journal .runlist button {\n  border-radius: 6px;\n  padding-block: 12px;\n}\n.rs .empty-message {\n  padding: 20px 8px 12px;\n  text-align: center;\n}\n.rs .empty-message svg {\n  margin: 0 auto 12px;\n  color: var(--accent);\n}\n.rs .empty-message h3 {\n  font-size: 17px;\n  letter-spacing: -0.015em;\n}\n.rs .import {\n  border-radius: 8px;\n}\n.rs .import.dragging {\n  outline: 2px dashed var(--accent);\n  outline-offset: 5px;\n  background: color-mix(in srgb, var(--act) 8%, transparent);\n}\n.rs .pick-run {\n  grid-column: 1/-1;\n  max-height: min(44vh, 360px);\n  overflow: auto;\n  scrollbar-width: thin;\n  padding: 4px 7px;\n}\n.rs .pick-run h3 {\n  font-size: 14px;\n  margin-bottom: 6px;\n}\n.rs .file-history .hint {\n  margin: 2px 0 12px;\n}\n.rs .file-history .section-switch {\n  margin-bottom: 14px;\n}\n.rs .file-detail > .list-legend {\n  margin-bottom: 12px;\n}\n.rs .file-detail > .actions {\n  margin-top: 16px;\n}\n.rs .share-more {\n  margin: 10px 0 0;\n  border-bottom: 1px solid var(--line);\n}\n.rs .share-more .actions {\n  margin-top: 0;\n}\n.rs .share-more[open] {\n  padding-bottom: 9px;\n}\n.rs .share-main .soft {\n  color: var(--text);\n  border-color: var(--line);\n  font-weight: 550;\n}\n.rs .share-main .soft:hover {\n  background: var(--tint);\n  border-color: var(--edge);\n}\n.rs .share-tools .announce:empty {\n  display: none;\n}\n.rs .share-tools .choice {\n  align-items: center;\n}\n.rs .share-tools .choice input {\n  margin: 0;\n}\n.rs .manual:focus {\n  outline: 2px solid var(--focus);\n}\n.rs .session-view:focus,\n.rs .example-result:focus {\n  outline: none;\n}\n.rs .example-result,\n.rs .session-view {\n  scroll-margin-top: 18px;\n}\n";

// src/journal.css
var journal_default = ".rs .ticket {\n  --pad: clamp(14px, 5.6cqw, 24px);\n  position: relative;\n  color: var(--ink);\n  background: var(--sheet);\n  border-radius: 14px;\n  box-shadow:\n    0 2px 4px #1128300c,\n    0 10px 28px -10px #06192624;\n  isolation: isolate;\n}\n.rs .ticket-head {\n  color: #fcfaf4;\n  position: relative;\n  overflow: hidden;\n  background: #102732;\n  border-radius: 13px 13px 0 0;\n  padding: var(--pad);\n  isolation: isolate;\n}\n.rs .ticket-head:after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  border: 1px solid #ffffff0d;\n  z-index: -1;\n}\n.rs .ticket-head .ribbon {\n  width: 79%;\n  height: auto;\n  bottom: -3%;\n  right: -23%;\n  opacity: 0.93;\n  z-index: -2;\n  mask-image: linear-gradient(to right, transparent 0%, #0003 14%, #000 42%);\n}\n.rs .ticket-head:before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  background:\n    linear-gradient(90deg, #122b39 1%, #122b39c9 40%, #0c1d2700 83%),\n    linear-gradient(0deg, #0f222ff0 2%, #0e233100 36%);\n}\n.rs .ticket-kicker {\n  display: flex;\n  gap: 10px;\n  align-items: baseline;\n  font-weight: 550;\n  font-size: 12px;\n  line-height: 1.4;\n  color: #c1d2da;\n}\n.rs .ticket-kicker > span + span {\n  font: 500 10px/1 var(--mono);\n  letter-spacing: 0.065em;\n  opacity: 0.9;\n}\n.rs .digits {\n  display: block;\n  width: max-content;\n  max-width: 100%;\n  margin: 9px 0 18px -2px;\n  font:\n    700 clamp(38px, 17.7cqw, 76px)/1 'Inter',\n    'Segoe UI',\n    Arial,\n    sans-serif;\n  letter-spacing: -0.06em;\n  text-shadow: 0 2px 14px #0c1e298c;\n}\n.rs .digits.longer {\n  font-size: clamp(30px, 12.5cqw, 58px);\n}\n.rs .digits.wording {\n  font: 660 clamp(22px, 8.6cqw, 34px)/1.25 var(--sans);\n  letter-spacing: -0.02em;\n  margin: 14px 0 17px;\n}\n.rs .ticket-label {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px 9px;\n  font-size: 14px;\n  line-height: 1.4;\n  font-weight: 600;\n  color: #f5f6f3;\n}\n.rs .ticket-label i {\n  height: 11px;\n  border-right: 1px solid #79929c;\n}\n.rs .ticket-body {\n  padding: calc(var(--pad) - 1px) var(--pad) 13px;\n}\n.rs .ticket-body dl {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.rs .ticket-body dl div,\n.rs .factor {\n  display: flex;\n  gap: 12px;\n  align-items: baseline;\n  justify-content: space-between;\n  font-size: 13px;\n  line-height: 1.45;\n}\n.rs .ticket-body dt {\n  flex: none;\n  color: #536268;\n  font-size: 12px;\n}\n.rs .ticket-body dd {\n  text-align: right;\n  font-weight: 610;\n}\n.rs .factor {\n  margin: 14px 0 0;\n  padding: 9px 0 0;\n  border-top: 1px solid #deded6;\n  font-size: 12px;\n  color: #4e606a;\n}\n.rs .factor strong {\n  font-size: 16px;\n  color: #a7370e;\n}\n.rs .tear {\n  height: 1px;\n  margin: 15px calc(0px - var(--pad)) 13px;\n  background: repeating-linear-gradient(90deg, #bbc5c4 0 5px, transparent 5px 10px);\n  position: relative;\n}\n.rs .tear:before,\n.rs .tear:after {\n  content: '';\n  display: block;\n  position: absolute;\n  top: -7px;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--base);\n}\n.rs .tear:before {\n  left: -8px;\n}\n.rs .tear:after {\n  right: -8px;\n}\n.rs .evidence {\n  display: flex;\n  gap: 5px;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  color: #455861;\n  font-size: 11.5px;\n  font-weight: 500;\n  line-height: 1.4;\n}\n.rs .evidence span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n.rs .runlist {\n  list-style: none;\n  margin: 0 -5px;\n}\n.rs .runlist button {\n  display: grid;\n  grid-template-columns: 6px minmax(0, 1fr) 14px;\n  gap: 8px;\n  text-align: left;\n  width: 100%;\n  padding: 10px 8px;\n  border: none;\n  background: transparent;\n  font-weight: 400;\n}\n.rs .runlist button[aria-current],\n.rs .runlist button:hover {\n  background: var(--tint);\n}\n.rs .r-line {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 5px;\n  font-size: 13px;\n}\n.rs .r-line b {\n  font-weight: 620;\n}\n.rs .r-line strong {\n  font-weight: 600;\n  text-align: right;\n}\n.rs .r-status {\n  display: block;\n  width: 6px;\n  height: 6px;\n  align-self: start;\n  margin-top: 6px;\n  border-radius: 50%;\n  background: var(--muted);\n}\n.rs .r-status.sampled {\n  background: var(--signal);\n}\n.rs .r-status.failed,\n.rs .r-status.cancelled,\n.rs .r-status.oom {\n  background: var(--danger);\n}\n.rs .r-status.exported {\n  background: var(--teal);\n}\n.rs .r-detail {\n  display: block;\n  color: var(--muted);\n  font-size: 11.5px;\n  line-height: 1.45;\n  margin-top: 4px;\n}\n.rs .runlist svg {\n  color: var(--muted);\n}\n\n.rs .sample-count {\n  font-size: 13px;\n  color: var(--muted);\n  margin: 6px 0 13px;\n}\n.rs .group-report {\n  container-type: inline-size;\n  background: var(--surface);\n  padding: 16px clamp(12px, 4cqw, 22px) 0;\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  margin-bottom: 15px;\n  box-shadow: 0 3px 8px -4px #11243312;\n}\n.rs .group-heading,\n.rs .trend figcaption {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n.rs .group-heading h3 {\n  font-size: 17px;\n  line-height: 1.35;\n  letter-spacing: -0.025em;\n  font-weight: 670;\n}\n.rs .group-heading > span {\n  font-size: 12px;\n  font-weight: 580;\n  color: var(--muted);\n  flex: none;\n}\n.rs .group-by {\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--muted);\n  margin-top: 3px;\n}\n.rs .group-stats {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px 6px;\n  border-top: 1px solid var(--line);\n  margin: 15px 0 4px;\n  padding-top: 12px;\n}\n.rs .group-stats div:first-child {\n  grid-column: 1/-1;\n}\n.rs .group-stats dt {\n  font-size: 12px;\n  color: var(--muted);\n  font-weight: 500;\n}\n.rs .group-stats dd {\n  font-size: clamp(13px, 5.9cqw, 18px);\n  font-weight: 630;\n  letter-spacing: -0.02em;\n  line-height: 1.25;\n  margin-top: 3px;\n}\n.rs .group-stats div:first-child dd {\n  font-size: clamp(24px, 11.4cqw, 36px);\n  letter-spacing: -0.045em;\n  color: var(--text);\n}\n.rs .group-stats div:first-child dt {\n  color: var(--accent);\n  font-weight: 620;\n}\n.rs .trend {\n  margin: 13px 0 16px;\n}\n\n.rs .trend svg {\n  width: 100%;\n  height: auto;\n  display: block;\n  overflow: visible;\n}\n.rs .graph-area {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  align-items: stretch;\n  column-gap: 9px;\n  margin: 7px 0;\n}\n.rs .graph-labels {\n  font: 500 clamp(10px, 3.5cqw, 12px)/1 var(--mono);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  color: var(--muted);\n  text-align: end;\n}\n.rs .graph-labels span {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  height: 22%;\n}\n.rs .graph-labels.flat {\n  justify-content: center;\n}\n.rs .trace {\n  position: relative;\n  align-self: center;\n  border-radius: 3px;\n}\n.rs .trace input[type='range'] {\n  appearance: none;\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  cursor: crosshair;\n  touch-action: pan-y;\n}\n.rs .trace input[type='range']::-webkit-slider-thumb {\n  appearance: none;\n  width: 7.6923%;\n  height: 32px;\n}\n.rs .trace input[type='range']::-moz-range-thumb {\n  width: 7.6923%;\n  height: 32px;\n}\n.rs .trace:has(input:focus-visible) {\n  outline: 2px solid var(--focus);\n  outline-offset: 3px;\n}\n.rs .trend figcaption strong {\n  color: var(--text);\n  font-size: 12px;\n  font-weight: 600;\n  text-align: start;\n}\n.rs .trend figcaption span {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n}\n.rs .trend figcaption span:before {\n  content: '';\n  display: inline-block;\n  width: 17px;\n  border-top: 1px dashed;\n}\n.rs .plot-range {\n  display: flex;\n  justify-content: space-between;\n  gap: 10px;\n  font-size: 11px;\n  color: var(--muted);\n  grid-column: 2;\n}\n\n.rs .trend figcaption {\n  font-size: 11px;\n  color: var(--muted);\n  line-height: 1.5;\n  text-align: center;\n}\n.rs .group-report .actions > button {\n  font-size: 12px;\n  padding-inline: 3px;\n  gap: 5px;\n  line-height: 1.34;\n}\n.rs .group-report details {\n  margin: 13px 0 0;\n}\n.rs .group-report summary {\n  font-weight: 550;\n  color: var(--muted);\n}\n.rs .group-report details[open] {\n  padding-bottom: 6px;\n}\n.rs .group-report details + details {\n  margin-top: 0;\n}\n.rs .group-report .group-copy :is(.actions, .share-series) > button {\n  width: 100%;\n  margin-bottom: 7px;\n}\n.rs .group-report .group-copy .choice {\n  padding: 0 0 8px;\n}\n.rs .group-report .manual {\n  margin-bottom: 8px;\n}\n.rs .repeat-rules p {\n  margin-top: 0;\n}\n@container (min-width:360px) {\n  .rs .group-report .group-stats {\n    grid-template-columns: 1.3fr 1fr 1fr;\n    align-items: baseline;\n    column-gap: 12px;\n  }\n  .rs .group-report .group-stats div:first-child {\n    grid-column: auto;\n  }\n  .rs .group-report .group-stats div:first-child dd {\n    font-size: clamp(21px, 5.6cqw, 34px);\n  }\n  .rs .group-report .group-stats dd {\n    font-size: clamp(16px, 4.2cqw, 24px);\n  }\n  .rs .group-report .actions > button {\n    font-size: 14px;\n  }\n  .rs .group-report .trend figcaption,\n  .rs .group-report .plot-range {\n    font-size: 12px;\n  }\n  .rs .group-report .trend figcaption strong {\n    font-size: 14px;\n  }\n}\n@container (max-width:285px) {\n  .rs .filters select {\n    font-size: 12px;\n    padding-inline: 4px;\n  }\n  .rs .section-switch button {\n    font-size: 12px;\n    gap: 4px;\n  }\n  .rs .group-report .actions {\n    grid-template-columns: repeat(auto-fit, minmax(min(110px, 100%), 1fr));\n  }\n  .rs .group-report .actions > button {\n    font-size: 12px;\n  }\n}\n@media (forced-colors: active) {\n  .rs .section-switch button[aria-pressed='true'] {\n    border-bottom: 2px solid SelectedItem;\n  }\n  .rs .trend path,\n  .rs .trend circle {\n    stroke: CanvasText;\n  }\n}\n.rs .group-preview .actions {\n  margin: 10px 0 12px;\n}\n.rs .group-preview .group-markdown {\n  display: block;\n  color: var(--muted);\n  font-size: 12px;\n  line-height: 1.6;\n}\n.rs .group-preview .manual {\n  margin-top: 5px;\n  min-height: 100px;\n  resize: vertical;\n}\n.rs .group-preview .print {\n  margin: 5px 0 12px;\n  border-radius: 8px;\n}\n.rs .group-report .group-preview .actions button {\n  margin: 0;\n}\n@container (max-width:300px) {\n  .rs .group-preview .actions {\n    grid-template-columns: 1fr;\n  }\n}\n.rs .unmatched ul {\n  list-style: none;\n}\n.rs .unmatched button {\n  display: flex;\n  width: 100%;\n  justify-content: space-between;\n  background: transparent;\n  border: none;\n  padding: 9px 5px;\n  text-align: left;\n  font-size: 13px;\n}\n.rs .unmatched button:hover {\n  background: var(--tint);\n}\n.rs .unmatched b {\n  font-weight: 600;\n  line-height: 1.45;\n}\n.rs .unmatched button span span {\n  display: block;\n  font-size: 12px;\n  font-weight: 450;\n  margin-top: 4px;\n  color: var(--muted);\n}\n.rs .unmatched button svg {\n  color: var(--muted);\n}\n.rs .group-by {\n  text-wrap: pretty;\n}\n";

// src/panel.css
var panel_default = ":host {\n  display: block;\n  container-type: inline-size;\n  scrollbar-width: thin;\n}\n:host > div {\n  min-height: 100%;\n}\n.rs {\n  margin: 0 auto;\n  min-height: 100%;\n  max-width: 580px;\n  background: var(--base);\n  padding: 10px clamp(12px, 4.7cqw, 22px) 24px;\n}\n.rs .panel-header {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  margin: 0 -5px 4px -2px;\n  min-height: 38px;\n}\n.rs .panel-header h2 {\n  font-size: 16px;\n  letter-spacing: -0.02em;\n  font-weight: 650;\n  display: flex;\n  align-items: center;\n  margin-right: auto;\n  outline: 0;\n}\n.rs .square,\n.rs .notice button,\n.rs .recent {\n  color: var(--muted);\n  border: 0;\n  background: transparent;\n  border-radius: 7px;\n  min-height: 32px;\n  padding: 5px 7px;\n  gap: 4px;\n  font-size: 12px;\n  font-weight: 550;\n}\n.rs .square {\n  width: 34px;\n  height: 34px;\n  padding: 0;\n}\n.rs .lang {\n  width: auto;\n  min-width: 34px;\n  flex: none;\n  padding: 0 5px;\n  font-weight: 620;\n  font-size: 12px;\n}\n.rs .square:hover,\n.rs .notice button:hover,\n.rs .recent:hover {\n  background: var(--tint);\n  color: var(--text);\n}\n.rs .capture-bar,\n.rs .notice,\n.rs .history-tools {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--muted);\n}\n.rs .capture-bar {\n  margin: 0 -5px 0 2px;\n}\n.rs .capture-bar span {\n  display: inline-flex;\n  gap: 8px;\n  align-items: center;\n}\n.rs .capture-bar i {\n  width: 7px;\n  height: 7px;\n  background: var(--ok);\n  border-radius: 50%;\n}\n.rs .capture-bar i.busy {\n  background: var(--act);\n  box-shadow: 0 0 0 3px #ff824328;\n}\n.rs .capture-bar i.off {\n  background: var(--dim);\n}\n.rs .notice {\n  margin: 4px 0 12px;\n  padding-left: 10px;\n  color: var(--accent);\n  border-left: 2px solid var(--signal);\n  background: var(--tint);\n  border-radius: 0 7px 7px 0;\n}\n.rs .recent {\n  margin: 0 0 6px;\n  color: var(--accent);\n}\n.rs .home-actions {\n  margin: 14px 0 8px;\n}\n.rs .home-actions .check-run {\n  min-height: 32px;\n}\n.rs .evidence-hint {\n  margin: 6px 0 12px;\n  font-size: 12px;\n}\n.rs .evidence-show {\n  border-block: 1px solid var(--line);\n  margin: 12px 0 0;\n}\n.rs .full {\n  width: 100%;\n}\n.rs .foot,\n.rs .quiet-link {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  color: var(--muted);\n  margin: 22px auto 0;\n}\n.rs .history h3,\n.rs .settings h3 {\n  font-size: 14px;\n  font-weight: 640;\n}\n.rs .history h3 {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin: 14px 0 6px;\n}\n.rs .history h3 small {\n  margin-left: 4px;\n  font: 11px var(--mono);\n  color: var(--muted);\n}\n.rs .history-tools {\n  margin: 10px -5px 0;\n}\n.rs .setting-block {\n  border-bottom: 1px solid var(--line);\n  padding: 15px 0;\n}\n.rs .setting-block:hover h3 {\n  color: var(--text);\n}\n.rs .empty .ticket-head {\n  min-height: 160px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding-bottom: 24px;\n}\n.rs .empty .ticket-head .ribbon {\n  width: 103%;\n  right: -15%;\n  top: 5px;\n  bottom: auto;\n  transform: rotate(-11deg);\n  mask-image: linear-gradient(90deg, transparent 0%, #000 35%);\n}\n.rs .empty .ticket-head:before {\n  background:\n    linear-gradient(0deg, #102836 0%, #10263400 62%), linear-gradient(90deg, #122b3975, transparent);\n}\n.rs .empty .ticket-kicker {\n  font: 550 11px/1.5 var(--mono);\n  letter-spacing: 0.07em;\n}\n.rs .empty .ticket-head strong {\n  font-size: clamp(21px, 7.8cqw, 34px);\n  line-height: 1.22;\n  letter-spacing: -0.026em;\n  max-width: 95%;\n}\n.rs .empty p {\n  line-height: 1.7;\n  font-size: 13px;\n}\n.rs .empty button.primary {\n  margin-top: 16px;\n}\n.rs .check fieldset {\n  border: none;\n  display: grid;\n  gap: 13px;\n  min-width: 0;\n}\n.rs .check legend {\n  color: var(--accent);\n  margin: 12px 0 8px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.rs .check label:not(.choice) {\n  display: grid;\n  gap: 5px;\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--muted);\n}\n.rs .number-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 11px 12px;\n}\n.rs .check input[type='number'],\n.rs .check select {\n  font-size: 14px;\n  min-width: 0;\n  max-width: 100%;\n  width: 100%;\n  min-height: 38px;\n  border: 1px solid var(--edge);\n  background: var(--surface);\n  color: var(--text);\n  border-radius: 7px;\n  padding: 7px 9px;\n}\n@container (max-width:285px) {\n  .rs {\n    padding-inline: 10px;\n  }\n  .rs .actions > button {\n    gap: 4px;\n    padding-inline: 3px;\n    font-size: 12px;\n  }\n  .rs .ticket-body dl div {\n    font-size: 12px;\n    gap: 6px;\n  }\n  .rs .evidence,\n  .rs .r-detail {\n    font-size: 11px;\n  }\n  .rs .data-table {\n    font-size: 11px;\n  }\n  .rs .brand {\n    font-size: 16px;\n  }\n  .rs .ticket-head .ribbon {\n    width: 86%;\n    bottom: 10%;\n  }\n  .rs .setting-block p,\n  .rs .hint {\n    font-size: 12px;\n  }\n}\n@container (min-width:415px) {\n  .rs .ticket-head .ribbon {\n    width: 77%;\n    right: -21%;\n    bottom: -6%;\n  }\n  .rs .ticket-body dd,\n  .rs .ticket-body dt {\n    font-size: 14px;\n  }\n  .rs .evidence,\n  .rs .r-detail,\n  .rs .data-table {\n    font-size: 13px;\n  }\n  .rs .actions button {\n    min-height: 42px;\n    font-size: 14px;\n  }\n}\n.rs .archive ul {\n  list-style: none;\n  margin: 10px 0 17px;\n}\n.rs .archive li {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  border-bottom: 1px solid var(--line);\n  padding: 10px 2px;\n  font-size: 13px;\n}\n.rs .archive button:disabled {\n  cursor: not-allowed;\n}\n.rs .capture-state {\n  margin: 4px 0 10px;\n}\n.rs .capture-state.active {\n  margin: 8px 0 14px;\n  border-bottom: 1px solid var(--line);\n  padding-bottom: 9px;\n}\n.rs .capture-state .live-duration {\n  margin-left: auto;\n  font: 600 13px/1.4 var(--mono);\n  color: var(--text);\n  white-space: nowrap;\n}\n.rs .capture-bar i {\n  flex: none;\n}\n.rs .capture-bar .mini {\n  flex: none;\n}\n.rs .node-progress {\n  margin: 1px 2px 3px;\n}\n.rs .node-progress div {\n  display: flex;\n  justify-content: space-between;\n  color: var(--muted);\n  font-size: 12px;\n  align-items: baseline;\n}\n.rs .node-progress strong {\n  font: 550 12px var(--mono);\n  color: var(--text);\n}\n.rs .node-progress progress {\n  width: 100%;\n  display: block;\n  height: 4px;\n  border: none;\n  border-radius: 4px;\n  overflow: hidden;\n  margin-top: 7px;\n  background: var(--line);\n  accent-color: var(--act);\n  appearance: none;\n}\n.rs .node-progress progress::-webkit-progress-bar {\n  background: var(--line);\n}\n.rs .node-progress progress::-webkit-progress-value {\n  background: var(--act);\n  border-radius: 4px;\n}\n.rs .node-progress progress::-moz-progress-bar {\n  background: var(--act);\n  border-radius: 4px;\n}\n.rs .run-tools {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  margin: 0 -4px 4px;\n  justify-content: space-between;\n}\n.rs .run-tools .mini {\n  font-size: 12.5px;\n}\n.rs .run-tools .mini:last-child {\n  margin-left: auto;\n}\n.rs .pin-hint {\n  margin: 5px 0;\n  font-size: 12px;\n  font-weight: 530;\n  color: var(--accent);\n}\n.rs .history h3 {\n  margin-top: 12px;\n}\n.rs .history h3 .mini {\n  margin-right: -5px;\n}\n.rs .home-actions + .run-tools {\n  margin-top: -3px;\n}\n.rs .empty button.soft {\n  margin: 9px 0 0;\n}\n.rs .file-open {\n  margin-top: 14px;\n  border: 1px solid var(--line);\n}\n.rs .archive .backup {\n  margin-top: 9px;\n}\n.rs .settings .setting-block > .full + .full {\n  margin-top: 9px;\n}\n.rs .choose-current {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14px;\n  border-bottom: 1px solid var(--line);\n  padding: 12px 0;\n}\n.rs .choose-current strong {\n  margin-left: auto;\n}\n.rs .choose-current b {\n  color: var(--accent);\n}\n.rs .panel-header h2:focus-visible {\n  text-decoration: underline;\n  text-decoration-color: var(--act);\n  text-underline-offset: 5px;\n}\n.rs .evidence-show summary:hover,\n.rs .history h3 .mini:hover {\n  color: var(--accent);\n}\n.rs .runlist button[aria-current='true'] .r-line b {\n  font-weight: 730;\n}\n@container (max-width:320px) {\n  .rs .actions > button,\n  .rs .section-switch button {\n    font-size: 12px;\n    gap: 4px;\n  }\n  .rs .run-tools button.mini {\n    font-size: 12px;\n    padding-inline: 4px;\n  }\n  .rs .share-main .soft {\n    padding-inline: 4px;\n  }\n  .rs .history h3 {\n    font-size: 13px;\n  }\n  .rs .history h3 .mini {\n    padding-inline: 4px;\n  }\n  .rs .capture-state.active .mini {\n    padding-inline: 3px;\n  }\n}\n@container (max-width:269px) {\n  .rs .section-switch svg {\n    display: none;\n  }\n  .rs .capture-bar span {\n    gap: 4px;\n  }\n  .rs .history h3 small {\n    display: none;\n  }\n  .rs .run-tools .mini svg {\n    display: none;\n  }\n  .rs .share-main .soft svg {\n    display: none;\n  }\n}\n";

// src/batch.css
var batch_default = ".rs .batch-plan {\n  container-type: inline-size;\n}\n.rs .batch-name {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n}\n.rs .batch-plan[open] .batch-name,\n.rs .batch-plan summary:hover .batch-name {\n  color: var(--text);\n}\n.rs .batch-teaser {\n  display: none;\n  margin-inline: auto 8px;\n  font-size: 12px;\n  font-weight: 500;\n  text-align: right;\n}\n.rs .batch-body {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 14px;\n}\n.rs .batch-modes {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  padding: 3px;\n  border-radius: 9px;\n  background: var(--tint);\n}\n.rs .batch-modes button {\n  background: transparent;\n  border-color: transparent;\n  color: var(--muted);\n  min-height: 32px;\n  padding: 4px;\n  font-size: 12px;\n  border-radius: 7px;\n}\n.rs .batch-modes button:hover,\n.rs .batch-modes button[aria-pressed='true'] {\n  color: var(--text);\n}\n.rs .batch-modes button[aria-pressed='true'] {\n  background: var(--surface);\n  border-color: var(--line);\n  box-shadow: 0 1px 2px #1023320d;\n}\n.rs .batch-field,\n.rs .batch-basis,\n.rs .batch-used,\n.rs .batch-error,\n.rs .batch-footer p {\n  color: var(--muted);\n  font-size: 12px;\n  line-height: 1.5;\n}\n.rs .batch-field {\n  display: block;\n  margin: 10px 0 4px;\n  font-weight: 550;\n}\n.rs .batch-field input {\n  display: block;\n  margin-top: 4px;\n}\n.rs .batch-price {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: auto minmax(0, 1fr);\n}\n.rs .batch-controls input,\n.rs .batch-controls select {\n  font-size: 14px;\n  font-weight: 500;\n  color: var(--text);\n  background: var(--base);\n  width: 100%;\n  min-width: 0;\n  min-height: 36px;\n  border: 1px solid var(--edge);\n  border-radius: 7px;\n  padding: 6px 9px;\n}\n.rs .batch-controls select {\n  font-size: 13px;\n}\n.rs .batch-controls input[aria-invalid='true'] {\n  border-color: var(--danger);\n}\n.rs .batch-error {\n  color: var(--danger);\n  margin-block: 5px;\n}\n.rs .batch-results {\n  padding-top: 12px;\n  border-top: 1px solid var(--line);\n}\n.rs .batch-results:empty {\n  display: none;\n}\n.rs .batch-primary,\n.rs .batch-stats > div {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 2px 6px;\n  color: var(--muted);\n  font-size: 13px;\n  padding: 3px 0;\n}\n.rs .batch-primary {\n  padding-block: 7px;\n  font-weight: 560;\n}\n.rs .batch-estimate {\n  font-size: 21px;\n  line-height: 1.28;\n  letter-spacing: -0.025em;\n  color: var(--text);\n}\n.rs .batch-usage {\n  background: var(--tint);\n  border-radius: 2px;\n  overflow: hidden;\n  margin: 1px 0 6px;\n}\n.rs .batch-usage > span {\n  display: block;\n  height: 4px;\n  background: var(--accent);\n}\n.rs .batch-used {\n  margin-bottom: 7px;\n}\n.rs .batch-stats dd {\n  color: var(--text);\n  font-weight: 600;\n}\n.rs .batch-stats .batch-quote {\n  border-top: 1px dashed var(--edge);\n  padding-top: 8px;\n  margin-top: 6px;\n}\n.rs .batch-quote dd {\n  color: var(--accent);\n}\n.rs .batch-footer {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n  align-items: center;\n  gap: 10px;\n  padding: 10px 0 6px;\n}\n@container (min-width: 364px) {\n  .rs .batch-plan:not([open]) .batch-teaser {\n    display: block;\n  }\n  .rs .batch-footer {\n    grid-template-columns: minmax(0, 1fr) auto;\n    gap: 16px;\n  }\n}\n@container (min-width: 452px) {\n  .rs .batch-body {\n    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);\n    gap: 20px;\n  }\n  .rs .batch-results {\n    border: 0;\n    border-inline-start: 1px solid var(--line);\n    padding: 0 0 0 20px;\n  }\n  .rs .batch-estimate {\n    font-size: 23px;\n  }\n  .rs .batch-primary {\n    display: grid;\n    gap: 1px;\n  }\n}\n";

// src/duel.css
var duel_default = "/* Both rows share one linear axis. Letters and point shapes distinguish A/B\n   without depending on the blue and orange inks. */\n.rs .duel {\n  --duel-blue: #126581;\n  --duel-orange: var(--accent);\n  container: duel / inline-size;\n  min-width: 0;\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: 14px;\n  padding: clamp(12px, 3cqi, 24px);\n  font-size: 14px;\n  line-height: 1.48;\n  font-variant-numeric: tabular-nums;\n}\n.rs.dark .duel {\n  --duel-blue: #78d7ef;\n}\n.rs .duel-A {\n  --series: var(--duel-blue);\n}\n.rs .duel-B {\n  --series: var(--duel-orange);\n}\n.rs .duel-picker {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 8px;\n  align-items: center;\n}\n.rs .duel-set {\n  display: grid;\n  min-width: 0;\n  grid-template-columns: minmax(0, 1fr);\n  gap: 5px;\n  font-size: 13px;\n}\n.rs .duel-set > span,\n.rs .duel-markhead {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: wrap;\n}\n.rs .duel-set > span {\n  font-weight: 650;\n}\n.rs .duel-set em {\n  margin-inline-start: auto;\n  font-size: 12px;\n  font-weight: 500;\n  font-style: normal;\n  color: var(--muted);\n}\n.rs .duel-set b,\n.rs .duel-markhead b {\n  color: var(--series);\n  font-weight: 750;\n  font-size: 13px;\n}\n.rs .duel-set select {\n  display: block;\n  width: 100%;\n  min-width: 0;\n  min-height: 38px;\n  background-color: var(--surface);\n  color: var(--text);\n  border: 1px solid var(--edge);\n  border-radius: 8px;\n  padding: 6px;\n  text-overflow: ellipsis;\n  font-size: 13px;\n  font-weight: 550;\n}\n.rs .duel-set select:hover {\n  border-color: var(--series);\n}\n.rs .duel-set select:disabled {\n  opacity: 1;\n  cursor: default;\n  color: var(--text);\n  background-color: var(--base);\n}\n.rs .duel-swap {\n  grid-column: 2;\n  grid-row: 1 / 3;\n  padding: 0;\n  width: 36px;\n  min-height: 36px;\n  border-radius: 50%;\n}\n.rs .duel-swap svg {\n  transform: rotate(90deg);\n}\n\n.rs .duel-figure {\n  margin: 18px 0 12px;\n  padding-top: 13px;\n  border-top: 1px solid var(--line);\n}\n.rs .duel-figure figcaption,\n.rs .duel-figure figcaption span {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n.rs .duel-figure figcaption {\n  justify-content: space-between;\n  padding-bottom: 3px;\n}\n.rs .duel-figure figcaption strong {\n  font-size: 14px;\n  font-weight: 650;\n}\n.rs .duel-figure figcaption span {\n  color: var(--muted);\n  font-size: 12px;\n}\n.rs .duel-figure figcaption i {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.rs .duel-figure figcaption b {\n  height: 14px;\n  border-left: 2px solid currentColor;\n  margin-left: 8px;\n}\n.rs .duel-row {\n  min-width: 0;\n  margin-top: 12px;\n}\n.rs .duel-markhead {\n  gap: 3px 8px;\n}\n.rs .duel-markhead b {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.rs .duel-markhead b::before {\n  content: '';\n  background: currentColor;\n  border-radius: 50%;\n  width: 8px;\n  height: 8px;\n}\n.rs .duel-B .duel-markhead b::before,\n.rs .duel-B .duel-rail i {\n  border-radius: 1px;\n  rotate: 45deg;\n}\n.rs .duel-value {\n  font-size: clamp(19px, 4.1cqi, 32px);\n  letter-spacing: -0.035em;\n  line-height: 1.23;\n  font-weight: 680;\n  color: var(--series);\n}\n.rs .duel-markhead span {\n  color: var(--muted);\n  font-size: 12px;\n  width: 100%;\n}\n.rs .duel-rail {\n  position: relative;\n  color: var(--series);\n  margin: 6px;\n  min-height: 45px;\n}\n.rs .duel-grid {\n  position: absolute;\n  inset: 0;\n  background-image: linear-gradient(to right, var(--line) 1px, transparent 1px);\n  background-size: 25% 100%;\n  border-right: 1px solid var(--line);\n}\n.rs .duel-rail::before,\n.rs .duel-span {\n  position: absolute;\n  content: '';\n  top: 50%;\n  left: 0;\n  right: 0;\n  border-top: 1px solid var(--edge);\n}\n.rs .duel-span {\n  transform: translateY(-50%);\n  border-top: 3px solid color-mix(in srgb, currentColor 53%, transparent);\n}\n.rs .duel-med {\n  position: absolute;\n  inset-block: 0;\n  width: 2px;\n  background: currentColor;\n  transform: translateX(-50%);\n}\n.rs .duel-med::before {\n  content: '';\n  position: absolute;\n  top: 0;\n  left: 50%;\n  translate: -50% 0;\n  border-inline: 5px solid transparent;\n  border-top: 6px solid currentColor;\n}\n.rs .duel-rail i {\n  position: absolute;\n  width: 9px;\n  height: 9px;\n  translate: -50% -50%;\n  background: currentColor;\n  box-shadow: 0 0 0 1.5px var(--surface);\n  border-radius: 50%;\n}\n.rs .duel-axis {\n  margin: 8px 0 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: start;\n  gap: 3px;\n  color: var(--muted);\n  font-size: 11px;\n}\n.rs .duel-axis.flat {\n  justify-content: center;\n}\n.rs .duel-axis span:nth-child(2) {\n  display: none;\n}\n.rs .duel-axis span:last-child {\n  text-align: right;\n}\n\n.rs .duel-finding {\n  display: grid;\n  align-items: center;\n  gap: 6px 18px;\n  padding: 13px 0;\n  border-top: 1px solid var(--line);\n}\n.rs .duel-finding > div {\n  display: grid;\n  gap: 2px;\n}\n.rs .duel-finding span,\n.rs .duel-finding p,\n.rs .duel-finding small {\n  font-size: 12px;\n  line-height: 1.55;\n  color: var(--muted);\n}\n.rs .duel-finding span {\n  font-weight: 600;\n  color: var(--text);\n}\n.rs .duel-change {\n  font-size: clamp(17px, 3.4cqi, 23px);\n  letter-spacing: -0.02em;\n  font-weight: 650;\n  line-height: 1.35;\n}\n.rs .duel-fields {\n  width: 100%;\n  table-layout: fixed;\n  border-collapse: collapse;\n  font-size: 12px;\n  margin: 0 0 12px;\n}\n.rs .duel-fields :is(th, td) {\n  text-align: start;\n  vertical-align: top;\n  padding: 7px 3px;\n}\n.rs .duel-fields th:first-child {\n  width: 32%;\n}\n.rs .duel-fields thead {\n  background: var(--tint);\n}\n.rs .duel-fields thead th {\n  font-weight: 640;\n}\n.rs .duel-fields tbody th {\n  color: var(--muted);\n  font-weight: 500;\n}\n.rs .duel-fields td {\n  font-weight: 600;\n}\n.rs .duel-fields td:nth-child(2) {\n  color: var(--duel-blue);\n}\n.rs .duel-fields td:last-child {\n  color: var(--duel-orange);\n}\n.rs .duel-fields tbody tr + tr {\n  border-top: 1px solid var(--line);\n}\n.rs .duel details {\n  margin: 0;\n}\n.rs .duel details[open] {\n  padding-bottom: 12px;\n}\n.rs .duel details:last-child[open] {\n  padding-bottom: 0;\n}\n.rs .duel summary {\n  font-size: 13px;\n  padding: 11px 0;\n}\n.rs .duel summary::after {\n  flex: none;\n}\n.rs .duel-shared > div {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);\n  font-size: 13px;\n  padding: 4px 0;\n  gap: 8px;\n}\n.rs .duel-shared dt {\n  color: var(--muted);\n}\n.rs .duel-observations {\n  font-size: 13px;\n  line-height: 1.7;\n}\n.rs .duel-observations + .duel-observations {\n  margin-top: 8px;\n}\n.rs .duel-actions {\n  display: grid;\n  border-top: 1px solid var(--line);\n  align-items: center;\n  gap: 6px;\n  padding: 10px 0;\n}\n.rs .duel .choice {\n  font-size: 13px;\n}\n.rs .duel .manual {\n  min-height: 190px;\n  resize: vertical;\n}\n@container duel (min-width:360px) {\n  .rs .duel-markhead span {\n    width: auto;\n    margin-inline-start: auto;\n  }\n  .rs .duel-axis span:nth-child(2) {\n    display: block;\n  }\n  .rs .duel-axis:not(.flat) {\n    display: grid;\n    grid-template-columns: 1fr auto 1fr;\n  }\n  .rs .duel-fields :is(th, td) {\n    padding: 9px 8px;\n  }\n  .rs .duel-fields,\n  .rs .duel-finding span,\n  .rs .duel-finding p,\n  .rs .duel-markhead span {\n    font-size: 13px;\n  }\n}\n@container duel (min-width:445px) {\n  .rs .duel-picker {\n    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n    gap: 14px;\n    align-items: end;\n  }\n  .rs .duel-swap {\n    grid-row: auto;\n    grid-column: auto;\n    margin-bottom: 1px;\n  }\n  .rs .duel-swap svg {\n    transform: none;\n  }\n  .rs .duel-finding:has(.duel-change) {\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  }\n  .rs .duel-actions {\n    grid-template-columns: minmax(0, 1fr) auto;\n    gap: 15px;\n    padding: 14px 0;\n  }\n  .rs .duel-rail {\n    margin-block: 8px;\n  }\n  .rs .duel-axis {\n    font-size: 12px;\n  }\n}\n@container duel (min-width:610px) {\n  .rs .duel-figure {\n    --value-space: clamp(185px, 28cqi, 265px);\n    padding-top: 16px;\n  }\n  .rs .duel-figure figcaption strong {\n    font-size: 16px;\n  }\n  .rs .duel-row {\n    display: grid;\n    grid-template-columns: var(--value-space) minmax(0, 1fr);\n    align-items: center;\n    margin-top: 18px;\n    column-gap: 12px;\n  }\n  .rs .duel-markhead span {\n    width: 100%;\n    margin-inline-start: 0;\n  }\n  .rs .duel-rail {\n    min-height: 58px;\n    margin-block: 0;\n  }\n  .rs .duel-axis {\n    margin-inline-start: calc(var(--value-space) + 12px);\n  }\n  .rs .duel-finding {\n    padding: 18px 0;\n  }\n  .rs .duel-finding:has(.duel-change) {\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);\n  }\n  .rs .duel-finding p,\n  .rs .duel-set select,\n  .rs .duel-fields,\n  .rs .duel summary,\n  .rs .duel .choice {\n    font-size: 14px;\n  }\n}\n@media (forced-colors: active) {\n  .rs .duel-rail i,\n  .rs .duel-med,\n  .rs .duel-markhead b::before {\n    background: CanvasText;\n  }\n  .rs .duel-span {\n    border-color: CanvasText;\n  }\n}\n";

// src/profile.css
var profile_default = ".rs .run-profile {\n  margin: 8px 0 0;\n  font-size: 12px;\n  line-height: 1.45;\n}\n.rs .run-profile > summary {\n  justify-content: start;\n  gap: 5px;\n  font-size: 12.5px;\n  padding: 10px 0;\n}\n.rs .run-profile > summary:after {\n  flex: none;\n  margin-inline-start: 4px;\n}\n.rs .run-profile > summary:hover,\n.rs .run-profile[open] > summary {\n  color: var(--accent);\n}\n.rs .profile-key {\n  margin-inline-start: auto;\n  color: var(--muted);\n  font-weight: 520;\n  font-size: 11.5px;\n  text-align: end;\n}\n.rs .run-profile h3,\n.rs .profile-server dl > div {\n  margin: 0;\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 6px;\n}\n.rs .run-profile h3 {\n  padding-block: 4px;\n  font-size: 12px;\n  font-weight: 670;\n}\n.rs .run-profile h3 span,\n.rs .profile-server dd,\n.rs .profile-list strong {\n  flex: none;\n  font-weight: 575;\n  white-space: nowrap;\n}\n.rs .profile-server dl > div {\n  padding-block: 2px;\n}\n.rs .profile-server dt,\n.rs .profile-server .profile-queue,\n.rs .profile-ratio,\n.rs .profile-ndx,\n.rs .run-profile p {\n  color: var(--muted);\n}\n.rs .profile-server .profile-queue {\n  border-top: 1px dashed var(--edge);\n  margin-top: 4px;\n  padding-top: 5px;\n}\n.rs .profile-observed {\n  border-top: 1px solid var(--line);\n  margin-top: 10px;\n  padding-top: 7px;\n}\n.rs .profile-switch {\n  display: flex;\n  border-bottom: 1px solid var(--line);\n}\n.rs .profile-switch button,\n.rs .profile-more {\n  flex: 1;\n  border: 0;\n  padding: 5px 1px;\n  color: var(--muted);\n  border-radius: 0;\n  background: transparent;\n  font-size: 12px;\n  font-weight: 525;\n  min-height: 32px;\n}\n.rs .profile-switch button[aria-pressed='true'] {\n  color: var(--text);\n  box-shadow: inset 0 -2px var(--act);\n  font-weight: 670;\n}\n.rs .profile-more {\n  width: 100%;\n  color: var(--accent);\n}\n.rs .run-profile [data-phase] {\n  --phase: var(--muted);\n}\n.rs .run-profile [data-phase='load'] {\n  --phase: #608fce;\n}\n.rs .run-profile [data-phase='sample'] {\n  --phase: var(--act);\n}\n.rs .run-profile [data-phase='prepare'] {\n  --phase: #bd88cf;\n}\n.rs .run-profile [data-phase='decode'] {\n  --phase: #37b09b;\n}\n.rs .run-profile [data-phase='output'] {\n  --phase: #daa445;\n}\n.rs .run-profile [data-phase='overlap'] {\n  --phase: #9da64a;\n}\n.rs .run-profile [data-phase='gap'] {\n  --phase: var(--edge);\n}\n.rs .profile-ruler {\n  overflow: hidden;\n  display: flex;\n  height: 11px;\n  border-radius: 3px;\n  background: var(--line);\n  margin: 12px 0 6px;\n}\n.rs .profile-ruler i,\n.rs .profile-stage i,\n.rs .profile-bar i {\n  display: block;\n  background: var(--phase);\n  height: 100%;\n}\n.rs .profile-ruler i + i {\n  box-shadow: inset 1px 0 var(--base);\n}\n.rs .profile-list {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.rs .profile-list li {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto 3.2em;\n  align-items: center;\n  gap: 4px 5px;\n  padding: 6px 0;\n}\n.rs .profile-stage {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.rs .profile-stage i {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n}\n.rs .profile-ndx {\n  font-size: 11px;\n}\n.rs .profile-ratio {\n  text-align: end;\n}\n.rs .profile-bar {\n  grid-column: 1 / -1;\n  height: 3px;\n  border-radius: 2px;\n  background: var(--tint);\n  overflow: hidden;\n}\n.rs .profile-bar i {\n  border-radius: inherit;\n}\n.rs .run-profile p {\n  font-size: 11.5px;\n  line-height: 1.6;\n  margin: 6px 0 0;\n}\n.rs .run-profile .profile-private {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n  margin: 10px 0 11px;\n  border-top: 1px solid var(--line);\n  padding-top: 7px;\n}\n@container (max-width: 300px) {\n  .rs .run-profile > summary > svg {\n    display: none;\n  }\n  .rs .profile-list li {\n    font-size: 11.5px;\n  }\n}\n";

// src/lab.css
var lab_default = "/* Session tools are shared by the shadow-root panel and standalone reader. */\n.rs .run-strip {\n  container: strip / inline-size;\n  margin: 16px 0;\n  border: 1px solid var(--line);\n  padding: clamp(12px, 3cqi, 22px);\n  background: var(--surface);\n  box-shadow: var(--paper-shadow);\n  border-radius: 14px;\n}\n.rs .run-strip header,\n.rs .strip-focus,\n.rs .strip-keys,\n.rs .strip-keys span,\n.rs .sources-top,\n.rs .sources-meta,\n.rs .group-launch {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.rs .run-strip header,\n.rs .sources-top,\n.rs .strip-focus {\n  justify-content: space-between;\n}\n.rs .run-strip header {\n  align-items: flex-end;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n}\n.rs .run-strip header div:last-child {\n  text-align: end;\n}\n.rs .run-strip header span {\n  font-size: 13px;\n  color: var(--muted);\n}\n.rs .run-strip header strong {\n  display: block;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.035em;\n  font-size: clamp(20px, 5.6cqi, 30px);\n  line-height: 1.24;\n  margin-top: 4px;\n}\n.rs .run-strip header small {\n  font-size: 0.7em;\n  color: var(--muted);\n  font-weight: 500;\n}\n.rs .strip-track {\n  display: flex;\n  align-items: stretch;\n  min-height: 76px;\n  height: clamp(76px, 22cqi, 128px);\n  margin: 18px 0 0;\n  border-block: 1px solid var(--line);\n  position: relative;\n}\n.rs .strip-track:before {\n  position: absolute;\n  content: '';\n  width: 100%;\n  top: 50%;\n  border-top: 1px dashed var(--line);\n}\n.rs .run-strip .sampled {\n  --lane: var(--signal);\n}\n.rs .run-strip .cached {\n  --lane: var(--muted);\n}\n.rs .run-strip .stopped {\n  --lane: var(--danger);\n}\n.rs .run-strip .exported {\n  --lane: var(--teal);\n}\n.rs .run-strip .review {\n  --lane: var(--edge);\n}\n.rs .strip-track .strip-bar {\n  border: 0;\n  border-radius: 0;\n  position: relative;\n  flex: 1;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  background: none;\n  padding: 6px clamp(0.5px, 0.36cqi, 3px) 0;\n  opacity: 0.78;\n}\n.rs .strip-track .strip-bar:is([data-mark], :hover, :focus-visible) {\n  opacity: 1;\n  background: color-mix(in srgb, var(--lane) 12%, transparent);\n  box-shadow: 0 2px var(--text);\n}\n.rs .strip-bar i,\n.rs .strip-keys i {\n  background: var(--lane);\n  display: block;\n  height: 7px;\n  width: 100%;\n  max-width: 48px;\n  border-radius: 3px 3px 0 0;\n}\n.rs .strip-keys i {\n  width: 9px;\n  height: 9px;\n  border-radius: 2px;\n}\n.rs .run-strip .cached i {\n  background: none;\n  border: 1px solid var(--lane);\n  border-radius: 5px;\n}\n.rs .run-strip .review i {\n  background: none;\n  border: 1px dashed var(--muted);\n}\n.rs .run-strip .stopped i {\n  height: 11px;\n  max-width: 11px;\n  border-radius: 1px;\n  clip-path: polygon(45% 0, 55% 0, 100% 100%, 0 100%);\n}\n.rs .strip-focus {\n  width: 100%;\n  padding: 6px 0;\n  margin: 7px 0 3px;\n  border: 0;\n  background: transparent;\n  color: var(--text);\n  text-align: start;\n  font-size: 14px;\n}\n.rs .strip-focus:hover {\n  background: transparent;\n  color: var(--accent);\n}\n.rs .strip-keys {\n  font-size: 12px;\n  gap: 6px 16px;\n  flex-wrap: wrap;\n  color: var(--muted);\n}\n.rs .strip-keys span {\n  gap: 6px;\n}\n.rs .run-strip .hint,\n.rs .file-history .run-strip .hint {\n  font-size: 12px;\n  margin: 7px 0 0;\n}\n@container strip (max-width:292px) {\n  .rs .run-strip header span,\n  .rs .strip-keys {\n    font-size: 11px;\n  }\n  .rs .run-strip header strong {\n    font-size: 18px;\n  }\n  .rs .strip-focus {\n    font-size: 12px;\n  }\n}\n.rs .file-report {\n  margin: 0 0 12px;\n  border-block: 1px solid var(--line);\n}\n.rs .file-report summary {\n  font-size: 14px;\n  font-weight: 580;\n  padding: 11px 0;\n}\n.rs .file-report .choice {\n  margin: 0;\n}\n.rs .file-report[open] summary {\n  padding-bottom: 5px;\n}\n.rs .file-report .html-export {\n  margin-top: 6px;\n}\n.rs .html-export {\n  margin-top: 14px;\n}\n.rs .html-export button {\n  min-height: 40px;\n}\n.rs .html-export .hint,\n.rs .file-history .html-export .hint {\n  font-size: 13px;\n  margin: 7px 0 12px;\n}\n.rs .group-lab,\n.rs .duel-mount {\n  min-width: 0;\n  outline: 0;\n}\n.rs .group-lab {\n  container: lab / inline-size;\n}\n.rs .group-sources {\n  margin-bottom: 14px;\n}\n.rs .group-sources strong {\n  font-size: 15px;\n  letter-spacing: -0.02em;\n}\n.rs .sources-top,\n.rs .sources-meta {\n  flex-wrap: wrap;\n  gap: 4px 12px;\n}\n.rs .sources-top button.mini,\n.rs .sources-meta button.mini {\n  display: inline-flex;\n  gap: 5px;\n  color: var(--accent);\n}\n.rs .sources-meta {\n  color: var(--muted);\n  font-size: 13px;\n}\n.rs .sources-meta button {\n  margin-inline-start: auto;\n}\n.rs .sources-meta span:first-child {\n  border-right: 1px solid var(--line);\n  padding-right: 12px;\n}\n.rs .group-sources .import {\n  background: var(--surface);\n  border: 1px dashed var(--edge);\n  border-radius: 12px;\n  padding: 14px;\n  margin-top: 10px;\n}\n.rs .group-suggest {\n  text-align: center;\n  max-width: 420px;\n  margin: 32px auto 16px;\n  padding: 4px 8px;\n}\n.rs .group-suggest h3 {\n  font-size: 17px;\n  letter-spacing: -0.02em;\n  line-height: 1.3;\n}\n.rs .group-suggest > svg {\n  margin: 0 auto 12px;\n  color: var(--teal);\n}\n.rs .group-suggest .hint {\n  margin: 10px 0 19px;\n}\n.rs .group-launch {\n  margin: 12px 0;\n  justify-content: flex-start;\n  padding: 11px 13px;\n  background: var(--surface);\n}\n.rs .group-launch svg:first-child {\n  color: var(--teal);\n}\n.rs .group-launch svg:last-child {\n  margin-left: auto;\n}\n.rs .share-series {\n  margin-top: 9px;\n}\n.rs .share-series .manual {\n  min-height: 40px;\n}\n.rs .series-private {\n  border-left: 2px solid var(--edge);\n  padding-left: 9px;\n}\n.rs .demo-switch {\n  margin: 0 0 15px;\n}\n.rs .demo-upload {\n  margin-top: 15px;\n}\n.rs .file-history .section-switch,\n.rs .demo-switch {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.rs .duel {\n  --duel-blue: var(--teal);\n}\n.rs.dark .duel {\n  --duel-blue: var(--teal);\n}\n.rs .frozen-note {\n  margin-top: 5px;\n}\n@media (forced-colors: active) {\n  .rs .strip-bar i,\n  .rs .strip-keys i {\n    outline: 1px solid CanvasText;\n  }\n  .rs .strip-bar[data-mark] {\n    outline: 2px solid Highlight;\n  }\n}\n.rs .duel-export {\n  min-width: 0;\n}\n.rs .duel-card {\n  margin: 20px 0 12px;\n}\n.rs .duel-card canvas {\n  display: block;\n  width: 100%;\n  height: auto;\n  border-radius: 10px;\n  box-shadow: var(--paper-shadow);\n}\n.rs .duel-card > button {\n  margin-top: 5px;\n  font-size: 14px;\n  min-height: 42px;\n  width: 100%;\n}\n.rs .duel-card p.hint,\n.rs .file-history .duel-card p.hint {\n  font-size: 13px;\n  line-height: 1.5;\n  margin: 9px 0 18px;\n}\n.rs .session-overview {\n  min-width: 0;\n}\n.rs .session-overview:empty {\n  display: none;\n}\n.rs .art-preview {\n  min-width: 0;\n  container: art / inline-size;\n}\n.rs .art-preview > canvas {\n  cursor: zoom-in;\n}\n.rs .art-caption {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 2px 6px;\n  margin-top: 5px;\n  color: var(--muted);\n  font-size: 12px;\n}\n.rs .art-caption > span {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.rs .art-caption > span span {\n  margin-inline-start: 4px;\n}\n.rs .art-caption .art-expand {\n  min-height: 36px;\n  margin-left: auto;\n  width: auto;\n  padding: 5px 6px;\n  border-color: transparent;\n  background: transparent;\n  color: var(--teal);\n  gap: 5px;\n}\n.rs .art-caption .art-expand:hover {\n  background: var(--tint);\n}\n@container art (max-width: 248px) {\n  .rs .art-caption > span span {\n    display: none;\n  }\n}\n.rs .art-dialog {\n  max-width: calc(100vw - 24px);\n  max-height: calc(100dvh - 24px);\n  width: min(1200px, calc(100vw - 24px), max(250px, calc((100dvh - 88px) * 1.6)));\n  position: fixed;\n  margin: auto;\n  inset: 0;\n  padding: 0;\n  border: 1px solid #ffffff2e;\n  border-radius: 15px;\n  color: #f3f6f8;\n  background: #10232e;\n  box-shadow: 0 20px 86px #030d1960;\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n.rs .art-dialog:has(.art-surface.actual) {\n  width: min(1460px, calc(100vw - 24px));\n}\n.rs .art-dialog[open] {\n  display: flex;\n  flex-direction: column;\n}\n.rs .art-dialog::backdrop {\n  background: #06131fbc;\n}\n.rs .art-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 12px 10px 18px;\n  flex: none;\n}\n.rs .art-header span {\n  font-size: 16px;\n  letter-spacing: -0.04em;\n  font-weight: 700;\n  margin-right: auto;\n}\n.rs .art-header button {\n  color: #f3f6f8;\n  background: #213d4c;\n  border-color: #3b5560;\n  margin: 0;\n  width: auto;\n  font-size: 13px;\n  padding: 7px 10px;\n  min-height: 34px;\n}\n.rs .art-header button:hover {\n  background: #305263;\n}\n.rs .art-header .art-close {\n  padding: 6px 8px;\n}\n.rs .art-surface {\n  max-width: 100%;\n  width: 100%;\n  overflow: auto;\n  overscroll-behavior: contain;\n  min-height: 0;\n}\n.rs .art-surface:focus-visible {\n  outline: 2px solid var(--act);\n  outline-offset: -2px;\n}\n.rs .art-preview .art-surface canvas {\n  display: block;\n  width: 100%;\n  height: auto;\n  max-width: none;\n  margin: 0;\n  border-radius: 0;\n  cursor: zoom-in;\n}\n.rs .art-preview .art-surface.actual canvas {\n  width: 1440px;\n  margin-inline: auto;\n  cursor: zoom-out;\n}\n";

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
          style.textContent = [common_default, journal_default, panel_default, batch_default, duel_default, profile_default, lab_default].join("\n");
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
