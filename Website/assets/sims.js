/* Live simulations. Each one is SIMS.name(box, config) and may return a cleanup function. */
(function () {
'use strict';
function h(tag, attrs) {
  var e = document.createElement(tag), a = attrs || {};
  Object.keys(a).forEach(function (k) {
    if (k === 'class') e.className = a[k];
    else if (k === 'text') e.textContent = a[k];
    else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), a[k]);
    else if (a[k] === true) e.setAttribute(k, '');
    else if (a[k] !== false && a[k] != null) e.setAttribute(k, a[k]);
  });
  for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
  return e;
}
function add(e, c) {
  if (c == null) return;
  if (Array.isArray(c)) c.forEach(function (x) { add(e, x); });
  else e.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
}
function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }
function btn(label, fn, cls) { return h('button', { type: 'button', class: 'btn ' + (cls || ''), onclick: fn }, label); }
function say(text) { return h('p', { class: 'caption', 'aria-live': 'polite', text: text || '' }); }
function shuffle(a, seed) {
  var r = a.slice(), s = seed || 7;
  for (var i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; }
  return r;
}
/* Step / Back / Play / Restart controls shared by many simulations */
function stepper(count, draw, ms) {
  var i = 0, timer = null;
  var back = btn('Back', function () { stop(); go(i - 1); }, 'ghost');
  var next = btn('Next step', function () { stop(); go(i + 1); });
  var play = btn('Play', function () { if (timer) return stop(); if (i >= count() - 1) go(0); play.textContent = 'Pause'; timer = setInterval(function () { if (i >= count() - 1) stop(); else go(i + 1); }, ms || 1100); }, 'ghost');
  var again = btn('Restart', function () { stop(); go(0); }, 'ghost');
  var num = h('span', { class: 'stepnum' });
  function stop() { clearInterval(timer); timer = null; play.textContent = 'Play'; }
  function go(n) { i = Math.max(0, Math.min(count() - 1, n)); num.textContent = 'Step ' + (i + 1) + ' of ' + count(); back.disabled = i === 0; next.disabled = i === count() - 1; draw(i); }
  return { bar: h('div', { class: 'controls' }, next, back, play, again, num), go: go, stop: stop };
}
var S = {}, K = { h: h, add: add, clear: clear, btn: btn, say: say, shuffle: shuffle, stepper: stepper };
window.SIMS = S; window.UI = K;

/* Put each thing in the right group */
S.sort = function (box, c) {
  var left = shuffle(c.items, c.items.length + 3), ok = 0, tries = 0, msg = say('Read the card, then choose its group.');
  var card = h('div', { class: 'bigcard' }), score = h('span', { class: 'stepnum' });
  var bins = h('div', { class: 'bins' }, c.bins.map(function (b, i) {
    var list = h('ul');
    return h('div', { class: 'bin' }, h('button', { type: 'button', class: 'btn', onclick: function () {
      if (!left.length) return; tries++;
      var it = left[0];
      if (it[1] === i) { ok++; left.shift(); add(list, h('li', { text: it[0] })); msg.textContent = 'Yes: ' + it[0] + ' → ' + b + '.'; }
      else { left.push(left.shift()); msg.textContent = it[0] + ' is not ' + b + '. This card goes to the back; think about it again.'; }
      draw();
    } }, b), list);
  }));
  function draw() { card.textContent = left.length ? left[0][0] : 'Finished! ' + ok + ' correct in ' + tries + ' tries.'; score.textContent = left.length + ' cards left'; }
  add(box, [h('div', { class: 'row' }, card, score), bins, msg, h('div', { class: 'controls' }, btn('Start again', function () { clear(box); S.sort(box, c); }, 'ghost'))]); draw();
};

