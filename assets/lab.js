/* Code lab: write and run Python or JavaScript inside the page, without internet.
   Python runs with Skulpt (assets/skulpt). It covers the lessons, not all of Python: no Flask, no SQLite. */
(function () {
'use strict';
var h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, T = LANG.pick, KEY = 'course-lab', LIMIT = 5000;
var here = document.currentScript.src.replace(/lab\.js.*$/, ''), loading = null;
function saved() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function keep(k, v) { var a = saved(); if (v === null) delete a[k]; else a[k] = v; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* private mode */ } }

/* What an error means, in simple words */
var HELP = [
  [/IndentationError|unindent|indent/i, T('Look at the spaces at the start of the lines. Lines of the same group start at the same place.', 'Regarde les espaces au début des lignes. Les lignes d\'un même groupe commencent au même endroit.', 'انظر إلى المسافات في بداية الأسطر. أسطر المجموعة الواحدة تبدأ من المكان نفسه.')],
  [/SyntaxError|bad input|bad token|EOF in|Unexpected|missing \)|Invalid or/i, T('The computer cannot read this line. Check the quotes, the brackets and the colon, here and on the line before.', 'L\'ordinateur n\'arrive pas à lire cette ligne. Vérifie les guillemets, les parenthèses et les deux-points, ici et à la ligne d\'avant.', 'لا يستطيع الحاسوب قراءة هذا السطر. تحقق من علامات الاقتباس والأقواس والنقطتين، هنا وفي السطر السابق.')],
  [/NameError|ReferenceError/, T('The computer does not know this name. Is it spelled the same everywhere? Was it created before this line?', 'L\'ordinateur ne connaît pas ce nom. Est-il écrit partout de la même façon ? Est-il créé avant cette ligne ?', 'لا يعرف الحاسوب هذا الاسم. هل كُتب بالطريقة نفسها في كل مكان؟ وهل أُنشئ قبل هذا السطر؟')],
  [/ZeroDivisionError/, T('You cannot divide by zero. Which variable is 0?', 'On ne peut pas diviser par zéro. Quelle variable vaut 0 ?', 'لا يمكن القسمة على صفر. أي متغير قيمته 0؟')],
  [/ValueError/, T('The type is right but the value is not. For example, int("abc") is not a number.', 'Le type est bon, mais pas la valeur. Par exemple, int("abc") n\'est pas un nombre.', 'النوع صحيح لكن القيمة غير مناسبة. مثلا int("abc") ليس عددا.')],
  [/TypeError/, T('Two things of different types do not work together. Is one a text and the other a number? Try int( ) or str( ).', 'Deux choses de types différents ne vont pas ensemble. L\'une est un texte et l\'autre un nombre ? Essaie int( ) ou str( ).', 'شيئان من نوعين مختلفين لا يعملان معا. هل أحدهما نص والآخر عدد؟ جرّب int( ) أو str( ).')],
  [/IndexError/, T('This position is not in the list. Remember: the first position is 0.', 'Cette position n\'existe pas dans la liste. Souviens-toi : la première position est 0.', 'هذا الموضع غير موجود في القائمة. تذكر: الموضع الأول هو 0.')],
  [/KeyError/, T('This key is not in the dictionary. Check its spelling.', 'Cette clé n\'est pas dans le dictionnaire. Vérifie son orthographe.', 'هذا المفتاح غير موجود في القاموس. تحقق من كتابته.')],
  [/FileNotFoundError|IOError/, T('This file does not exist yet. Write it first with "w" or "a".', 'Ce fichier n\'existe pas encore. Écris-le d\'abord avec "w" ou "a".', 'هذا الملف غير موجود بعد. اكتبه أولا باستعمال "w" أو "a".')],
  [/ImportError|ModuleNotFoundError|not yet implemented/, T('This module does not work in the page. Use VS Code for this program.', 'Ce module ne marche pas dans la page. Utilise VS Code pour ce programme.', 'هذه الوحدة لا تعمل داخل الصفحة. استعمل VS Code لهذا البرنامج.')],
  [/TimeLimit/, T('The program does not stop: this is an endless loop. What must change to end it?', 'Le programme ne s\'arrête pas : c\'est une boucle infinie. Qu\'est-ce qui doit changer pour la finir ?', 'البرنامج لا يتوقف: هذه حلقة لا نهائية. ما الذي يجب أن يتغير لتنتهي؟')]
];

