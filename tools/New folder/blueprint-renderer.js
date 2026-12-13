/*
 * blueprint-renderer.js — node-graph renderer for the Systems Blueprint JSON.
 * Draws Unreal (Material / Blueprint) graphs and Unity Shader Graphs.
 *
 * Usage:   container.innerHTML = window.renderBlueprintGraph(graph);   // graph = JSON.graph
 *
 * graph.theme   "unity" for Shader Graph proportions and flat headers (default: Unreal look)
 * node.style    "compact" | "operator" | "knot" | "pill"
 * node.subtitle e.g. "Custom Event", "Target is Actor"
 * node.color    header colour (SET nodes, casts) / pill colour (named reroutes)
 * pin.color     exact pin colour;  pin.value = default shown in an input box
 *               (numbers, true/false checkbox, "x, y, z" vectors, "#rrggbb" colour swatch)
 * comment.color / comment.fontSize
 * Older JSON without these fields still renders. Tweak PIN_COLORS / NODE_COLORS to retune.
 */
(function () {
  'use strict';


  // Pin colours follow the Unreal editor palette (approximate sRGB values).
  var PIN_COLORS = {
    exec: '#ffffff', boolean: '#920000', bool: '#920000', byte: '#006f64',
    int: '#1fe3af', integer: '#1fe3af', int64: '#a9df8d',
    float: '#9be13b', real: '#9be13b', double: '#9be13b',
    string: '#ff00d4', text: '#e4569f', name: '#c070ff',
    object: '#00a8f2', class: '#5800a8', interface: '#e9f1a3', softobject: '#8ad3ff',
    delegate: '#ff3b3b', struct: '#1e5fd0', transform: '#ff7300',
    vector: '#fbc800', rotator: '#9d9dfc', linearcolor: '#00a8c8',
    texture: '#c46ad4', material: '#d16ba5', wildcard: '#808080',
    vector2: '#b6e86f', vector3: '#f7f29a', vector4: '#f9c6f2', color: '#f2b5ea',
    sampler: '#cfcfcf', gradient: '#e3e3e3', matrix: '#9db4c9'
  };

  // Header colours per node kind (Unreal title bars).
  var NODE_COLORS = {
    event: '#a21d1d', function: '#2f6fb3', pure: '#3f9a4d', get: '#2d5f86',
    set: '#6a6a6a', flow: '#6b6b6b', macro: '#6e6e6e', material: '#6a3f66',
    parameter: '#2d5f86', default: '#4a4a4a'
  };

  var FONT_UI = '"Roboto","Segoe UI",system-ui,-apple-system,sans-serif';
  var ROW_H = 22;
  var HEADER_H = 26;
  var SUBTITLE_H = 13;
  var BODY_PAD = 8;
  var PIN_INSET = 14;
  var MIN_W = 96;

  // graph.theme "unity" switches to Shader Graph proportions and flat headers.
  var THEME_METRICS = {
    unreal: { row: 22, header: 26, sub: 13 },
    unity: { row: 24, header: 24, sub: 13 }
  };
  function metricsFor(node) {
    return THEME_METRICS[node && node.theme === 'unity' ? 'unity' : 'unreal'];
  }

  var measureContext = null;

  function textWidth(text, font) {
    var value = String(text == null ? '' : text);
    if (!measureContext) measureContext = document.createElement('canvas').getContext('2d');
    measureContext.font = font;
    return measureContext.measureText(value).width;
  }

  function pinColor(type) {
    return PIN_COLORS[String(type || '').toLowerCase()] || '#8b95a8';
  }

  function pinPaint(pin) {
    return pin && /^#[0-9a-f]{3,8}$/i.test(String(pin.color || '')) ? String(pin.color) : pinColor(pin && pin.type);
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function hexToRgb(hex) {
    var h = String(hex || '#000000').replace('#', '');
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    var n = parseInt(h.slice(0, 6), 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgbToHex(rgb) {
    return '#' + rgb.map(function (v) {
      return ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2);
    }).join('');
  }

  function shade(hex, factor) {
    return rgbToHex(hexToRgb(hex).map(function (v) { return v * factor; }));
  }

  function mix(hexA, hexB, t) {
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    return rgbToHex([0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * t; }));
  }

  function rgba(hex, alpha) {
    var c = hexToRgb(hex);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + alpha + ')';
  }

  function isLight(hex) {
    var c = hexToRgb(hex);
    return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) > 150;
  }

  function isTrue(value) { return /^true$/i.test(String(value || '').trim()); }

  // "(X=1.0,Y=0.0,Z=2.5)" or "1, 0, 2.5" -> ['1.0','0.0','2.5']
  function vectorParts(value, count) {
    var n = count || 3;
    var matches = String(value || '').match(/-?\d+(?:\.\d+)?(?:e[-+]?\d+)?/gi);
    return matches && matches.length >= n ? matches.slice(0, n) : null;
  }

  var LABEL_FONT = '11px ' + FONT_UI;
  var VALUE_FONT = '10.5px ' + FONT_UI;
  var TITLE_FONT = '700 12px ' + FONT_UI;
  var SUB_FONT = 'italic 10px ' + FONT_UI;

  function valueSpec(pin, node) {
    if (!pin || pin.value == null || pin.value === '') return null;
    var type = String(pin.type || '').toLowerCase();
    var text = String(pin.value);
    var unity = node && node.theme === 'unity';
    if (type === 'exec') return null;
    if (type === 'boolean' || type === 'bool') return { kind: 'check', w: 14, text: text };
    if (type === 'color' && /^#[0-9a-f]{6}$/i.test(text)) return { kind: 'swatch', w: 30, text: text };
    var vec = /^vector([234])$/.exec(type);
    if (vec || type === 'vector' || type === 'rotator') {
      var count = vec ? Number(vec[1]) : 3;
      var parts = vectorParts(text, count);
      if (parts) {
        var labels = unity ? ['X', 'Y', 'Z', 'W'].slice(0, count) : null;
        var bw = labels ? 46 : 36;
        return { kind: 'multi', parts: parts, labels: labels, bw: bw, w: parts.length * bw + (parts.length - 1) * 3 };
      }
    }
    var numeric = type === 'int' || type === 'float';
    var tw = textWidth(text, VALUE_FONT) + 12;
    return { kind: 'box', text: text, w: Math.ceil(Math.min(numeric ? 70 : 120, Math.max(numeric ? 34 : 44, tw))) };
  }

  // Works for converter nodes and for graph-JSON nodes alike.
  function layoutNode(node) {
    var inputs = node.inputs || [];
    var outputs = node.outputs || [];
    var style = node.style || '';
    var title = String(node.title || '');
    var rows = Math.max(inputs.length, outputs.length, 1);
    var layout = { style: style, rows: rows, specs: [], top: 0 };
    var M = metricsFor(node);
    var ROW_H = M.row;
    var HEADER_H = M.header;
    var SUBTITLE_H = M.sub;

    inputs.forEach(function (pin, i) { layout.specs[i] = valueSpec(pin, node); });

    function inRowWidth(pin, i, labelled) {
      var lw = labelled && pin && pin.name ? textWidth(pin.name, LABEL_FONT) : 0;
      var spec = layout.specs[i];
      if (spec && labelled && layout.labelColW) lw = layout.labelColW;
      return PIN_INSET + 12 + lw + (spec ? (lw ? 6 : 0) + spec.w : 0) + 6;
    }
    function outRowWidth(pin, labelled) {
      var lw = labelled && pin && pin.name ? textWidth(pin.name, LABEL_FONT) : 0;
      return PIN_INSET + 12 + lw + 6;
    }

    if (style === 'knot') {
      layout.w = 22; layout.h = 22;
    } else if (style === 'pill') {
      var tw = textWidth(title, TITLE_FONT);
      layout.w = Math.ceil(tw + (inputs.length ? 28 : 14) + (outputs.length ? 28 : 14));
      layout.h = HEADER_H;
    } else if (style === 'compact') {
      layout.w = Math.ceil(Math.max(44, textWidth(title, '600 12px ' + FONT_UI) + (inputs.length ? 56 : 44)));
      layout.h = HEADER_H;
    } else if (style === 'operator') {
      var symW = textWidth(title, '700 26px ' + FONT_UI) + 14;
      var colIn = inputs.reduce(function (m, p, i) { return Math.max(m, inRowWidth(p, i, false)); }, 0);
      layout.symW = symW;
      layout.colIn = colIn;
      layout.w = Math.ceil(Math.max(72, colIn + symW + (outputs.length ? PIN_INSET + 14 : 10)));
      layout.h = Math.max(54, rows * ROW_H + 16);
    } else {
      var headerH = HEADER_H + (node.subtitle ? SUBTITLE_H : 0);
      inputs.forEach(function (pin, i) {
        if (layout.specs[i] && pin.name) layout.labelColW = Math.max(layout.labelColW || 0, textWidth(pin.name, LABEL_FONT));
      });
      layout.top = headerH + BODY_PAD;
      var colInW = inputs.reduce(function (m, p, i) { return Math.max(m, inRowWidth(p, i, true)); }, 0);
      var colOutW = outputs.reduce(function (m, p) { return Math.max(m, outRowWidth(p, true)); }, 0);
      var gap = colInW && colOutW ? 16 : 0;
      var titleW = textWidth(title, TITLE_FONT) + 28;
      var subW = node.subtitle ? textWidth(node.subtitle, SUB_FONT) + 28 : 0;
      layout.w = Math.ceil(Math.max(MIN_W, titleW, subW, colInW + colOutW + gap));
      layout.h = layout.top + rows * ROW_H + BODY_PAD;
      layout.headerH = headerH;
    }
    return layout;
  }

  function pinAnchor(node, layout, side, index) {
    var ROW_H = metricsFor(node).row;
    var count = side === 'in' ? node.inputs.length : node.outputs.length;
    var x = side === 'in' ? PIN_INSET : layout.w - PIN_INSET;
    var y;
    if (layout.style === 'knot') {
      return { x: side === 'in' ? 0 : layout.w, y: layout.h / 2 };
    } else if (layout.style === 'pill' || layout.style === 'compact') {
      y = layout.h / 2;
    } else if (layout.style === 'operator') {
      y = layout.h / 2 - (count - 1) * ROW_H / 2 + index * ROW_H;
    } else {
      y = layout.top + index * ROW_H + ROW_H / 2;
    }
    return { x: x, y: y };
  }

  function pinGlyph(pin, x, y, connected) {
    var color = pinPaint(pin);
    if (String(pin.type || '').toLowerCase() === 'exec') {
      var pts = (x - 6) + ',' + (y - 6) + ' ' + (x + 2) + ',' + (y - 6) + ' ' + (x + 7) + ',' + y + ' ' +
        (x + 2) + ',' + (y + 6) + ' ' + (x - 6) + ',' + (y + 6);
      return connected
        ? '<polygon points="' + pts + '" fill="' + color + '" stroke="#0b0b0b" stroke-width="1" stroke-linejoin="round"></polygon>'
        : '<polygon points="' + pts + '" fill="#161616" stroke="' + color + '" stroke-width="1.6" stroke-linejoin="round"></polygon>';
    }
    return connected
      ? '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + color + '" stroke="#0b0b0b" stroke-width="1"></circle>'
      : '<circle cx="' + x + '" cy="' + y + '" r="4.2" fill="#161616" stroke="' + color + '" stroke-width="1.8"></circle>';
  }

  function valueMarkup(spec, x, y) {
    var box = function (bx, w, text) {
      return '<rect x="' + bx + '" y="' + (y - 8) + '" width="' + w + '" height="16" rx="3" fill="#0d0d0d" stroke="#3b3b3b" stroke-width="1"></rect>' +
        '<text x="' + (bx + 6) + '" y="' + (y + 3.6) + '" fill="#cfcfcf" font-family=\'' + FONT_UI + '\' font-size="10.5">' + escapeHtml(text) + '</text>';
    };
    if (spec.kind === 'check') {
      return '<rect x="' + x + '" y="' + (y - 7) + '" width="14" height="14" rx="2.5" fill="#0d0d0d" stroke="#3b3b3b" stroke-width="1"></rect>' +
        (isTrue(spec.text)
          ? '<polyline points="' + (x + 3) + ',' + y + ' ' + (x + 6) + ',' + (y + 3.5) + ' ' + (x + 11) + ',' + (y - 4) + '" fill="none" stroke="#e8e8e8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></polyline>'
          : '');
    }
    if (spec.kind === 'swatch') {
      return '<rect x="' + x + '" y="' + (y - 8) + '" width="30" height="16" rx="3" fill="' + spec.text + '" stroke="#3b3b3b" stroke-width="1"></rect>';
    }
    if (spec.kind === 'multi') {
      return spec.parts.map(function (part, i) {
        var bx = x + i * (spec.bw + 3);
        var num = part.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '.0');
        if (!spec.labels) return box(bx, spec.bw, num);
        return '<rect x="' + bx + '" y="' + (y - 8) + '" width="' + spec.bw + '" height="16" rx="3" fill="#232323" stroke="#4a4a4a" stroke-width="1"></rect>' +
          '<text x="' + (bx + 5) + '" y="' + (y + 3.6) + '" fill="#8f8f8f" font-family=\'' + FONT_UI + '\' font-size="9.5" font-weight="700">' + spec.labels[i] + '</text>' +
          '<text x="' + (bx + 16) + '" y="' + (y + 3.6) + '" fill="#d6d6d6" font-family=\'' + FONT_UI + '\' font-size="10.5">' + escapeHtml(num) + '</text>';
      }).join('');
    }
    return box(x, spec.w, spec.text);
  }

  function pinRowMarkup(node, layout, pin, index, side, connectedSet, labelled) {
    var p = pinAnchor(node, layout, side, index);
    var connected = connectedSet.has(node.id + '.' + pin.id);
    var label = labelled ? String(pin.name || '') : '';
    var out = pinGlyph(pin, p.x, p.y, connected);

    if (label) {
      out += '<text x="' + (side === 'in' ? p.x + 12 : p.x - 12) + '" y="' + (p.y + 3.8) + '" fill="#d9d9d9" ' +
        'font-family=\'' + FONT_UI + '\' font-size="11"' + (side === 'out' ? ' text-anchor="end"' : '') + '>' + escapeHtml(label) + '</text>';
    }
    var spec = side === 'in' && !connected ? layout.specs[index] : null;
    if (spec) {
      var lw = layout.labelColW ? layout.labelColW + 6 : (label ? textWidth(label, LABEL_FONT) + 6 : 0);
      out += valueMarkup(spec, p.x + 12 + lw, p.y);
    }
    return '<g class="bp-pin"><title>' + escapeHtml(pin.name || pin.type || '') + ' · ' + escapeHtml(pin.type || '') + '</title>' + out + '</g>';
  }

  function renderGraph(graph) {
    var nodes = (graph.nodes || []).filter(function (node) {
      return node && node.id != null;
    }).map(function (node) {
      return {
        id: String(node.id),
        title: String(node.title || node.id),
        subtitle: node.subtitle ? String(node.subtitle) : '',
        style: node.style ? String(node.style) : '',
        theme: graph.theme === 'unity' ? 'unity' : '',
        kind: String(node.kind || 'default').toLowerCase(),
        color: /^#[0-9a-f]{3,8}$/i.test(String(node.color || '')) ? String(node.color) : '',
        inputs: Array.isArray(node.inputs) ? node.inputs.filter(Boolean) : [],
        outputs: Array.isArray(node.outputs) ? node.outputs.filter(Boolean) : [],
        x: Number(node.x) || 0,
        y: Number(node.y) || 0
      };
    });

    if (!nodes.length) return '';

    var comments = (Array.isArray(graph.comments) ? graph.comments : []).filter(function (comment) {
      return comment && Number.isFinite(Number(comment.x)) && Number.isFinite(Number(comment.y));
    }).map(function (comment) {
      return {
        x: Number(comment.x),
        y: Number(comment.y),
        w: Math.max(120, Number(comment.w) || 320),
        h: Math.max(80, Number(comment.h) || 200),
        title: String(comment.title || comment.text || ''),
        color: /^#[0-9a-f]{3,8}$/i.test(String(comment.color || '')) ? String(comment.color) : '#d9d9d9',
        fontSize: Math.max(10, Math.min(48, Number(comment.fontSize) || 18))
      };
    });

    var pinMap = new Map();
    var connected = new Set();
    var wireList = Array.isArray(graph.wires) ? graph.wires : [];
    wireList.forEach(function (wire) {
      if (wire && wire.from != null && wire.to != null) {
        connected.add(String(wire.from));
        connected.add(String(wire.to));
      }
    });

    nodes.forEach(function (node) {
      var layout = layoutNode(node);
      node.layout = layout;
      node.w = layout.w;
      node.h = layout.h;
      node.inputs.forEach(function (pin, index) {
        if (pin.id == null) return;
        var a = pinAnchor(node, layout, 'in', index);
        pinMap.set(node.id + '.' + pin.id, { x: node.x + a.x, y: node.y + a.y, pin: pin });
      });
      node.outputs.forEach(function (pin, index) {
        if (pin.id == null) return;
        var a = pinAnchor(node, layout, 'out', index);
        pinMap.set(node.id + '.' + pin.id, { x: node.x + a.x, y: node.y + a.y, pin: pin });
      });
    });

    var wires = wireList.map(function (wire) {
      if (!wire || wire.from == null || wire.to == null) return '';
      var from = pinMap.get(String(wire.from));
      var to = pinMap.get(String(wire.to));
      if (!from || !to) return '';
      var dx = Math.abs(to.x - from.x);
      var bend = Math.max(44, Math.min(200, dx * 0.5));
      var path = 'M' + from.x + ',' + from.y + ' C' + (from.x + bend) + ',' + from.y + ' ' + (to.x - bend) + ',' + to.y + ' ' + to.x + ',' + to.y;
      var isExec = String(from.pin.type || '').toLowerCase() === 'exec';
      var color = pinPaint(from.pin);
      return '<path d="' + path + '" fill="none" stroke="#050505" stroke-width="' + (isExec ? 5 : 4.4) + '" stroke-linecap="round" opacity="0.55"></path>' +
        '<path class="bp-wire" d="' + path + '" fill="none" stroke="' + color + '" stroke-width="' + (isExec ? 2.8 : 2.2) + '" stroke-linecap="round"></path>';
    }).join('');

    var gradients = {};
    function gradientId(color) {
      var key = 'bpg' + color.replace('#', '');
      gradients[key] = color;
      return key;
    }

    var nodeMarkup = nodes.map(function (node) {
      var L = node.layout;
      var unity = node.theme === 'unity';
      var HEADER_H = metricsFor(node).header;
      var body = unity ? '#323232' : '#1d1d1d';
      var markup = '';
      var anyPin = node.outputs[0] || node.inputs[0];
      var tint = node.color || (anyPin ? pinPaint(anyPin) : '#808080');

      if (L.style === 'knot') {
        markup = '<circle cx="11" cy="11" r="6" fill="' + tint + '" stroke="#0b0b0b" stroke-width="1.4"></circle>';
      } else if (L.style === 'pill') {
        var fill = node.color || '#6a6a6a';
        var textColor = isLight(fill) ? '#101010' : '#f4f4f4';
        var tx = (node.inputs.length ? 28 : 14) + (L.w - (node.inputs.length ? 28 : 14) - (node.outputs.length ? 28 : 14)) / 2;
        markup = '<rect x="0" y="0" width="' + L.w + '" height="' + L.h + '" rx="13" fill="' + fill + '" stroke="' + shade(fill, 0.45) + '" stroke-width="1.4"></rect>' +
          '<text x="' + tx + '" y="' + (L.h / 2 + 4.2) + '" text-anchor="middle" fill="' + textColor + '" font-family=\'' + FONT_UI + '\' font-size="12" font-weight="700">' + escapeHtml(node.title) + '</text>' +
          node.inputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'in', connected, false); }).join('') +
          node.outputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'out', connected, false); }).join('');
      } else if (L.style === 'compact') {
        markup = '<rect x="0" y="0" width="' + L.w + '" height="' + L.h + '" rx="9" fill="' + mix(body, tint, 0.2) + '" stroke="' + rgba(tint, 0.7) + '" stroke-width="1.2"></rect>' +
          '<text x="' + (node.inputs.length ? 28 : 12) + '" y="' + (L.h / 2 + 4.2) + '" fill="#ececec" font-family=\'' + FONT_UI + '\' font-size="12" font-weight="600">' + escapeHtml(node.title) + '</text>' +
          node.inputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'in', connected, false); }).join('') +
          node.outputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'out', connected, false); }).join('');
      } else if (L.style === 'operator') {
        markup = '<rect x="0" y="0" width="' + L.w + '" height="' + L.h + '" rx="9" fill="' + body + '" fill-opacity="0.96" stroke="#0a0a0a" stroke-width="1.2"></rect>' +
          '<text x="' + (L.colIn + L.symW / 2) + '" y="' + (L.h / 2 + 9) + '" text-anchor="middle" fill="#8a8a8a" font-family=\'' + FONT_UI + '\' font-size="26" font-weight="700">' + escapeHtml(node.title) + '</text>' +
          node.inputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'in', connected, false); }).join('') +
          node.outputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'out', connected, false); }).join('');
      } else {
        var head = unity ? (node.color || '#3f3f3f') : (node.color || NODE_COLORS[node.kind] || NODE_COLORS.default);
        var R = unity ? 4 : 8;
        var hh = L.headerH;
        markup = '<rect x="0" y="0" width="' + L.w + '" height="' + L.h + '" rx="' + R + '" fill="' + body + '" fill-opacity="0.96" stroke="' + (unity ? '#171717' : '#0a0a0a') + '" stroke-width="1.2"></rect>' +
          '<path d="M0,' + R + ' A' + R + ',' + R + ' 0 0 1 ' + R + ',0 H' + (L.w - R) + ' A' + R + ',' + R + ' 0 0 1 ' + L.w + ',' + R + ' V' + hh + ' H0 Z" fill="' + (unity ? head : 'url(#' + gradientId(head) + ')') + '"></path>' +
          '<text x="12" y="' + (node.subtitle ? 17 : 17.5) + '" fill="#ffffff" font-family=\'' + FONT_UI + '\' font-size="12" font-weight="700">' + escapeHtml(node.title) + '</text>' +
          (node.subtitle ? '<text x="12" y="' + (HEADER_H + 7) + '" fill="rgba(255,255,255,0.72)" font-family=\'' + FONT_UI + '\' font-size="10" font-style="italic">' + escapeHtml(node.subtitle) + '</text>' : '') +
          node.inputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'in', connected, true); }).join('') +
          node.outputs.map(function (pin, i) { return pinRowMarkup(node, L, pin, i, 'out', connected, true); }).join('');
      }
      return '<g class="bp-node" transform="translate(' + node.x + ' ' + node.y + ')">' + markup + '</g>';
    }).join('');

    var commentMarkup = comments.map(function (comment) {
      var stripH = Math.round(comment.fontSize * 1.5);
      var lines = comment.title.split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean).slice(0, 3);
      var size = Math.max(11, Math.round(comment.fontSize * 0.78));
      var label = lines.length
        ? '<text x="12" y="' + (stripH / 2 + size * 0.36) + '" fill="#f2f2f2" font-family=\'' + FONT_UI + '\' font-size="' + size + '" font-weight="700">' +
          lines.map(function (line, index) {
            return '<tspan x="12" dy="' + (index ? size + 3 : 0) + '">' + escapeHtml(line) + '</tspan>';
          }).join('') + '</text>'
        : '';
      return '<g transform="translate(' + comment.x + ' ' + comment.y + ')">' +
        '<rect x="0" y="0" width="' + comment.w + '" height="' + comment.h + '" rx="6" fill="' + rgba(comment.color, 0.2) + '" stroke="' + rgba(comment.color, 0.55) + '" stroke-width="1.4"></rect>' +
        '<path d="M0,6 A6,6 0 0 1 6,0 H' + (comment.w - 6) + ' A6,6 0 0 1 ' + comment.w + ',6 V' + stripH + ' H0 Z" fill="' + rgba(comment.color, 0.38) + '"></path>' +
        label +
        '</g>';
    }).join('');

    var defs = Object.keys(gradients).map(function (id) {
      var c = gradients[id];
      return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="' + c + '"></stop><stop offset="1" stop-color="' + shade(c, 0.5) + '"></stop></linearGradient>';
    }).join('');

    var maxX = nodes.reduce(function (max, node) { return Math.max(max, node.x + node.w); }, 0);
    var maxY = nodes.reduce(function (max, node) { return Math.max(max, node.y + node.h); }, 0);
    comments.forEach(function (comment) {
      maxX = Math.max(maxX, comment.x + comment.w);
      maxY = Math.max(maxY, comment.y + comment.h);
    });

    var width = Math.max(Number(graph.width) || 0, maxX + 70, 420);
    var height = Math.max(Number(graph.height) || 0, maxY + 70, 280);

    return '<svg class="bp-svg" viewBox="0 0 ' + width + ' ' + height + '" preserveAspectRatio="xMidYMid meet" ' +
      'data-bp-width="' + width + '" data-bp-height="' + height + '"><defs>' + defs + '</defs>' +
      '<g>' + commentMarkup + '</g>' +
      '<g>' + wires + '</g>' +
      '<g>' + nodeMarkup + '</g>' +
      '</svg>';
  }

  window.renderBlueprintGraph = renderGraph;
})();