/* A message that travels from place to place */
S.flow = function (box, c) {
  var msg = say(), nodes = c.nodes.map(function (n) { return h('div', { class: 'node' }, h('span', { class: 'emo', 'aria-hidden': 'true' }, n[0]), h('b', { text: n[1] })); });
  var line = h('div', { class: 'flow' }); nodes.forEach(function (n, i) { if (i) add(line, h('span', { class: 'arr', 'aria-hidden': 'true' }, '→')); add(line, n); });
  var st = stepper(function () { return c.steps.length; }, function (i) {
    nodes.forEach(function (n, k) { n.classList.toggle('on', k === c.steps[i][0]); });
    msg.textContent = (i + 1) + '. ' + c.steps[i][1];
  }, 1800);
  add(box, [line, msg, st.bar]); st.go(0); return st.stop;
};

/* RAM, disk and a power cut */
S.power = function (box) {
  var ram = '', disk = '', on = true, msg = say('Type a sentence. Then try a power cut before you save.');
  var ta = h('textarea', { rows: 2, 'aria-label': 'Your document', placeholder: 'Type your homework here', oninput: function () { ram = ta.value; draw(); } });
  var R = h('div', { class: 'node wide' }), D = h('div', { class: 'node wide' });
  var cut = btn('Power cut!', function () {
    on = !on;
    if (!on) { ram = ''; ta.value = ''; msg.textContent = disk ? 'Dark! RAM is empty, but the disk still has your saved text.' : 'Dark! RAM is empty and nothing was on the disk. Your work is lost.'; }
    else { ram = disk; ta.value = disk; msg.textContent = disk ? 'Power is back. Your file was copied from the disk to RAM.' : 'Power is back, but there is no file to open.'; }
    draw();
  }, 'danger');
  var save = btn('Save', function () { disk = ram; msg.textContent = 'Saved: your text was copied from RAM to the disk.'; draw(); });
  function draw() {
    clear(R); add(R, [h('b', {}, '🍽️ RAM, the table'), h('code', { text: on ? (ram || '(empty)') : '(no power)' })]);
    clear(D); add(D, [h('b', {}, '🗄️ Disk, the cupboard'), h('code', { text: disk || '(no file)' })]);
    R.classList.toggle('off', !on); ta.disabled = save.disabled = !on; cut.textContent = on ? 'Power cut!' : 'Power on';
  }
  add(box, [ta, h('div', { class: 'flow' }, R, h('span', { class: 'arr' }, '→'), D), h('div', { class: 'controls' }, save, cut), msg]); draw();
};

/* Eight lamps make a byte */
S.lamps = function (box) {
  var bits = [0, 0, 0, 0, 0, 1, 0, 1], goal = 13, msg = say(), row = h('div', { class: 'lamps' }), sum = h('p', { class: 'result' });
  var letter = h('input', { class: 'one', 'aria-label': 'Type one letter', oninput: function () { var n = letter.value.codePointAt(0); if (n === undefined) return; if (n < 128) set(n); else msg.textContent = 'This sign is not in the old ASCII table. Unicode gives it number ' + n + '.'; } });
  function w(i) { return Math.pow(2, 7 - i); }
  function set(n) { bits = bits.map(function (_, i) { return (n >> (7 - i)) & 1; }); draw(); }
  function draw() {
    clear(row);
    bits.forEach(function (b, i) { add(row, h('button', { type: 'button', class: 'lamp' + (b ? ' on' : ''), 'aria-pressed': b ? 'true' : 'false', 'aria-label': 'Lamp ' + w(i), onclick: function () { bits[i] = 1 - bits[i]; draw(); row.children[i].focus(); } }, h('small', { text: w(i) }), h('b', { text: b }))); });
    var on = [], n = 0; bits.forEach(function (b, i) { if (b) { on.push(w(i)); n += w(i); } });
    sum.textContent = (on.length ? on.join(' + ') : '0') + ' = ' + n + (n > 32 && n < 127 ? '   →   ' + String.fromCharCode(n) : '');
    msg.textContent = n === goal ? 'Well done, you made ' + goal + '! Press “New number”.' : 'Challenge: switch the lamps to make ' + goal + '.';
  }
  add(box, [row, sum, h('div', { class: 'controls' }, h('label', { class: 'field' }, 'Type a letter', letter), btn('New number', function () { goal = 1 + Math.floor(Math.random() * 254); draw(); }), btn('All off', function () { set(0); }, 'ghost')), msg]); draw();
};

