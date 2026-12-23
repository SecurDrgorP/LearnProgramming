/* Simulations about code: tracer, search, sort, web playground, JavaScript console */
(function () {
'use strict';
var S = window.SIMS, h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, say = UI.say, stepper = UI.stepper;

/* Code tracer: one line at a time, with the boxes in memory */
S.trace = function (box, c) {
  var data, inputs = (c.inputs || []).map(function (f) { return f[1]; }), msg = say(), code = h('div', { class: 'tracecode' }), vars = h('div', { class: 'vars' }), out = h('pre', { class: 'screen' });
  function build() { data = c.make ? TRACES[c.make].apply(null, inputs) : { code: c.code, steps: c.steps }; clear(code); data.code.forEach(function (l, i) { add(code, h('div', { class: 'ln' }, h('i', { text: i + 1 }), h('code', { text: l || ' ' }))); }); }
  var st = stepper(function () { return data.steps.length + 1; }, function (i) {
    var s = i ? data.steps[i - 1] : null, p = i > 1 ? data.steps[i - 2] : { v: {}, o: '' };
    Array.prototype.forEach.call(code.children, function (e, k) { e.classList.toggle('on', !!s && k === s.l); });
    clear(vars);
    if (!s) { add(vars, h('em', {}, 'No boxes yet')); out.textContent = ''; msg.textContent = 'Before each step, ask: what will change?'; code.scrollTop = 0; return; }
    var ch = [], keys = Object.keys(s.v);
    keys.forEach(function (k) { var nw = p.v[k] !== s.v[k]; if (nw) ch.push(k + ' is now ' + s.v[k]); add(vars, h('div', { class: 'var' + (nw ? ' new' : '') }, h('small', { text: k }), h('b', { text: s.v[k] }))); });
    if (!keys.length) add(vars, h('em', {}, 'No boxes yet'));
    out.textContent = s.o; out.scrollTop = out.scrollHeight;
    var scr = s.o !== p.o;
    msg.textContent = 'Line ' + (s.l + 1) + ': ' + (s.n || ((ch.length ? ch.join(', ') + '. ' : scr ? '' : 'read it. No box changes.') + (scr ? 'The screen changed.' : '')));
    var on = code.children[s.l]; if (on) code.scrollTop = Math.max(0, on.offsetTop - code.offsetTop - 90);
  }, 1000);
  var form = c.inputs ? h('div', { class: 'controls' }, c.inputs.map(function (f, i) { var e = h('input', { type: 'number', value: f[1], min: f[2], max: f[3], oninput: function () { var n = Number(e.value); if (e.value === '' || !isFinite(n)) return; inputs[i] = Math.max(f[2], Math.min(f[3], n)); st.stop(); build(); st.go(0); } }); return h('label', { class: 'field' }, f[0], e); })) : null;
  build(); add(box, [form, h('div', { class: 'split' }, code, h('div', {}, h('b', {}, 'Boxes in memory'), vars, h('b', {}, 'Screen'), out)), msg, st.bar]); st.go(0); return st.stop;
};
function T(code) { this.code = code.split('\n'); this.steps = []; this.v = {}; this.o = ''; }
/* line number, changed boxes (undefined removes a box), printed text, note */
T.prototype.s = function (l, ch, print, note) {
  var k, c = {}; for (k in (ch || {})) { if (ch[k] === undefined) delete this.v[k]; else this.v[k] = String(ch[k]); }
  if (print != null) this.o += (this.o ? '\n' : '') + print;
  for (k in this.v) c[k] = this.v[k];
  this.steps.push({ l: l - 1, v: c, o: this.o, n: note }); return this;
};
function ask(x, m) { return 'is ' + x + ' greater than ' + m + '? ' + (x > m ? 'Yes: go inside.' : 'No: jump over the next line.'); }
var TRACES = {
  area: function (a, b) { return new T('READ length\nREAD width\narea = length * width\nSHOW area').s(1, { length: a }).s(2, { width: b }).s(3, { area: a * b }).s(4, {}, a * b); },
  largest: function (a, b, c) {
    var t = new T('READ a, b, c\nlargest = a\nIF b > largest\n  largest = b\nIF c > largest\n  largest = c\nSHOW largest'), m = a;
    t.s(1, { a: a, b: b, c: c }).s(2, { largest: a }).s(3, {}, null, ask(b, m)); if (b > m) { m = b; t.s(4, { largest: m }); }
    t.s(5, {}, null, ask(c, m)); if (c > m) { m = c; t.s(6, { largest: m }); } return t.s(7, {}, m);
  },
  sum: function (n) { n = Math.round(n); var t = new T('total = 0\nFOR n FROM 1 TO ' + n + '\n  total = total + n\nSHOW total'), s = 0; t.s(1, { total: 0 }); for (var i = 1; i <= n; i++) { t.s(2, { n: i }); s += i; t.s(3, { total: s }); } return t.s(4, {}, s); },
  javaSquares: function () {
    var t = new T('static int square(int n) {\n  return n * n;\n}\n\npublic static void main(String[] args) {\n  for (int i = 1; i <= 4; i++) {\n    System.out.println(square(i));\n  }\n}');
    for (var i = 1; i <= 4; i++) { t.s(6, { i: i }).s(7, {}, null, 'main calls square(' + i + ') and waits.').s(1, { n: i }).s(2, {}, null, 'square returns ' + i * i + ' to main.').s(7, { n: undefined }, i * i); }
    return t.s(6, { i: undefined }, null, 'i would be 5, so the loop stops.');
  },
  cppAdd: function (a, b) { return new T('#include <iostream>\nusing namespace std;\n\nint main() {\n  double a, b;\n  cout << "Two numbers: ";\n  cin >> a >> b;\n  cout << a + b << endl;\n  return 0;\n}').s(5, { a: '?', b: '?' }, null, 'two boxes are created. They have no useful value yet.').s(6, {}, 'Two numbers: ').s(7, { a: a, b: b }, null, 'cin waits for the keyboard and fills the two boxes.').s(8, {}, a + b).s(9, {}, null, '0 means: finished without problems.'); },
  cppHighest: function (a, b, c) {
    var v = [a, b, c], t = new T('int highest(vector<int> v) {\n  int best = v[0];\n  for (int x : v)\n    if (x > best)\n      best = x;\n  return best;\n}'), m = a;
    t.s(1, { v: '{' + v.join(', ') + '}' }).s(2, { best: m });
    v.forEach(function (x) { t.s(3, { x: x }).s(4, {}, null, ask(x, m)); if (x > m) { m = x; t.s(5, { best: m }); } });
    return t.s(6, { x: undefined }, null, 'the function returns ' + m + '.');
  }
};

/* Guess the number */
S.guess = function (box) {
  var secret, lo, hi, n, msg = say(), bar = h('div', { class: 'range' }, h('span')), f = h('input', { type: 'number', min: 1, max: 100, onkeydown: function (e) { if (e.key === 'Enter') go(); } });
  function reset() { secret = 1 + Math.floor(Math.random() * 100); lo = 1; hi = 100; n = 0; msg.textContent = 'I chose a number from 1 to 100. The coloured zone shows where it can be.'; draw(); }
  function draw() { var s = bar.firstChild; s.style.left = (lo - 1) + '%'; s.style.width = (hi - lo + 1) + '%'; s.textContent = hi - lo > 14 ? lo + ' to ' + hi : ''; zone.textContent = 'It is between ' + lo + ' and ' + hi + '.'; }
  function go() {
    var g = Number(f.value); if (f.value === '' || Math.floor(g) !== g || g < 1 || g > 100) { msg.textContent = 'Please type a whole number from 1 to 100. (In Python, try / except does this check.)'; return; }
    n++; if (g === secret) { lo = hi = g; msg.textContent = 'You win in ' + n + ' tries!'; } else if (g < secret) { lo = Math.max(lo, g + 1); msg.textContent = 'Higher. Tries: ' + n; } else { hi = Math.min(hi, g - 1); msg.textContent = 'Lower. Tries: ' + n; }
    f.value = ''; f.focus(); draw();
  }
  var zone = h('p', { class: 'result' });
  add(box, [bar, zone, h('div', { class: 'controls' }, h('label', { class: 'field' }, 'Your guess', f), btn('Try', go), btn('New game', reset, 'ghost')), msg]); reset();
};

/* Stack and queue side by side */
S.stackqueue = function (box) {
  var names = ['Ali', 'Mia', 'Tom', 'Zoe', 'Sam', 'Lea'], k = 3, st = names.slice(0, 3), q = names.slice(0, 3), msg = say('The same three names went into both. Take one from each: who comes out?'), A = h('div', { class: 'stack' }), Q = h('div', { class: 'queue' });
  function chips(e, l) { clear(e); l.forEach(function (x, i) { add(e, h('div', { class: 'chip' + (i ? '' : ' on') }, x)); }); }
  function draw() { chips(A, st.slice().reverse()); chips(Q, q); }
  add(box, [h('div', { class: 'split' }, h('div', {}, h('b', {}, '🍽️ Stack: pile of plates'), A), h('div', {}, h('b', {}, '🧍 Queue: line at a shop'), Q)), h('div', { class: 'controls' }, btn('Add to both', function () { if (st.length > 5) { msg.textContent = 'Enough! Take some out first.'; return; } var x = names[k++ % 6]; st.push(x); q.push(x); msg.textContent = x + ' goes on top of the stack, and to the end of the queue.'; draw(); }), btn('Take one from each', function () { var a = st.pop(), b = q.shift(); msg.textContent = a ? 'The stack gives ' + a + ' (last in, first out). The queue gives ' + b + ' (first in, first out).' : 'Both are empty.'; draw(); })), msg]); draw();
};

/* Search on cards */
S.search = function (box) {
  var a = [3, 7, 11, 18, 24, 29, 35, 42, 48, 53, 61, 66, 74, 80, 89, 95], target = 61, mode = 'binary', steps = [], msg = say(), row = h('div', { class: 'cells' });
  function build() {
    steps = []; var i, lo = 0, hi = 15, m;
    if (mode === 'linear') { for (i = 0; i < 16; i++) { steps.push([i, 15, i]); if (a[i] === target) return; } }
    while (lo <= hi) { m = (lo + hi) >> 1; steps.push([lo, hi, m]); if (a[m] === target) return; if (a[m] < target) lo = m + 1; else hi = m - 1; }
  }
  var st = stepper(function () { return steps.length; }, function (i) {
    var s = steps[i], v = a[s[2]]; clear(row);
    a.forEach(function (x, k) { add(row, h('div', { class: 'cell' + (k === s[2] ? (x === target ? ' ok' : ' on') : k < s[0] || k > s[1] ? ' off' : '') }, k === s[2] ? x : '?')); });
    msg.textContent = 'Look ' + (i + 1) + ': the card shows ' + v + '. ' + (v === target ? 'Found ' + target + ' in ' + (i + 1) + (i ? ' looks!' : ' look!') : mode === 'linear' ? 'Not ' + target + '. Try the next card.' : target > v ? target + ' is bigger: throw away the left part.' : target + ' is smaller: throw away the right part.');
  });
  function again() { st.stop(); build(); st.go(0); }
  var sel = h('select', { onchange: function () { target = +sel.value; again(); } }, a.map(function (x) { return h('option', { value: x, selected: x === target }, x); }));
  var md = h('select', { onchange: function () { mode = md.value; again(); } }, h('option', { value: 'binary' }, 'Binary: open the middle'), h('option', { value: 'linear' }, 'Linear: one by one'));
  add(box, [h('div', { class: 'controls' }, h('label', { class: 'field' }, 'Find', sel), h('label', { class: 'field' }, 'Way to search', md)), row, msg, st.bar]); build(); st.go(0); return st.stop;
};

/* Bubble sort */
S.bubble = function (box) {
  var steps, msg = say(), row = h('div', { class: 'bars' });
  function build(a) {
    steps = [{ a: a.slice(), e: a.length, t: 'Compare neighbours. If the left one is taller, they swap.' }]; var sw = 0, e, i, x, y;
    for (e = a.length - 1; e > 0; e--) for (i = 0; i < e; i++) { x = a[i]; y = a[i + 1]; if (x > y) { a[i] = y; a[i + 1] = x; sw++; } steps.push({ a: a.slice(), i: i, e: e + 1, t: x + ' and ' + y + ': ' + (x > y ? 'swap!' : 'already in order.') + ' Swaps so far: ' + sw }); }
    steps.push({ a: a.slice(), e: 0, t: 'Sorted! ' + (steps.length - 1) + ' comparisons, ' + sw + ' swaps.' });
  }
  var st = stepper(function () { return steps.length; }, function (n) { var s = steps[n]; clear(row); s.a.forEach(function (x, k) { var b = h('div', { class: 'bar' + (k === s.i || k === s.i + 1 ? ' on' : k >= s.e ? ' ok' : '') }, x); b.style.height = 24 + x * 1.5 + 'px'; add(row, b); }); msg.textContent = s.t; }, 700);
  function rnd() { st.stop(); var a = []; while (a.length < 7) { var x = 10 + Math.floor(Math.random() * 85); if (a.indexOf(x) < 0) a.push(x); } build(a); st.go(0); }
  add(box, [row, msg, st.bar, h('div', { class: 'controls' }, btn('New numbers', rnd, 'ghost'))]); build([52, 28, 90, 15, 67, 41, 33]); st.go(0); return st.stop;
};

/* Files: append or erase */
S.notebook = function (box) {
  var first = 'Sara,0611\nAdam,0622\n', file = first, ram = [], msg = say('The file is on the disk. Try mode "a", then mode "w".'), F = h('pre', { class: 'screen' }), P = h('div', { class: 'vars' });
  var f = h('input', { value: 'Mia,0633' }), m = h('select', {}, h('option', { value: 'a' }, '"a": add at the end'), h('option', { value: 'w' }, '"w": write from zero'));
  function draw() { F.textContent = file || '(empty file)'; clear(P); if (!ram.length) add(P, h('em', {}, 'The program has read nothing yet')); ram.forEach(function (l) { var x = l.split(','); add(P, h('div', { class: 'var' }, h('small', { text: x[0] }), h('b', { text: x[1] || '?' }))); }); }
  add(box, [h('div', { class: 'controls' }, h('label', { class: 'field' }, 'Line', f), h('label', { class: 'field' }, 'Mode', m), btn('Write to the file', function () { if (m.value === 'w') { file = f.value + '\n'; msg.textContent = 'Mode "w" erased everything first! Only the new line is left.'; } else { file += f.value + '\n'; msg.textContent = 'Mode "a" kept the old lines and added yours at the end.'; } draw(); }), btn('Read the file', function () { ram = file.split('\n').filter(Boolean); msg.textContent = 'The program read ' + ram.length + ' line(s) and cut each one at the comma.'; draw(); })), h('div', { class: 'split' }, h('div', {}, h('b', {}, '🗄️ contacts.txt on the disk'), F), h('div', {}, h('b', {}, '🍽️ In the program'), P)), msg, h('div', { class: 'controls' }, btn('Start again', function () { file = first; ram = []; draw(); }, 'ghost'))]); draw();
};

/* Web playground: edit and see the page. It runs in a closed frame. */
S.web = function (box, c) {
  var store = {}, areas = {}, t = null, tag = 'script', fr = h('iframe', { class: 'preview', sandbox: 'allow-scripts allow-forms allow-modals', title: 'Your page' });
  function onmsg(e) { if (e.source === fr.contentWindow && e.data && typeof e.data.key === 'string') store[e.data.key] = String(e.data.value); }
  window.addEventListener('message', onmsg);
  function val(k) { return areas[k] ? areas[k].value : ''; }
  function js(s) { return '<' + tag + '>' + s + '</' + tag + '>'; }
  function run() {
    var shim = 'Object.defineProperty(window,"localStorage",{value:(function(){var d=' + JSON.stringify(store).replace(/</g, '\\x3c') + ';return{getItem:function(k){return k in d?d[k]:null},setItem:function(k,v){d[k]=String(v);parent.postMessage({key:k,value:String(v)},"*")}}})()});' +
      'window.addEventListener("submit",function(e){if(!e.defaultPrevented){e.preventDefault();var p=document.createElement("p");p.textContent="Sent! (In this lab, nothing is really saved.)";e.target.appendChild(p);}});' +
      'window.onerror=function(m){var p=document.createElement("pre");p.style.color="#c2413b";p.textContent="JavaScript error: "+m;(document.body||document.documentElement).appendChild(p);};';
    fr.srcdoc = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font-family:Arial,sans-serif;padding:12px}' + val('css') + '</style>' + js(shim) + '</head><body>' + val('html') + js(val('js')) + '</body></html>';
  }
  var kinds = ['html', 'css', 'js'].filter(function (k) { return c[k] != null; });
  var ed = h('div', { class: 'editors' }, kinds.map(function (k) {
    var a = areas[k] = h('textarea', { class: 'code', spellcheck: 'false', rows: Math.min(12, c[k].split('\n').length + 1), oninput: function () { clearTimeout(t); t = setTimeout(run, 500); } }); a.value = c[k];
    return h('label', {}, { html: 'HTML', css: 'CSS', js: 'JavaScript' }[k], a);
  }));
  add(box, [h('p', { class: 'caption', text: c.task }), h('div', { class: 'split' }, ed, h('div', {}, h('b', {}, 'Your page'), fr)), h('div', { class: 'controls' }, btn('Refresh the page', run), c.phone ? btn('Phone / computer size', function () { fr.classList.toggle('phone'); }, 'ghost') : null, btn('Original code', function () { kinds.forEach(function (k) { areas[k].value = c[k]; }); store = {}; run(); }, 'ghost'))]); run();
  return function () { clearTimeout(t); window.removeEventListener('message', onmsg); };
};

/* JavaScript console: really runs the code, and stops it after 2 seconds */
S.js = function (box, c) {
  var ta = h('textarea', { class: 'code', spellcheck: 'false', rows: 12, 'aria-label': 'JavaScript code' }), out = h('pre', { class: 'screen', 'aria-live': 'polite' }), w = null, t = null, url = null; ta.value = c.code;
  function stop() { if (w) w.terminate(); w = null; clearTimeout(t); if (url) URL.revokeObjectURL(url); url = null; }
  function run() {
    stop(); out.textContent = ''; var n = 0;
    url = URL.createObjectURL(new Blob(['var console={log:function(){postMessage({o:Array.prototype.map.call(arguments,function(x){return typeof x==="object"?JSON.stringify(x):String(x)}).join(" ")})}};try{(new Function("console",' + JSON.stringify(ta.value) + '))(console)}catch(e){postMessage({o:e.name+": "+e.message})}postMessage({end:1});'], { type: 'text/javascript' }));
    w = new Worker(url);
    w.onmessage = function (e) { if (e.data.end) { if (!n) out.textContent = '(nothing was printed)'; stop(); } else if (n++ < 300) out.textContent += e.data.o + '\n'; };
    t = setTimeout(function () { stop(); out.textContent += 'Stopped after 2 seconds. Is there an endless loop?'; }, 2000);
  }
  add(box, [h('p', { class: 'caption', text: c.task }), h('div', { class: 'split' }, ta, out), h('div', { class: 'controls' }, btn('Run ▶', run), btn('Original code', function () { ta.value = c.code; run(); }, 'ghost'))]); run(); return stop;
};
})();
