/* Simulations about objects, memory, Git, Flask, AI agents and projects */
(function () {
'use strict';
var S = window.SIMS, h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, say = UI.say;

/* Class = plan, object = house */
S.objects = function (box) {
  var list = [], msg = say('Fill in the form, then build an object from the plan.'), P = h('div', { class: 'vars' }), nm = h('input', { value: 'Sara', maxlength: 14 }), mk = h('input', { type: 'number', value: 14, min: 0, max: 20 });
  function draw() {
    clear(P); if (!list.length) add(P, h('em', {}, 'No object yet. A plan alone is not a house.'));
    list.forEach(function (s) { add(P, h('div', { class: 'obj' }, h('b', {}, '🏠 Student'), h('code', {}, 'name = "' + s[0] + '"'), h('code', {}, 'mark = ' + s[1]), btn('passed()', function () { msg.textContent = s[0] + ' looks at the mark in this object, ' + s[1] + ', and returns ' + (s[1] >= 10) + '.'; }, 'small'))); });
  }
  add(box, [h('div', { class: 'split' }, h('div', {}, h('b', {}, '📐 The class: one plan'), h('pre', { class: 'screen' }, 'class Student {\n  String name;\n  int mark;\n  boolean passed() {\n    return mark >= 10;\n  }\n}')), h('div', {}, h('b', {}, 'The objects: many houses'), P)), h('div', { class: 'controls' }, h('label', { class: 'field' }, 'name', nm), h('label', { class: 'field' }, 'mark', mk), btn('new Student(…)', function () { if (list.length > 5) { msg.textContent = 'Six students are enough here.'; return; } list.push([nm.value || 'Nobody', parseInt(mk.value, 10) || 0]); msg.textContent = 'new built an object. The plan did not change.'; draw(); })), msg]); draw();
};
S.bank = function (box) {
  var b = 100, msg = say('The money box is private. Try each button.'), B = h('p', { class: 'result' }), f = h('input', { type: 'number', value: 50 });
  function a() { return Math.floor(Number(f.value)) || 0; } function draw() { B.textContent = '🔒 private int balance = ' + b; }
  add(box, [B, h('div', { class: 'controls' }, h('label', { class: 'field' }, 'Amount', f), btn('deposit(amount)', function () { if (a() <= 0) msg.textContent = 'Refused: the method checks that the amount is positive.'; else { b += a(); msg.textContent = 'The method checked the amount, then changed the balance.'; } draw(); }), btn('withdraw(amount)', function () { if (a() <= 0 || a() > b) msg.textContent = 'Refused: not a correct amount, or not enough money.'; else { b -= a(); msg.textContent = 'Accepted. The method took the money.'; } draw(); }), btn('account.balance = 1000000', function () { msg.textContent = 'Java refuses: balance has private access in Account.'; }, 'danger')), msg, h('p', { class: 'caption' }, 'Inheritance: SavingsAccount extends Account. It receives deposit and withdraw, and adds its own addInterest().')]); draw();
};

/* Memory and pointers */
S.memory = function (box) {
  var x = 5, y = 7, p = null, M = h('div', { class: 'cells' }), msg = say('Each box of RAM has a value inside and an address on the door.');
  function draw() { clear(M); [['x', x, '0x1000'], ['y', y, '0x1004'], ['p', p || '?', '0x1008']].forEach(function (c) { add(M, h('div', { class: 'mem' + (p === c[2] ? ' on' : '') }, h('small', { text: c[2] }), h('b', { text: c[1] }), h('span', { text: c[0] }))); }); }
  add(box, [M, h('div', { class: 'controls' }, btn('p = &x;', function () { p = '0x1000'; msg.textContent = 'p now holds the address of x. It points at the box x.'; draw(); }), btn('p = &y;', function () { p = '0x1004'; msg.textContent = 'p now points at the box y.'; draw(); }), btn('*p = 9;', function () { if (!p) { msg.textContent = 'Danger! p points nowhere. A real program could crash here.'; return; } if (p === '0x1000') x = 9; else y = 9; msg.textContent = 'Go to the address in p and put 9 there. We changed ' + (p === '0x1000' ? 'x' : 'y') + ' without saying its name!'; draw(); }), btn('Restart', function () { x = 5; y = 7; p = null; msg.textContent = 'Start again.'; draw(); }, 'ghost')), msg, h('p', { class: 'caption' }, 'These addresses are simple examples. Real ones are longer and change each time.')]); draw();
};

/* Git */
S.git = function (box) {
  var v = 1, dirty = true, staged = false, log = [], msg = say('You wrote version 1 of index.html. Save a photo of it.'), G = h('div', { class: 'flow' }), H = h('div', { class: 'timeline' });
  function draw() {
    clear(G); [['📝', 'Your folder', 'version ' + v + (dirty ? ' (no photo yet)' : ' (photo taken)')], ['📥', 'Ready box', staged ? 'version ' + v : 'empty'], ['📸', 'Commits', log.length + ' photo(s)']].forEach(function (n, i) { if (i) add(G, h('span', { class: 'arr' }, '→')); add(G, h('div', { class: 'node wide' }, h('span', { class: 'emo' }, n[0]), h('b', { text: n[1] }), h('small', { text: n[2] }))); });
    clear(H); log.forEach(function (c) { add(H, h('div', { class: 'chip on' }, '📸 version ' + c)); });
  }
  add(box, [G, H, h('div', { class: 'controls' },
    btn('Edit the file', function () { if (staged) { msg.textContent = 'Commit first: one small step at a time.'; return; } v++; dirty = true; msg.textContent = 'You changed the file: version ' + v + '. Git sees a change.'; draw(); }),
    btn('git add .', function () { if (!dirty) msg.textContent = 'Nothing to add.'; else { staged = true; msg.textContent = 'The change waits in the ready box.'; } draw(); }),
    btn('git commit', function () { if (!staged) { msg.textContent = dirty ? 'Nothing is ready. You forgot git add!' : 'Nothing new to save.'; return; } log.push(v); staged = dirty = false; msg.textContent = 'Photo taken. You can come back to version ' + v + '.'; draw(); }),
    btn('git restore', function () { if (!log.length) { msg.textContent = 'No photo yet, so there is nothing to go back to.'; return; } if (staged) { msg.textContent = 'This change is already in the ready box, so git restore changes nothing here.'; return; } v = log[log.length - 1]; dirty = false; msg.textContent = 'Back to the last photo: version ' + v + '.'; draw(); }, 'danger')), msg]); draw();
};

/* Flask routes */
S.router = function (box) {
  var R = { '/': ['home()', 'Welcome'], '/about': ['about()', 'About us'] }, msg = say(), pg = h('div', { class: 'page' }), f = h('input', { value: '/', onkeydown: function (e) { if (e.key === 'Enter') go(); } });
  function go() { var a = f.value.trim() || '/', m = /^\/hello\/([^\/]+)$/.exec(a), r = m ? ['hello(name="' + m[1] + '")', 'Hello, ' + m[1] + '!'] : R.hasOwnProperty(a) ? R[a] : null; if (r) { msg.textContent = 'Flask finds the route and calls ' + r[0] + '.'; pg.textContent = r[1]; } else { msg.textContent = 'No route matches ' + a + '. The waiter does not know this table.'; pg.textContent = '404 Not Found'; } }
  add(box, [h('div', { class: 'controls' }, h('label', { class: 'field' }, 'http://127.0.0.1:5000', f), btn('Go', go), ['/', '/about', '/hello/Sara', '/pizza'].map(function (a) { return btn(a, function () { f.value = a; go(); }, 'ghost'); })), h('div', { class: 'split' }, h('pre', { class: 'screen' }, '@app.route("/")\ndef home(): ...\n\n@app.route("/about")\ndef about(): ...\n\n@app.route("/hello/<name>")\ndef hello(name): ...'), pg), msg]); go();
};
S.guestbook = function (box) {
  var mem = [], disk = ['Nice hotel!'], msg = say('Write a message with and without commit(), then restart the server.'), f = h('input', { value: 'Hello from Sara', maxlength: 60 }), A = h('ul'), D = h('ul');
  function fill(e, l, none) { clear(e); l.forEach(function (x) { add(e, h('li', { text: x })); }); if (!l.length) add(e, h('li', {}, none)); }
  function draw() { fill(A, mem, 'nothing waiting'); fill(D, disk, 'empty'); }
  add(box, [h('div', { class: 'controls' }, h('label', { class: 'field' }, 'Message', f), btn('INSERT', function () { if (!f.value.trim()) { msg.textContent = 'An empty message? Check the input before you save it.'; return; } mem.push(f.value); msg.textContent = 'The message waits. It is not saved for good yet.'; draw(); }), btn('db.commit()', function () { msg.textContent = mem.length ? 'Saved in guests.db.' : 'Nothing to save.'; disk = disk.concat(mem); mem = []; draw(); }), btn('Restart the server', function () { msg.textContent = mem.length ? 'Lost ' + mem.length + ' message(s): commit() was forgotten.' : 'Everything is still here, because it was committed.'; mem = []; draw(); }, 'danger')), h('div', { class: 'split' }, h('div', { class: 'panel' }, h('b', {}, 'Waiting, before commit'), A), h('div', { class: 'panel' }, h('b', {}, '🗄️ guests.db'), D)), msg]); draw();
};

/* AI agent: a scripted simulation */
S.agent = function (box) {
  var i = 0, log = h('div', { class: 'screen term', 'aria-live': 'polite' }), bar = h('div', { class: 'controls' });
  var steps = [['you', '> guess.py never says "You win!". Find out why.'], ['ai', 'I will read the file first.'], ['tool', 'read guess.py'], ['ai', 'Plan: guess is text and secret is a number, so they are never equal. I will add int().'], ['ask', 'May I edit guess.py?  guess = input(...)  becomes  guess = int(input(...))'], ['ask', 'May I run: python guess.py'], ['ai', 'It works now. I tested one normal game.'], ['end', 'Your job: read the change, then test with a word in place of a number. What happens?']], icon = { you: '', ai: '🤖 ', tool: '🔧 ', ask: '✋ ', end: '🧠 ' };
  function line(k, x) { add(log, h('div', { class: 't-' + k }, icon[k] + x)); log.scrollTop = log.scrollHeight; }
  function next() {
    clear(bar); var s = steps[i++]; line(s[0], s[1]);
    if (i >= steps.length) add(bar, btn('Play again', function () { i = 0; clear(log); next(); }, 'ghost'));
    else if (s[0] === 'ask') add(bar, [btn('Allow', function () { line('tool', 'allowed'); next(); }), btn('Refuse', function () { line('tool', 'refused. The agent stops: you are the boss.'); clear(bar); add(bar, btn('Play again', function () { i = 0; clear(log); next(); }, 'ghost')); }, 'danger')]);
    else add(bar, btn('Continue', next));
  }
  add(box, [log, bar, h('p', { class: 'caption' }, 'This is a scripted simulation, not a real AI. It shows how an agent works.')]); next();
};
S.request = function (box) {
  var parts = [['Goal', 'Add a "clear all" button to my to-do list.', 'it guesses what you want and changes many things.'], ['Context', 'The file is todo.html, in plain JavaScript.', 'it may create new files, or use another language.'], ['Limits', 'No library. Change only this file.', 'it may add a big library that you do not understand.'], ['Plan first', 'Show me the plan and wait for my yes.', 'it starts at once, and you see the surprise at the end.']], on = [false, false, false, false], R = h('pre', { class: 'screen wrap' }), L = h('ul', { class: 'ticks' }), m = h('p', { class: 'result' });
  function draw() {
    var n = on.filter(Boolean).length;
    R.textContent = '> ' + (n ? parts.filter(function (_, i) { return on[i]; }).map(function (p) { return p[0] + ': ' + p[1]; }).join('\n  ') : 'make my site better');
    clear(L); parts.forEach(function (p, i) { add(L, h('li', { text: on[i] ? '✅ ' + p[0] + ': clear.' : '⚠️ No ' + p[0].toLowerCase() + ': ' + p[2] })); });
    m.textContent = ['A taxi without an address', 'A start', 'Better', 'Good', 'Excellent request!'][n] + ' (' + n + ' of 4)';
  }
  add(box, [h('div', { class: 'controls' }, parts.map(function (p, i) { var c = h('input', { type: 'checkbox', onchange: function () { on[i] = c.checked; draw(); } }); return h('label', { class: 'check' }, c, p[0]); })), m, h('div', { class: 'split' }, R, h('div', { class: 'panel' }, h('b', {}, 'What may happen'), L))]); draw();
};
S.review = function (box) {
  var ls = [['  def average(marks):', 0], ['-     return sum(marks) / 3', 0], ['+     total = 0', 0], ['+     for m in marks:', 0], ['+         total = total + m', 0], ['+     return total / len(marks)', 1], ['  ', 0], ['  print(average([12, 15, 9]))', 0]], msg = say('The agent changed this code. Lines with + are new, lines with - are gone. One new line can still crash. Click it.');
  add(box, [h('div', { class: 'tracecode' }, ls.map(function (l) { var e = h('button', { type: 'button', class: 'ln diff ' + (l[0][0] === '+' ? 'plus' : l[0][0] === '-' ? 'minus' : ''), onclick: function () { if (l[1]) { e.classList.add('found'); msg.textContent = 'Correct! With an empty list, len(marks) is 0, and dividing by zero crashes. The agent tested only the normal case.'; } else msg.textContent = 'This line is fine. Think of strange input: what if there are no marks?'; } }, h('code', { text: l[0] })); return e; })), msg]);
};

/* Project board, comparison of languages, talk timer */
S.board = function (box, c) {
  var cols = ['To do', 'Doing', 'Test', 'Done'], cards = c.cards.map(function (x) { return [x, 0]; }), msg = say('Move the cards. A good builder has only one card in “Doing”.'), B = h('div', { class: 'board' });
  function move(x, d) {
    if (d > 0 && x[1] === 0 && cards.some(function (y) { return y[1] === 1; })) { msg.textContent = 'Finish the card in “Doing” first. Small steps!'; return; }
    x[1] += d; msg.textContent = ['Back to the start.', 'Build it now.', 'Test it: normal, empty and strange input.', '“' + x[0] + '” is done. Save your work with a commit.'][x[1]];
    if (cards.every(function (y) { return y[1] === 3; })) msg.textContent = 'Everything is done. Now explain it to a friend.'; draw();
  }
  function draw() { clear(B); cols.forEach(function (n, k) { add(B, h('div', { class: 'bin' }, h('b', { text: n }), cards.filter(function (x) { return x[1] === k; }).map(function (x) { return h('div', { class: 'task' }, x[0], h('span', {}, k ? h('button', { type: 'button', class: 'btn small ghost', 'aria-label': 'Move back: ' + x[0], onclick: function () { move(x, -1); } }, '←') : null, k < 3 ? h('button', { type: 'button', class: 'btn small', 'aria-label': 'Move on: ' + x[0], onclick: function () { move(x, 1); } }, '→') : null)); }))); }); }
  add(box, [B, msg]); draw();
};
S.compare = function (box) {
  function c(type, print) { return [['for (', -1], [type + ' i = 0', 0], ['; ', -1], ['i < 3', 1], ['; ', -1], ['i++', 2], [') {\n  ', -1], [print, 3], ['\n}', -1]]; }
  var P = [['Start', 'The counter begins at 0. In Python, range does this by itself, so nothing is written.'], ['Condition', 'Repeat while the counter is smaller than 3.'], ['Next', 'Add one after each turn. In Python, range does this by itself too.'], ['Print', 'Show the number.']], L = { Python: [['for i in range(', -1], ['3', 1], ['):\n    ', -1], ['print(i)', 3]], JavaScript: c('let', 'console.log(i);'), Java: c('int', 'System.out.println(i);'), 'C++': c('int', 'cout << i << endl;') }, all = [], msg = say('Choose a part of the loop and find it in the four languages.');
  var g = h('div', { class: 'grid2' }, Object.keys(L).map(function (k) { return h('div', {}, h('b', { text: k }), h('pre', { class: 'screen' }, L[k].map(function (x) { var s = h('span', { text: x[0] }); all.push([s, x[1]]); return s; }))); }));
  add(box, [h('div', { class: 'controls' }, P.map(function (p, i) { return btn(p[0], function () { all.forEach(function (a) { a[0].classList.toggle('hl', a[1] === i); }); msg.textContent = p[1]; }); })), msg, g]);
};
S.talk = function (box) {
  var P = [[60, 'The problem, and who it is for'], [120, 'Live demonstration'], [60, 'One piece of code, explained'], [60, 'What was hard, what is next']], left = 300, t = null, clock = h('p', { class: 'clock', role: 'timer' }), rows = P.map(function (p) { return h('div', { class: 'chip' }, p[0] / 60 + ' min: ' + p[1]); });
  var go = btn('Start', function () { if (t) { stop(); return; } if (left <= 0) left = 300; go.textContent = 'Pause'; t = setInterval(function () { left--; draw(); if (left <= 0) stop(); }, 1000); });
  function stop() { clearInterval(t); t = null; go.textContent = 'Start'; }
  function draw() { clock.textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2); var d = 300 - left, s = 0; rows.forEach(function (r, i) { r.classList.toggle('on', d >= s && d < s + P[i][0]); s += P[i][0]; }); }
  add(box, [clock, h('div', { class: 'queue' }, rows), h('div', { class: 'controls' }, go, btn('Next student', function () { stop(); left = 300; draw(); }, 'ghost'))]); draw(); return stop;
};
})();