/* File explorer */
S.explorer = function (box) {
  var tree = { Documents: { 'Programming-Sara': { Session1: { 'devices.txt': 1 }, Session3: { 'my-name.txt': 1 }, Session4: { 'notes.txt': 1, 'holiday.jpg.exe': 1 } }, Photos: { 'cat.jpg': 1 } }, Music: { 'song.mp3': 1 } };
  var path = [], msg = say('Mission: open notes.txt. Then look at the path: it is the address.'), bar = h('div', { class: 'pathbar' }), list = h('div', { class: 'files' });
  function draw() {
    clear(bar); add(bar, h('button', { type: 'button', class: 'link', onclick: function () { path = []; draw(); } }, 'Computer'));
    path.forEach(function (p, i) { add(bar, [' / ', h('button', { type: 'button', class: 'link', onclick: function () { path = path.slice(0, i + 1); draw(); } }, p)]); });
    clear(list); var t = path.reduce(function (a, p) { return a[p]; }, tree);
    Object.keys(t).forEach(function (k) {
      var folder = t[k] !== 1;
      add(list, h('button', { type: 'button', class: 'file', onclick: function () {
        if (folder) { path.push(k); draw(); return; }
        var full = path.concat(k).join(' / ');
        msg.textContent = k === 'notes.txt' ? 'Mission complete! The path is: ' + full : /\.exe$/.test(k) ? 'Careful! This looks like a photo, but the real ending is .exe. It is a program. Do not open it.' : 'You opened ' + full + '. The ending ' + k.slice(k.lastIndexOf('.')) + ' tells the type.';
      } }, h('span', { class: 'emo' }, folder ? '📁' : '📄'), k));
    });
  }
  add(box, [bar, list, msg]); draw();
};

