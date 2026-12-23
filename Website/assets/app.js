/* Presentation engine: home page and block pages. Works offline, no installation. */
(function () {
'use strict';
var h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, KEY = 'course-progress';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* private mode: progress is not kept */ } }
var prog = load(); prog.done = prog.done || {};
var root = document.getElementById('app'), X = LANG.index;
/* Texts written in three languages choose their own; the others are translated by lang.js */
function my(v) { return Array.isArray(v) ? v[X] : v; }

function pdf(f) { return X ? f.replace('.pdf', '-' + LANG.now + '.pdf') : f; }

/* ---------- Home ---------- */
function home() {
  var C = window.COURSE, total = Object.keys(prog.done).length, last = prog.last;
  add(root, h('header', { class: 'hero' }, LANG.buttons(), h('div', {}, h('h1', {}, 'Programming, from zero'), h('p', {}, '11 blocks, 52 sessions of 2 hours. Every block has its own space with slides, real-life examples, a 3D model, live simulations and a PDF.'),
    h('div', { class: 'controls' }, h('a', { class: 'btn', href: last ? last.url : C[0].dir + '/index.html' }, last ? 'Continue: session ' + last.n : 'Start session 1'), window.CALENDAR ? h('a', { class: 'btn ghost', href: 'calendar.html' }, 'My calendar') : '', h('span', { class: 'stepnum' }, total + ' of 52 sessions done')))));
  add(root, h('main', { class: 'road' }, C.map(function (b, i) {
    var d = 0; for (var n = b.from; n <= b.to; n++) if (prog.done[n]) d++;
    var fill = h('span'); fill.style.width = d / (b.to - b.from + 1) * 100 + '%';
    var c = h('section', { class: 'stop', 'aria-label': b.name }, h('span', { class: 'emo', 'aria-hidden': 'true' }, b.icon), h('p', { class: 'meta' }, 'Block ' + (i + 1) + ', sessions ' + b.from + '–' + b.to + (b.extra ? ' (extra)' : '')), h('h2', {}, h('a', { href: b.dir + '/index.html' }, b.name)), h('p', {}, b.can), h('div', { class: 'meter', role: 'img', 'aria-label': d + ' sessions done' }, fill), h('div', { class: 'controls' }, h('a', { class: 'btn', href: b.dir + '/index.html' }, 'Open'), h('a', { class: 'btn ghost', href: b.dir + '/index.html#session-' + b.from + '-10' }, '3D model'), h('a', { class: 'btn ghost', href: b.dir + '/' + pdf(b.pdf) }, 'PDF')));
    c.style.setProperty('--c', b.color); return c;
  })));
  add(root, h('section', { class: 'help' }, h('h2', {}, 'In the classroom'), h('p', {}, 'Use the arrow keys to move. Press N for the teacher notes and F for full screen.'), btn('Reset progress on this computer', function () { if (confirm('Forget all progress on this computer?')) { save({}); location.reload(); } }, 'ghost')));
}

