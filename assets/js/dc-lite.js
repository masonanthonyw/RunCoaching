/* dc-lite: renders this site's interactive parts (sample weeks, 400m track, reviews carousel, forms).
   Each part is a <template data-dc="name"> holding markup with {{holes}}, <sc-if> and <sc-for>, plus a
   component class registered with DC.define(name, ...). On each state change the template is rendered
   again and the live page is patched in place, so inputs keep their focus and cursor. */
(function () {
  'use strict';
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  // React-style event names in the templates -> native events (focus/blur bubble like React's).
  var EVENTS = { focus: ['focusin'], blur: ['focusout'] };
  // React's onChange fires per keystroke on text fields, and once per change on checkboxes, radios and selects.
  function changeEvent(el) { var t = (el.getAttribute('type') || '').toLowerCase(); return el.localName === 'select' || t === 'checkbox' || t === 'radio' ? 'change' : 'input'; }
  var registry = {};

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var prev = this.state;
    this.state = Object.assign({}, prev, typeof patch === 'function' ? patch(prev) : patch);
    this.__render(prev);
  };
  DCLogic.prototype.forceUpdate = function () { this.__render(this.state); };

  function look(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    var v = scope, keys = path.split('.');
    for (var i = 0; i < keys.length; i++) { if (v == null) return undefined; v = v[keys[i]]; }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = look(scope, p); return v == null ? '' : String(v); });
  }
  function whole(str) { var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(str || ''); return m ? m[1] : null; }

  // Template node -> fresh DOM nodes for this render.
  function build(src, scope, out) {
    if (src.nodeType === 3) { out.push(document.createTextNode(src.data.indexOf('{{') < 0 ? src.data : interp(src.data, scope))); return; }
    if (src.nodeType !== 1) return;
    var tag = src.localName;
    if (tag === 'sc-if' || tag === 'sc-for') {
      var box = document.createElement(tag === 'sc-if' ? 'dc-if' : 'dc-for'); // display:contents keeps layout and child positions stable
      if (tag === 'sc-if') {
        if (look(scope, whole(src.getAttribute('value')))) kids(src, scope, box);
      } else {
        var list = look(scope, whole(src.getAttribute('list'))) || [], as = src.getAttribute('as') || 'item';
        list.forEach(function (it, i) { var sc = Object.create(scope); sc[as] = it; sc.$index = i; kids(src, sc, box); });
      }
      out.push(box);
      return;
    }
    var el = src.cloneNode(false), meta = { on: {}, props: {}, ref: null };
    Array.prototype.slice.call(src.attributes).forEach(function (a) {
      var n = a.name, v = a.value, p = whole(v), val;
      if (n.indexOf('hint-') === 0) { el.removeAttribute(n); return; }
      if (n === 'ref') { el.removeAttribute(n); meta.ref = p ? look(scope, p) : null; return; }
      if (n.indexOf('on') === 0 && p) {
        el.removeAttribute(n);
        var fn = look(scope, p), ev = n.slice(2);
        if (typeof fn === 'function') (ev === 'change' ? [changeEvent(src)] : EVENTS[ev] || [ev]).forEach(function (e) { meta.on[e] = fn; });
        return;
      }
      if (v.indexOf('{{') < 0) return;
      if (p == null) { el.setAttribute(n, interp(v, scope)); return; }
      val = look(scope, p);
      if (n === 'value') { meta.props.value = val == null ? '' : String(val); el.removeAttribute(n); return; }
      if (n === 'checked' || n === 'disabled') { meta.props[n] = !!val; if (val) el.setAttribute(n, ''); else el.removeAttribute(n); return; }
      if (n.indexOf('aria-') === 0) el.setAttribute(n, val == null ? '' : String(val));
      else if (val === false || val == null) el.removeAttribute(n);
      else el.setAttribute(n, val === true ? '' : String(val));
    });
    el.__meta = meta;
    kids(src, scope, el);
    out.push(el);
  }
  function kids(src, scope, parent) {
    var arr = [];
    Array.prototype.forEach.call(src.childNodes, function (c) { build(c, scope, arr); });
    arr.forEach(function (n) { parent.appendChild(n); });
  }

  // Patch the live DOM to match a fresh render.
  function wire(el, meta, refs) {
    el.__on = meta.on;
    el.__bound = el.__bound || {};
    Object.keys(meta.on).forEach(function (t) {
      if (el.__bound[t]) return;
      el.__bound[t] = true;
      el.addEventListener(t, function (e) { var f = el.__on && el.__on[t]; if (f) f(e); });
    });
    if (meta.ref) refs.push([meta.ref, el]);
  }
  function setProps(el, props) {
    if ('value' in props && el.value !== props.value) el.value = props.value;
    if ('checked' in props) el.checked = props.checked;
    if ('disabled' in props) el.disabled = props.disabled;
  }
  function adopt(node, refs) {
    if (node.nodeType !== 1) return;
    node.__attrs = Array.prototype.map.call(node.attributes, function (a) { return a.name; });
    Array.prototype.forEach.call(node.childNodes, function (c) { adopt(c, refs); });
    if (node.__meta) { wire(node, node.__meta, refs); setProps(node, node.__meta.props); }
  }
  function morphEl(o, n, refs) {
    var keep = {};
    Array.prototype.forEach.call(n.attributes, function (a) { keep[a.name] = true; if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); });
    // Only drop attributes this runtime set before; leave ones page scripts set directly (the track dot's position).
    (o.__attrs || []).forEach(function (name) { if (!keep[name]) o.removeAttribute(name); });
    o.__attrs = Object.keys(keep);
    morphChildren(o, n, refs);
    if (n.__meta) { wire(o, n.__meta, refs); setProps(o, n.__meta.props); }
  }
  function morphChildren(live, fresh, refs) {
    var a = Array.prototype.slice.call(live.childNodes), b = Array.prototype.slice.call(fresh.childNodes);
    for (var i = 0; i < b.length; i++) {
      var n = b[i], o = a[i];
      if (!o) { live.appendChild(n); adopt(n, refs); continue; }
      if (o.nodeType !== n.nodeType || (o.nodeType === 1 && (o.localName !== n.localName || o.namespaceURI !== n.namespaceURI))) {
        live.replaceChild(n, o); adopt(n, refs); continue;
      }
      if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; continue; }
      if (o.nodeType === 1) morphEl(o, n, refs);
    }
    for (var j = a.length - 1; j >= b.length; j--) live.removeChild(a[j]);
  }

  function mount(tpl) {
    var name = tpl.getAttribute('data-dc');
    if (!registry[name]) { console.error('dc-lite: no component named ' + name); return; }
    var Cls = registry[name](DCLogic);
    var inst = new Cls(JSON.parse(tpl.getAttribute('data-props') || '{}'));
    if (!inst.state) inst.state = {};
    var host = document.createElement('div');
    host.className = 'dc-host';
    tpl.parentNode.insertBefore(host, tpl.nextSibling);
    var busy = false, again = false, mounted = false;
    inst.__render = function (prevState) {
      if (busy) { again = true; return; }
      busy = true;
      try {
        do {
          again = false;
          var frag = document.createElement('div'), refs = [];
          kids(tpl.content, inst.renderVals(), frag);
          morphChildren(host, frag, refs);
          refs.forEach(function (r) { r[0](r[1]); });
          if (window.SITE && window.SITE.applyConfig) window.SITE.applyConfig(host);
        } while (again);
      } finally { busy = false; }
      if (mounted && inst.componentDidUpdate) inst.componentDidUpdate(inst.props, prevState);
    };
    inst.__render(inst.state);
    mounted = true;
    if (inst.componentDidMount) inst.componentDidMount();
  }

  window.DC = {
    DCLogic: DCLogic,
    define: function (name, factory) { registry[name] = factory; },
    start: function () { document.querySelectorAll('template[data-dc]').forEach(mount); }
  };
  document.addEventListener('DOMContentLoaded', function () { window.DC.start(); });
})();