/* First print lines, with friendly errors */
S.printlab = function (box) {
  var ta = h('textarea', { class: 'code', rows: 6, spellcheck: 'false', 'aria-label': 'Your Python lines' }), out = h('pre', { class: 'screen' });
  ta.value = 'print("Hello")\nprint("My name is Sara")\nprint(2 + 3)';
  function one(l) {
    var t = l.trim(), m; if (!t || t[0] === '#') return null;
    if (/^P(rint|RINT)/.test(t)) return ['NameError: Python wants a small p in print'];
    if (!/^print/.test(t)) return ['this mini lab only knows print(...)'];
    if (!/^print\s*\(/.test(t)) return ['SyntaxError: the opening bracket ( is missing'];
    if ((t.match(/"/g) || []).length % 2) return ['SyntaxError: a quote " is missing'];
    if (!/\)$/.test(t)) return ['SyntaxError: the closing bracket ) is missing'];
    var x = t.replace(/^print\s*\(/, '').slice(0, -1).trim();
    if (x === '') return '';
    if (/^"[^"]*"$/.test(x)) return x.slice(1, -1);
    m = /^"([^"]*)"\s*\*\s*(\d{1,3})$/.exec(x); if (m) return new Array(+m[2] + 1).join(m[1]);
    m = /^(-?\d+)(?:\s*([+\-*])\s*(\d+))?$/.exec(x);
    if (m) { if (!m[2]) return m[1]; var a = +m[1], b = +m[3]; return String(m[2] === '+' ? a + b : m[2] === '-' ? a - b : a * b); }
    if (/^[A-Za-z_]\w*$/.test(x)) return ['NameError: ' + x + ' has no quotes, so Python thinks it is a variable'];
    return ['this mini lab knows text in "quotes", one small calculation, or "text" * number'];
  }
  function run() { var ls = ta.value.split('\n'), r = []; for (var i = 0; i < ls.length; i++) { var o = one(ls[i]); if (o === null) continue; if (Array.isArray(o)) { r.push('Line ' + (i + 1) + ': ' + o[0]); break; } r.push(o); } out.textContent = r.join('\n'); }
  add(box, [h('div', { class: 'split' }, ta, out), h('div', { class: 'controls' }, btn('Run ▶', run), btn('Give me a bug', function () { var b = ['print("Hello)', 'Print("Hello")', 'print("Hello"', 'print(Hello)']; ta.value = b[Math.floor(Math.random() * 4)]; run(); }, 'ghost')), h('p', { class: 'caption' }, 'This is a small training lab. Real Python in VS Code can do much more.')]); run();
};

/* Put the steps in order; the robot obeys literally */
S.order = function (box, c) {
  var chosen = [], msg = say(c.start), pool = shuffle(c.steps.map(function (s, i) { return [s, i]; }), 11), L = h('div', { class: 'files' }), R = h('ol', { class: 'chosen' });
  function draw() {
    clear(L); pool.forEach(function (p) { if (chosen.indexOf(p) < 0) add(L, h('button', { type: 'button', class: 'file', onclick: function () { chosen.push(p); draw(); } }, p[0])); });
    clear(R); chosen.forEach(function (p, i) { add(R, h('li', {}, p[0] + ' ', h('button', { type: 'button', class: 'link', 'aria-label': 'Remove ' + p[0], onclick: function () { chosen.splice(i, 1); draw(); } }, 'Remove'))); });
  }
  function run() {
    if (!chosen.length) { msg.textContent = 'The robot has no orders. It waits.'; return; }
    for (var i = 0; i < c.steps.length; i++) {
      if (!chosen[i]) { msg.textContent = 'It stops after step ' + i + '. A step is missing, and a robot does not guess.'; return; }
      if (chosen[i][1] !== i) { msg.textContent = 'Problem at step ' + (i + 1) + ', “' + chosen[i][0] + '”. ' + c.fail[chosen[i][1]]; return; }
    }
    msg.textContent = c.win;
  }
  add(box, [h('div', { class: 'split' }, h('div', {}, h('b', {}, 'Click the steps in order'), L), h('div', {}, h('b', {}, 'Your algorithm'), R)), h('div', { class: 'controls' }, btn('Run it ▶', run), btn('Clear', function () { chosen = []; draw(); }, 'ghost')), msg]); draw();
};

/* Walk through a flowchart */
S.flowchart = function (box) {
  var rain = 'yes', msg = say(), names = ['Start', 'Look at the sky', 'Does it rain?', 'Take an umbrella', 'Take sunglasses', 'Go out', 'End'];
  var n = names.map(function (t, i) { return h('div', { class: 'fc ' + ['oval', '', 'dia', '', '', '', 'oval'][i] }, t); });
  var chart = h('div', { class: 'chart' }, n[0], n[1], n[2], h('div', { class: 'branch' }, h('div', {}, h('small', {}, 'YES'), n[3]), h('div', {}, h('small', {}, 'NO'), n[4])), n[5], n[6]);
  var sel = h('select', { onchange: function () { rain = sel.value; st.stop(); st.go(0); } }, h('option', { value: 'yes' }, 'it rains'), h('option', { value: 'no' }, 'it is sunny'));
  function path() { return [0, 1, 2, rain === 'yes' ? 3 : 4, 5, 6]; }
  var st = stepper(function () { return 6; }, function (i) { n.forEach(function (x, k) { x.classList.toggle('on', k === path()[i]); }); msg.textContent = i === 2 ? 'A question has two exits. Today ' + (rain === 'yes' ? 'it rains, so we follow YES.' : 'it is sunny, so we follow NO.') : 'We are at: ' + names[path()[i]] + '.'; });
  add(box, h('div', { class: 'split' }, chart, h('div', {}, h('label', { class: 'field' }, 'The weather today:', sel), msg, st.bar))); st.go(0); return st.stop;
};
})();