/* ---------- Block ---------- */
function block() {
  var B = window.BLOCK, SS = B.sessions, si = 0, pi = 0, shown = 0, clean = null, tick = null, notesOn = false;
  document.documentElement.style.setProperty('--c', B.color);
  /* The number of a page never changes, because the calendar remembers it. ORDER is the order on the screen. */
  var PAGES = ['Start', 'Words', 'Learn', 'Example', 'Live show', 'Quiz', 'Practise', 'Recap', 'Real life', '3D model'], END = 7, ORDER = [0, 1, 9, 2, 3, 8, 4, 5, 6, 7];
  var nav = h('nav', { class: 'side', 'aria-label': 'Sessions' }), stage = h('main', { class: 'stage', tabindex: '-1' }), tabs = h('div', { class: 'tabs' }), notes = h('aside', { class: 'notes', 'aria-label': 'Teacher notes' });
  var prev = btn('← Back', function () { move(-1); }, 'ghost'), next = btn('Next →', function () { move(1); });
  var bn = btn('Notes', toggleNotes, 'ghost'), bf = btn('Full screen', full, 'ghost');
  add(root, [h('header', { class: 'top' }, h('a', { href: '../../index.html' }, '← All blocks'), h('b', {}, B.icon + ' Block ' + B.number + ': ' + B.name), h('span', {}, LANG.buttons(), ' ', window.CALENDAR ? h('a', { href: '../../calendar.html' }, 'Calendar') : '', window.CALENDAR ? ' | ' : '', h('a', { href: B.pdf.replace('.pdf', '.pptx') }, 'PowerPoint'), ' | ', h('a', { href: pdf(B.pdf) }, 'PDF'))), h('div', { class: 'layout' }, nav, h('div', { class: 'main' }, tabs, stage, notes, h('footer', { class: 'bar' }, prev, next, h('span', { class: 'grow' }), bn, bf)))]);
  function toggleNotes() { notesOn = !notesOn; drawNotes(); }
  function full() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); }
  function go(s, p) {
    si = s; pi = p; shown = 0; var hash = '#session-' + SS[si].n + '-' + (pi + 1);
    history.replaceState(null, '', hash); document.title = SS[si].n + '. ' + SS[si].title + ' | ' + B.name;
    prog.last = { n: SS[si].n, url: 'blocks/' + B.folder + '/index.html' + hash }; if (pi === END) prog.done[SS[si].n] = 1; save(prog);
    draw(); stage.focus({ preventScroll: true }); stage.scrollTop = 0;
  }
  function move(d) {
    if (d > 0 && pi === 2 && shown < SS[si].teach.length - 1) { shown++; draw(); return; }
    var at = ORDER.indexOf(pi);
    if (d > 0) { if (pi !== END) go(si, ORDER[at + 1]); else if (si < SS.length - 1) go(si + 1, 0); }
    else if (at > 0) go(si, ORDER[at - 1]); else if (si > 0) go(si - 1, END);
  }
  function title(t) { return h('h1', { text: t }); }
  function ideas(s, all) { return h('ol', { class: 'ideas' }, s.teach.map(function (t, i) { var ok = all || i <= shown; return h('li', { class: ok ? '' : 'wait' }, ok ? t : '…'); })); }
  function card(cls, t, x) { return h('div', { class: 'lv ' + cls }, h('h2', {}, t), h('p', {}, x)); }
  function mmss(n) { return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  var draws = [
    function (s) {
      return [h('p', { class: 'meta' }, 'Session ' + s.n + (s.test ? ', test day' : '')), h('div', { class: 'opener' }, h('div', {}, h('h1', { class: 'huge', text: s.title }), h('p', { class: 'lead', text: s.picture })), h('span', { class: 'emo giant', 'aria-hidden': 'true' }, s.icon)),
        h('div', { class: 'hours', 'aria-label': 'Plan of the two hours' }, [[10, 'Review'], [25, 'Learn'], [20, 'Watch'], [10, 'Break'], [45, s.test ? 'Test' : 'Practise'], [10, 'Recap']].map(function (x) { var e = h('div', {}, h('b', {}, x[0] + ' min'), x[1]); e.style.flexGrow = x[0] + 6; return e; }))];
    },
    function (s) {
      var hid = false, figs = s.words.map(function (w) {
        var cap = h('figcaption', {}, h('b', {}, w.word), h('span', {}, w.means));
        return h('figure', { class: 'word' }, h('img', { src: '../../assets/words/' + w.img, alt: w.word + ': ' + w.means }), cap, w.credit ? h('a', { class: 'credit', href: w.source, target: '_blank', rel: 'noopener' }, w.credit) : null);
      }), grid = h('div', { class: 'words' }, figs);
      figs.forEach(function (f) { f.addEventListener('click', function (e) { if (e.target.tagName !== 'A') f.classList.add('seen'); }); });
      var b = btn('Memory game: hide the words', function () { hid = !hid; grid.classList.toggle('quizzing', hid); figs.forEach(function (f) { f.classList.remove('seen'); }); b.textContent = hid ? 'Show all the words' : 'Memory game: hide the words'; tip.textContent = hid ? 'Say the word, then click the picture to check.' : ''; }, 'ghost');
      var tip = h('span', { class: 'caption', 'aria-live': 'polite' });
      return [title('New words'), h('div', { class: 'controls' }, b, tip), grid];
    },
    function (s) { return [title('Three ideas'), h('p', { class: 'lead' }, h('span', { class: 'emo' }, s.icon), ' ' + s.picture), ideas(s)]; },
    function (s) {
      var pre = h('pre', { class: 'screen big', text: s.example }), o = h('div', { class: 'answer', hidden: true }, h('b', {}, 'Result'), h('pre', { class: 'screen' }, s.output || ''));
      var cp = btn('Copy', function () {
        function pick() { var r = document.createRange(), q = getSelection(); r.selectNodeContents(pre); q.removeAllRanges(); q.addRange(r); cp.textContent = document.execCommand('copy') ? 'Copied' : 'Selected: press Ctrl+C'; }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s.example).then(function () { cp.textContent = 'Copied'; }, pick); else pick();
      }, 'ghost');
      return [title('Example'), h('p', { class: 'meta', text: s.lang }), pre, h('div', { class: 'controls' }, s.output ? btn('What will happen? Show the result', function (e) { o.hidden = false; e.currentTarget.disabled = true; }) : null, cp), s.output ? o : null];
    },
    function (s) { var box = h('div', { class: 'sim' }); clean = SIMS[s.sim.type](box, s.sim) || null; return [title(s.sim.title || 'Live show'), box]; },
    function (s) {
      return [title('Quick quiz'), s.quiz.map(function (q, k) {
        var msg = h('p', { class: 'caption', 'aria-live': 'polite' }), opts = UI.shuffle(q[1].map(function (x, i) { return [x, i === 0]; }), s.n * 13 + k * 7 + 1);
        return h('div', { class: 'q' }, h('h2', { text: q[0] }), h('div', { class: 'opts' }, opts.map(function (o) { var b = btn(o[0], function () { b.classList.add(o[1] ? 'right' : 'wrong'); msg.textContent = o[1] ? 'Correct!' : 'Not this one. Try again.'; }, 'opt'); return b; })), msg);
      })];
    },
    function (s) {
      var left = 45 * 60, clock = h('span', { class: 'clock', role: 'timer' }, mmss(left));
      var sb = btn('Start the timer', function () { if (tick) { clearInterval(tick); tick = null; sb.textContent = 'Continue'; return; } sb.textContent = 'Pause'; tick = setInterval(function () { left--; clock.textContent = mmss(left); if (left <= 0) { clearInterval(tick); tick = null; sb.textContent = 'Time is up'; sb.disabled = true; } }, 1000); });
      return [title(s.test ? 'Test day' : 'Your turn'), h('div', { class: 'levels' }, card('everyone', 'Everyone', s.practise), card('more', 'Challenge', s.extra), card('care', 'Watch out', s.mistake)), h('div', { class: 'controls' }, clock, sb)];
    },
    function (s) {
      var nx = SS[si + 1] || B.next, label = nx ? 'Session ' + nx.n + ': ' + nx.title : 'Congratulations! The course is complete.';
      return [title('Say it back'), ideas(s, true), h('div', { class: 'levels' }, card('more', 'Homework', s.homework), card('everyone', 'Next', nx && nx.url ? h('a', { href: nx.url }, label) : label))];
    },
    function (s) {
      var L = (window.REAL || {})[s.n] || [], names = ['Simple', 'Every day', 'Real case'], box = h('div', { class: 'case' }), tabs3 = L.map(function (e, i) { return h('button', { type: 'button', onclick: function () { show(i); } }, h('span', { class: 'emo', 'aria-hidden': 'true' }, e.icon), h('small', {}, (i + 1) + '. ', h('span', {}, names[i])), h('b', { 'data-own': '' }, my(e.title))); });
      function show(i) {
        var e = L[i], words = Array.isArray(e.code), pre = h('pre', { class: 'screen' + (e.page ? '' : ' big') + (words ? ' words3' : ''), 'data-own': '', text: my(e.code) }), o = null, side = null; clear(box);
        tabs3.forEach(function (t, k) { t.classList.toggle('on', k === i); t.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
        if (e.page) { side = h('iframe', { class: 'preview', sandbox: 'allow-scripts allow-forms allow-modals', title: 'Your page' }); side.srcdoc = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font-family:Arial,sans-serif;padding:12px}</style></head><body>' + e.page + '</body></html>'; }
        if (e.out && !e.page) o = h('div', { class: 'answer', hidden: true }, h('b', {}, 'Result'), h('pre', { class: 'screen big' + (Array.isArray(e.out) ? ' words3' : ''), 'data-own': '' }, my(e.out)));
        add(box, [h('h2', { 'data-own': '' }, my(e.title)), h('p', { class: 'lead', 'data-own': '' }, my(e.story)), h('p', { class: 'meta', 'data-own': '' }, my(e.lang)), side ? h('div', { class: 'split' }, pre, h('div', {}, side, e.out ? h('p', { class: 'caption', 'data-own': '' }, '👉 ' + my(e.out)) : null)) : pre,
          o ? h('div', { class: 'controls' }, btn('What will happen? Show the result', function (v) { o.hidden = false; v.currentTarget.disabled = true; })) : null, o,
          h('div', { class: 'see' }, h('b', {}, 'Look at this'), h('span', { 'data-own': '' }, my(e.see)))]);
      }
      if (L.length) show(0); return [title('Real life: from simple to real'), h('div', { class: 'climb' }, tabs3), box];
    },
    function (s) { var box = h('div'); if (window.SCENE3D) { SCENE3D.session = s.n; clean = scene3d(box, SCENE3D); } return box; }
  ];
  function drawNotes() {
    var s = SS[si]; notes.hidden = !notesOn; bn.setAttribute('aria-pressed', notesOn ? 'true' : 'false'); clear(notes);
    add(notes, [h('b', {}, 'Teacher notes, session ' + s.n), h('p', {}, 'Ask first: ' + s.ask), h('p', {}, 'Learn (25 min): start with the image, then show one idea at a time. Watch (20 min): example and live show. Before each step, ask “what will happen?”'), h('p', {}, 'Real life: before you show our examples, ask the students for one example from their own day.'), h('p', {}, 'Typical mistake: ' + s.mistake), h('p', {}, 'Fast students: ' + s.extra), s.note ? h('p', {}, s.note) : null]);
  }
  function draw() {
    if (clean) { clean(); clean = null; } clearInterval(tick); tick = null;
    clear(nav); SS.forEach(function (x, i) { add(nav, h('button', { type: 'button', class: i === si ? 'on' : '', 'aria-current': i === si ? 'true' : null, onclick: function () { go(i, 0); } }, h('b', {}, x.n), h('span', {}, x.title), prog.done[x.n] ? h('i', { title: 'Done' }, '✓') : null)); });
    clear(tabs); ORDER.forEach(function (i) { add(tabs, h('button', { type: 'button', class: i === pi ? 'on' : '', 'aria-current': i === pi ? 'step' : null, onclick: function () { go(si, i); } }, PAGES[i])); });
    clear(stage); stage.className = 'stage p' + pi; add(stage, draws[pi](SS[si]));
    prev.disabled = si === 0 && pi === 0; next.disabled = si === SS.length - 1 && pi === END; drawNotes();
  }
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var fwd = LANG.rtl ? 'ArrowLeft' : 'ArrowRight', bwd = LANG.rtl ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === fwd || e.key === 'PageDown') { move(1); e.preventDefault(); } else if (e.key === bwd || e.key === 'PageUp') { move(-1); e.preventDefault(); } else if (e.key === 'n' || e.key === 'N') toggleNotes(); else if (e.key === 'f' || e.key === 'F') full();
  });
  function fromHash() { var m = /^#session-(\d+)-(\d+)$/.exec(location.hash), a = 0, b = 0; if (m) SS.forEach(function (x, i) { if (x.n === +m[1]) { a = i; b = PAGES[m[2] - 1] ? m[2] - 1 : 0; } }); go(a, b); }
  window.addEventListener('hashchange', fromHash); fromHash();
}
if (window.BLOCK) block(); else home();
})();