/* Files for Python: they live in the page, and are forgotten when it closes */
var FILES = [
  'class _File:',
  '    def __init__(self, name, mode):',
  '        self.name, self.mode, self.closed, self.at = name, mode, False, 0',
  '        if "r" in mode and name not in _disk:',
  '            raise IOError("No such file: " + name)',
  '        if "w" in mode or name not in _disk:',
  '            _disk[name] = ""',
  '    def write(self, text):',
  '        if "r" in self.mode:',
  '            raise IOError("not writable")',
  '        _disk[self.name] += text',
  '        return len(text)',
  '    def read(self):',
  '        text = _disk[self.name][self.at:]',
  '        self.at = len(_disk[self.name])',
  '        return text',
  '    def readline(self):',
  '        text = _disk[self.name][self.at:]',
  '        end = text.find("\\n")',
  '        line = text if end < 0 else text[:end + 1]',
  '        self.at += len(line)',
  '        return line',
  '    def readlines(self):',
  '        lines = []',
  '        line = self.readline()',
  '        while line:',
  '            lines.append(line)',
  '            line = self.readline()',
  '        return lines',
  '    def __iter__(self):',
  '        return iter(self.readlines())',
  '    def __enter__(self):',
  '        return self',
  '    def __exit__(self, a, b, c):',
  '        self.closed = True',
  '    def close(self):',
  '        self.closed = True',
  '_disk = {}',
  'def open(name, mode="r", encoding=None):',
  '    return _File(name, mode)'
].join('\n');

function script(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
function python() {
  if (!loading) loading = script(here + 'skulpt/skulpt.min.js').then(function () { return script(here + 'skulpt/skulpt-stdlib.js'); }).then(function () {
    setup(function () {}, null);
    return Sk.misceval.asyncToPromise(function () { return Sk.importMainWithBody('files', false, FILES, true); }).then(function (m) { Sk.builtins.open = m.$d.open; });
  });
  return loading;
}
function setup(out, input) {
  Sk.configure({ output: out, read: function (x) { if (!Sk.builtinFiles || !Sk.builtinFiles.files[x]) throw 'File not found: ' + x; return Sk.builtinFiles.files[x]; }, __future__: Sk.python3, execLimit: LIMIT, yieldLimit: 100, inputfun: input || function () { return ''; }, inputfunTakesPrompt: true });
}

/* Can this code run in the page? */
function kind(lang, code) {
  if (typeof code !== 'string') return null;
  if (lang === 'Python') return /flask|sqlite3|@app|\bdb\.|^\s*\$ /m.test(code) ? null : 'py';
  if (lang === 'JavaScript') return /document|window|localStorage|alert|prompt|fetch/.test(code) ? null : 'js';
  return null;
}

/* Forget the saved code whose name starts like this */
function forget(start) { Object.keys(saved()).forEach(function (k) { if (k.indexOf(start) === 0) keep(k, null); }); }
/* An error in simple words: { line, text } */
function explain(msg) {
  var m = /on line (\d+)/.exec(msg), k = HELP.filter(function (x) { return x[0].test(msg); })[0];
  return { line: m && m[1], text: k ? k[1] : T('Read the message, then look at the line it names.', 'Lis le message, puis regarde la ligne indiquée.', 'اقرأ الرسالة ثم انظر إلى السطر المذكور.') };
}
/* Run Python without showing it, and type these answers. Gives { out: printed text, asked: number of questions, err: message or null } */
function test(code, answers) {
  var out = '', asked = 0;
  return python().then(function () {
    setup(function (t) { out += t; }, function () { return answers[asked++] || ''; }); Sk.execStart = Date.now();
    return Sk.misceval.asyncToPromise(function () { return Sk.importMainWithBody('<stdin>', false, code, true); }).then(function () { return null; }, function (e) { return e && e.toString ? e.toString() : String(e); });
  }).then(function (err) { return { out: out, asked: asked, given: answers, err: err }; });
}

/* o: { kind: 'py' or 'js', code: the first text, key: name for saving, rows } */
function lab(box, o) {
  var run = 0, worker = null, guard = null, waiting = null, was = saved()[o.key];
  var area = h('textarea', { class: 'code labcode', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', dir: 'ltr', rows: o.rows || Math.min(16, Math.max(5, o.code.split('\n').length + 1)), 'aria-label': T('Your code', 'Ton code', 'شفرتك') });
  var out = h('div', { class: 'screen labout', dir: 'ltr', role: 'log', 'aria-live': 'polite', 'data-own': '' }), tip = h('p', { class: 'labtip', hidden: true, 'data-own': '', role: 'status' });
  var go = btn(T('▶ Run', '▶ Lancer', '▶ شغّل'), start), halt = btn(T('Stop', 'Arrêter', 'أوقف'), function () { stop(); print('\n■'); }, 'ghost');
  var again = btn(T('Back to the first code', 'Revenir au code de départ', 'العودة إلى الشفرة الأولى'), function () { stop(); area.value = o.code; keep(o.key, null); clear(out); tip.hidden = true; }, 'ghost');
  area.value = typeof was === 'string' ? was : o.code; halt.disabled = true;
  area.addEventListener('input', function () { keep(o.key, area.value === o.code ? null : area.value); });
  area.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); start(); return; }
    if (e.key === 'Escape') { go.focus(); e.stopPropagation(); return; }
    var a = area.selectionStart, line = area.value.slice(0, a).split('\n').pop(), text = null;
    if (e.key === 'Tab' && !e.shiftKey) text = o.kind === 'py' ? '    ' : '  ';
    else if (e.key === 'Enter') text = '\n' + /^\s*/.exec(line)[0] + (o.kind === 'py' ? (/:\s*$/.test(line) ? '    ' : '') : (/\{\s*$/.test(line) ? '  ' : ''));
    if (text !== null) { e.preventDefault(); area.setRangeText(text, a, area.selectionEnd, 'end'); area.dispatchEvent(new Event('input')); }
  });
  function print(t) { out.appendChild(document.createTextNode(t)); out.scrollTop = out.scrollHeight; }
  function busy(b) { go.disabled = b; halt.disabled = !b; }
  function stop() { run++; clearTimeout(guard); if (worker) { worker.terminate(); worker = null; } if (waiting) { waiting.remove(); waiting = null; } busy(false); }
  function fail(msg) {
    var t = msg.replace(/^ExternalError: /, '').replace("cannot concatenate 'str' and 'int' objects", 'can only concatenate str (not "int") to str'), x = explain(msg);
    add(out, h('span', { class: 'laberr' }, (out.textContent && !/\n$/.test(out.textContent) ? '\n' : '') + t)); out.scrollTop = out.scrollHeight;
    tip.hidden = false; clear(tip); add(tip, [x.line ? h('b', {}, T('Line ', 'Ligne ', 'السطر ') + x.line + '. ') : '', x.text]);
  }
  function end() { if (!out.textContent) print(T('(The program ended and showed nothing. Did you forget to print?)', '(Le programme est fini et n\'a rien affiché. As-tu oublié print ?)', '(انتهى البرنامج ولم يعرض شيئا. هل نسيت print؟)')); busy(false); }
  function question(p, mine) {
    print(p || '');
    return new Promise(function (ok) {
      var f = h('input', { class: 'labin', type: 'text', autocomplete: 'off', 'aria-label': p || T('Your answer', 'Ta réponse', 'إجابتك') }); waiting = f; add(out, f); f.focus({ preventScroll: true }); out.scrollTop = out.scrollHeight;
      f.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); var v = f.value; f.remove(); waiting = null; if (mine !== run) return; print(v + '\n'); Sk.execStart = Date.now(); ok(v); });
    });
  }
  function start() {
    stop(); clear(out); tip.hidden = true; busy(true); var mine = run, code = area.value;
    if (o.kind === 'js') {
      var pre = 'function f(v){return typeof v==="string"?v:v instanceof Error?String(v):typeof v==="object"&&v?JSON.stringify(v):String(v)}["log","info","warn","error"].forEach(function(k){console[k]=function(){postMessage({o:[].map.call(arguments,f).join(" ")+"\\n"})}});onmessage=function(m){try{(0,eval)(m.data)}catch(e){postMessage({e:String(e)})}postMessage({z:1})};onerror=function(m){postMessage({e:String(m)});return true}';
      var link = URL.createObjectURL(new Blob([pre], { type: 'text/javascript' }));
      worker = new Worker(link); URL.revokeObjectURL(link);
      guard = setTimeout(function () { if (mine !== run) return; stop(); fail('TimeLimitError'); }, LIMIT);
      worker.onmessage = function (m) { if (mine !== run) return; var d = m.data; if (d.o) print(d.o); else if (d.e) { fail(d.e); } else { clearTimeout(guard); if (tip.hidden) end(); else busy(false); } };
      worker.postMessage(code); return;
    }
    python().then(function () {
      if (mine !== run) return;
      setup(function (t) { if (mine === run) print(t); }, function (p) { return question(p, mine); }); Sk.execStart = Date.now();
      return Sk.misceval.asyncToPromise(function () { return Sk.importMainWithBody('<stdin>', false, code, true); }, { '*': function () { if (mine !== run) throw new Error('stopped'); } });
    }).then(function () { if (mine === run) end(); }, function (e) { if (mine !== run) return; busy(false); fail(e && e.toString ? e.toString() : String(e)); });
  }
  add(box, h('div', { class: 'lab' }, h('div', { class: 'labgrid' }, area, out), tip, h('div', { class: 'controls' }, go, halt, again, h('span', { class: 'stepnum' }, 'Ctrl + Enter'))));
  return stop;
}
window.LAB = { open: lab, kind: kind, test: test, explain: explain, forget: forget };
})();
