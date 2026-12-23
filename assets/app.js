/* Presentation engine: home page and block pages. Works offline, no installation. */
(function () {
'use strict';
var h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, KEY = 'course-progress';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* private mode: progress is not kept */ } }
var prog = load(); prog.done = prog.done || {}; prog.miss = prog.miss || {}; prog.feel = prog.feel || {};
var root = document.getElementById('app'), X = LANG.index;
/* Texts written in three languages choose their own; the others are translated by lang.js */
function my(v) { return Array.isArray(v) ? LANG.iso(v[X]) : v; }

var T = LANG.pick, BANK = window.BANK || {}, WEB = /^http/.test(location.protocol);
/* What the teacher does on each page (the numbers are the page numbers) */
var TIPS = [
  T('Welcome everyone. Read the title and the image aloud. Ask who has already met this in real life.', 'Accueille tout le monde. Lis le titre et l\'image à voix haute. Demande qui a déjà vu cela dans la vie réelle.', 'رحّب بالجميع. اقرأ العنوان والصورة بصوت عال. اسأل من صادف هذا في الحياة اليومية.'),
  T('Say each word, and let the class repeat it. Then play the memory game: hide the words and let students name the pictures.', 'Dis chaque mot et fais-le répéter. Ensuite, le jeu de mémoire : cache les mots et laisse les élèves nommer les images.', 'انطق كل كلمة ودع القسم يكررها. ثم لعبة الذاكرة: أخفِ الكلمات ودع الطلاب يسمّون الصور.'),
  T('One idea at a time. After each one, ask a student to say it again in their own words.', 'Une idée à la fois. Après chacune, demande à un élève de la redire avec ses mots.', 'فكرة واحدة في كل مرة. بعد كل فكرة، اطلب من طالب أن يعيدها بكلماته.'),
  T('Do not run it yet. Let students write what they expect on paper, then show the result. Change one thing and ask again.', 'Ne lance rien tout de suite. Les élèves écrivent ce qu\'ils prévoient, puis montre le résultat. Change une chose et redemande.', 'لا تشغّله بعد. يكتب الطلاب ما يتوقعونه على الورق، ثم اعرض النتيجة. غيّر شيئا واحدا واسأل من جديد.'),
  T('Before each step, stop and ask “what will happen?”. Let a student come and click.', 'Avant chaque étape, arrête-toi et demande « que va-t-il se passer ? ». Laisse un élève venir cliquer.', 'قبل كل خطوة توقف واسأل «ماذا سيحدث؟». دع طالبا يأتي وينقر.'),
  T('Everyone votes at the same time: one finger for A, two for B, three for C. Click only after the vote. If many are wrong, go back to the three ideas.', 'Tout le monde vote en même temps : un doigt pour A, deux pour B, trois pour C. Clique seulement après le vote. Si beaucoup se trompent, reviens aux trois idées.', 'يصوّت الجميع في الوقت نفسه: إصبع واحد لـ A، إصبعان لـ B، ثلاثة لـ C. انقر بعد التصويت فقط. إذا أخطأ كثيرون فعد إلى الأفكار الثلاث.'),
  T('Start the timer and walk around. Help with a question, not with the answer. Give the challenge to those who finish early.', 'Lance le minuteur et circule. Aide avec une question, pas avec la réponse. Donne le défi à ceux qui finissent tôt.', 'شغّل المؤقت وتجوّل بين الطلاب. ساعد بسؤال لا بالجواب. أعط التحدي لمن ينتهي مبكرا.'),
  T('Hide nothing: students say the three ideas back. Then each one chooses how they feel. Many red answers? Start the next class with this topic.', 'Les élèves redisent les trois idées. Ensuite, chacun choisit où il en est. Beaucoup de rouge ? Commence le prochain cours par ce sujet.', 'يعيد الطلاب الأفكار الثلاث. ثم يختار كل واحد مستوى فهمه. إجابات حمراء كثيرة؟ ابدأ الدرس القادم بهذا الموضوع.'),
  T('First ask for an example from their own day. Then climb: simple, every day, real case.', 'Demande d\'abord un exemple de leur journée. Puis monte : simple, quotidien, cas réel.', 'اطلب أولا مثالا من يومهم. ثم تدرّج: بسيط، يومي، حالة حقيقية.'),
  T('Turn the model slowly and click two or three parts. Then play “find the part” with two teams.', 'Tourne le modèle lentement et clique sur deux ou trois pièces. Puis joue à « trouve la pièce » avec deux équipes.', 'أدر النموذج ببطء وانقر على جزأين أو ثلاثة. ثم العب «ابحث عن الجزء» بفريقين.'),
  T('Two minutes in pairs, then two or three answers aloud. Then the questions: students answer from memory, without their notes.', 'Deux minutes à deux, puis deux ou trois réponses à voix haute. Ensuite les questions : les élèves répondent de mémoire, sans leurs notes.', 'دقيقتان في ثنائيات، ثم إجابتان أو ثلاث بصوت عال. ثم الأسئلة: يجيب الطلاب من الذاكرة دون دفاترهم.')
];

function pdf(f) { return X ? f.replace('.pdf', '-' + LANG.now + '.pdf') : f; }

/* ---------- Home ---------- */
function home() {
  var C = window.COURSE, total = Object.keys(prog.done).length, last = prog.last;
  add(root, h('header', { class: 'hero' }, LANG.buttons(), h('div', {}, h('h1', {}, 'Programming, from zero'), h('p', {}, '11 blocks, 52 sessions of 2 hours. Every block has its own space with slides, real-life examples, a 3D model, live simulations and a PDF.'),
    h('div', { class: 'controls' }, h('a', { class: 'btn', href: last ? last.url : C[0].dir + '/index.html' }, last ? 'Continue: session ' + last.n : 'Start session 1'), window.CALENDAR ? h('a', { class: 'btn ghost', href: 'calendar.html' }, 'My calendar') : '', h('span', { class: 'stepnum' }, total + ' of 52 sessions done')))));
  add(root, [finder(), review()]);
  add(root, h('main', { class: 'road' }, C.map(function (b, i) {
    var d = 0; for (var n = b.from; n <= b.to; n++) if (prog.done[n]) d++;
    var fill = h('span'); fill.style.width = d / (b.to - b.from + 1) * 100 + '%';
    var c = h('section', { class: 'stop', 'aria-label': b.name }, h('span', { class: 'emo', 'aria-hidden': 'true' }, b.icon), h('p', { class: 'meta' }, 'Block ' + (i + 1) + ', sessions ' + b.from + '–' + b.to + (b.extra ? ' (extra)' : '')), h('h2', {}, h('a', { href: b.dir + '/index.html' }, b.name)), h('p', {}, b.can), h('div', { class: 'meter', role: 'img', 'aria-label': d + ' sessions done' }, fill), h('div', { class: 'controls' }, h('a', { class: 'btn', href: b.dir + '/index.html' }, 'Open'), h('a', { class: 'btn ghost', href: b.dir + '/index.html#session-' + b.from + '-10' }, '3D model'), h('a', { class: 'btn ghost', href: b.dir + '/' + pdf(b.pdf) }, 'PDF')));
    c.style.setProperty('--c', b.color); return c;
  })));
  add(root, h('section', { class: 'help' }, h('h2', {}, 'In the classroom'), h('p', {}, 'Use the arrow keys to move. Press N for the teacher notes and F for full screen.'), keys(), btn('Reset progress on this computer', function () { if (confirm('Forget all progress on this computer?')) { save({}); location.reload(); } }, 'ghost')));
}

function plain(t) { return t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, ''); }
function finder() {
  var all = [], list = h('ul', { class: 'hits', 'data-own': '' }), box = h('input', { type: 'search', id: 'find', autocomplete: 'off', placeholder: T('For example: loop, RAM, list', 'Par exemple : boucle, RAM, liste', 'مثلا: حلقة، RAM، قائمة'), oninput: look });
  Object.keys(BANK).forEach(function (n) {
    var s = BANK[n], t = LANG.tr(s.title), sess = T('Session ', 'Séance ', 'الحصة ') + n;
    all.push({ key: plain(t + ' ' + s.title + ' ' + n), a: s.url + '#session-' + n + '-1', icon: s.icon, big: t, small: sess });
    s.words.forEach(function (w) { var a = LANG.tr(w[0]), b = LANG.tr(w[1]); all.push({ key: plain(a + ' ' + w[0]), a: s.url + '#session-' + n + '-2', icon: s.icon, big: a, small: b + ' · ' + sess }); });
  });
  function look() {
    var q = plain(box.value.trim()); clear(list); if (!q) return;
    var hit = all.filter(function (x) { return x.key.indexOf(q) >= 0; }).sort(function (a, b) { return (a.key.indexOf(q) ? 1 : 0) - (b.key.indexOf(q) ? 1 : 0); }).slice(0, 8);
    add(list, hit.length ? hit.map(function (x) { return h('li', {}, h('a', { href: x.a }, h('span', { class: 'emo', 'aria-hidden': 'true' }, x.icon), h('b', {}, x.big), h('small', {}, x.small))); }) : h('li', {}, T('Nothing found. Try a shorter word.', 'Rien trouvé. Essaie un mot plus court.', 'لا توجد نتيجة. جرّب كلمة أقصر.')));
  }
  return h('section', { class: 'finder', role: 'search' }, h('label', { for: 'find' }, T('Find a word or a session', 'Trouver un mot ou une séance', 'ابحث عن كلمة أو حصة')), box, list);
}
/* Sessions to see again: the student said so, or missed a question */
function review() {
  var why = {};
  Object.keys(prog.miss).forEach(function (k) { why[k.split('.')[0]] = T('a question to answer again', 'une question à refaire', 'سؤال يجب إعادته'); });
  Object.keys(prog.feel).forEach(function (n) { if (prog.feel[n] < 3) why[n] = prog.feel[n] === 1 ? T('you were lost', 'tu étais perdu', 'لم تفهم بعد') : T('you wanted more practice', 'tu voulais plus de pratique', 'أردت مزيدا من التمرين'); });
  var ns = Object.keys(why).filter(function (n) { return BANK[n]; });
  if (!ns.length) return null;
  return h('section', { class: 'again', 'data-own': '' }, h('h2', {}, T('To see again', 'À revoir', 'للمراجعة')), h('ul', { class: 'hits' }, ns.slice(0, 6).map(function (n) { var s = BANK[n]; return h('li', {}, h('a', { href: s.url + '#session-' + n + '-3' }, h('span', { class: 'emo', 'aria-hidden': 'true' }, s.icon), h('b', {}, LANG.tr(s.title)), h('small', {}, T('Session ', 'Séance ', 'الحصة ') + n + ' · ' + why[n]))); })));
}
function keys() {
  return h('dl', { class: 'keys', 'data-own': '' }, [['P', T('Present: only the lesson, in full screen', 'Présenter : seulement la leçon, en plein écran', 'عرض: الدرس فقط بملء الشاشة')], ['T', T('Teacher screen: notes, answers and clock in a second window', 'Écran du prof : notes, réponses et horloge dans une deuxième fenêtre', 'شاشة الأستاذ: الملاحظات والأجوبة والساعة في نافذة ثانية')], ['D', T('Pen: draw on the page', 'Stylo : dessiner sur la page', 'القلم: الرسم على الصفحة')], ['B', T('Black screen, so that everyone looks at you', 'Écran noir, pour que tout le monde te regarde', 'شاشة سوداء لينتبه الجميع إليك')]].map(function (k) { return h('div', {}, h('dt', {}, h('kbd', {}, k[0])), h('dd', {}, k[1])); }));
}

/* ---------- Block ---------- */
function block() {
  var B = window.BLOCK, SS = B.sessions, si = 0, pi = 0, shown = 0, clean = null, tick = null, notesOn = false;
  document.documentElement.style.setProperty('--c', B.color);
  /* The number of a page never changes, because the calendar remembers it. ORDER is the order on the screen. */
  var PAGES = ['Start', 'Words', 'Learn', 'Example', 'Live show', 'Quiz', 'Practise', 'Recap', 'Real life', '3D model', T('Warm-up', 'Échauffement', 'إحماء')], END = 7, ORDER = [0, 10, 1, 9, 2, 3, 8, 4, 5, 6, 7];
  var PHASE = [0, 1, 1, 2, 2, 2, 4, 5, 2, 1, 0], desk = null, pen = null, dark = h('button', { type: 'button', class: 'dark', hidden: true, 'aria-label': T('Show the page again', 'Réafficher la page', 'أظهر الصفحة من جديد'), onclick: black }), at = h('span', { class: 'stepnum at', 'data-own': '' });
  var nav = h('nav', { class: 'side', 'aria-label': 'Sessions' }), stage = h('main', { class: 'stage', tabindex: '-1' }), tabs = h('div', { class: 'tabs' }), notes = h('aside', { class: 'notes', 'aria-label': 'Teacher notes' });
  var prev = btn('← Back', function () { move(-1); }, 'ghost'), next = btn('Next →', function () { move(1); });
  var bn = btn('Notes', toggleNotes, 'ghost'), bf = btn(T('Present', 'Présenter', 'عرض'), present, 'ghost tool'), bt = btn(T('Teacher screen', 'Écran du prof', 'شاشة الأستاذ'), openDesk, 'ghost tool'), bd = btn(T('Pen', 'Stylo', 'القلم'), draws2, 'ghost tool');
  add(root, [h('header', { class: 'top' }, h('a', { href: '../../index.html' }, '← All blocks'), h('b', {}, B.icon + ' Block ' + B.number + ': ' + B.name), h('span', {}, LANG.buttons(), ' ', window.CALENDAR ? h('a', { href: '../../calendar.html' }, 'Calendar') : '', window.CALENDAR ? ' | ' : '', h('a', { href: B.pdf.replace('.pdf', '.pptx') }, 'PowerPoint'), ' | ', h('a', { href: pdf(B.pdf) }, 'PDF'))), h('div', { class: 'layout' }, nav, h('div', { class: 'main' }, tabs, stage, notes, h('footer', { class: 'bar' }, prev, next, at, h('span', { class: 'grow' }), bd, bt, bn, bf))), dark]);
  function toggleNotes() { notesOn = !notesOn; drawNotes(); }
  function present() {
    var on = document.documentElement.classList.toggle('show'); bf.textContent = on ? T('Stop presenting', 'Arrêter', 'إنهاء العرض') : T('Present', 'Présenter', 'عرض');
    if (on !== !!document.fullscreenElement) full(); redraw();
  }
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && document.documentElement.classList.contains('show')) present(); });
  function redraw() { if (pen) draws2(); window.dispatchEvent(new Event('resize')); }
  function black() { dark.hidden = !dark.hidden; if (!dark.hidden) dark.focus(); else stage.focus({ preventScroll: true }); }
  /* The pen: a clear sheet over the page. It goes away when the page changes. */
  function draws2() {
    if (pen) { pen.remove(); pen = null; bd.setAttribute('aria-pressed', 'false'); return; }
    var r = stage.getBoundingClientRect(), k = window.devicePixelRatio || 1, on = false; pen = h('canvas', { class: 'pen', 'aria-hidden': 'true' });
    pen.width = r.width * k; pen.height = r.height * k; pen.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    var g = pen.getContext('2d'); g.scale(k, k); g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#d6336c';
    pen.addEventListener('pointerdown', function (e) { on = true; g.beginPath(); g.moveTo(e.offsetX, e.offsetY); g.lineTo(e.offsetX, e.offsetY); g.stroke(); });
    pen.addEventListener('pointermove', function (e) { if (on && e.buttons) { g.lineTo(e.offsetX, e.offsetY); g.stroke(); } else on = false; });
    pen.addEventListener('wheel', draws2); add(root, pen); bd.setAttribute('aria-pressed', 'true');
  }
  /* ---------- The teacher's own window ---------- */
  function openDesk() { desk = window.open('../../teacher.html?lang=' + LANG.now, 'teacherscreen', 'width=900,height=820'); if (!desk && !notesOn) toggleNotes(); }
  function tell() {
    if (!desk || desk.closed) return;
    var s = SS[si], i = ORDER.indexOf(pi), t = function (x) { return LANG.iso(LANG.tr(x)); }, n = [], nx = SS[si + 1] || B.next;
    if (pi === 10) { n.push([T('Ask first', 'Demande d\'abord', 'اسأل أولا'), t(s.ask)]); picks(s.n).forEach(answer); }
    if (pi === 2 || pi === 7) s.teach.forEach(function (x, k) { n.push([T('Idea ', 'Idée ', 'الفكرة ') + (k + 1), t(x)]); });
    if (pi === 3 && s.output) n.push([T('Result', 'Résultat', 'النتيجة'), t(s.output)]);
    if (pi === 5) s.quiz.forEach(function (q) { answer({ q: q }); });
    if (pi === 6) n.push([T('Everyone', 'Tout le monde', 'الجميع'), t(s.practise)], [T('Challenge', 'Défi', 'تحدٍّ'), t(s.extra)]);
    if (pi === 7) n.push([T('Homework', 'Devoirs', 'واجب منزلي'), t(s.homework)]);
    if (pi !== 10) n.push([T('Typical mistake', 'Erreur fréquente', 'خطأ شائع'), t(s.mistake)]);
    if (s.note) n.push([T('Note', 'Note', 'ملاحظة'), t(s.note)]);
    function answer(x) { n.push([t(x.q[0]), '✓ ' + t(x.q[1][0])]); }
    desk.postMessage({ course: 'show', lang: LANG.now, block: B.icon + ' ' + t(B.name), session: T('Session ', 'Séance ', 'الحصة ') + s.n + ': ' + t(s.title), page: t(PAGES[pi]), at: i + 1, of: ORDER.length, next: pi !== END ? t(PAGES[ORDER[i + 1]]) : nx ? t(nx.title) : '', phase: PHASE[pi], tip: TIPS[pi], notes: n }, WEB ? location.origin : '*');
  }
  window.addEventListener('message', function (e) {
    if (WEB && e.origin !== location.origin || !e.data || e.data.course !== 'teacher') return;
    if (e.source !== desk) { if (desk && !desk.closed) return; desk = e.source; }
    if (e.data.move === 1 || e.data.move === -1) move(e.data.move); else if (e.data.black) black();
    tell();
  });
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
  /* Questions from earlier sessions: first the missed ones, then the last session, three before, seven before, fourteen before */
  function picks(n) {
    var out = [], used = {};
    function take(m, k) { var id = m + '.' + k; if (out.length < 3 && BANK[m] && BANK[m].quiz[k] && !used[id]) { used[id] = 1; out.push({ n: m, id: id, q: BANK[m].quiz[k] }); } }
    Object.keys(prog.miss).filter(function (id) { return +id.split('.')[0] < n; }).slice(0, 2).forEach(function (id) { take(+id.split('.')[0], +id.split('.')[1]); });
    [1, 3, 7, 14, 1, 2].forEach(function (d, i) { if (n - d > 0) take(n - d, i < 4 ? (n + i) % 2 : n % 2 ? 0 : 1); });
    return out;
  }
  /* One question. The first try counts: a miss is kept, and comes back in the next warm-up. */
  function question(q, id, seed, from, done) {
    var first = true, over = false, msg = h('p', { class: 'caption', 'aria-live': 'polite' }), opts = UI.shuffle(q[1].map(function (x, i) { return [x, i === 0]; }), seed), bs;
    bs = opts.map(function (o) { var b = btn(o[0], function () {
      if (over) return; b.classList.add(o[1] ? 'right' : 'wrong'); msg.textContent = o[1] ? 'Correct!' : 'Not this one. Try again.';
      if (o[1]) { over = true; if (first) delete prog.miss[id]; save(prog); done(first); } else { first = false; prog.miss[id] = 1; save(prog); }
    }, 'opt'); return b; });
    return h('div', { class: 'q' }, from ? h('p', { class: 'meta', 'data-own': '' }, from) : null, h('h2', { text: q[0] }), h('div', { class: 'opts' }, bs), msg);
  }
  function score(total, box) {
    var n = 0, good = 0;
    return function (first) {
      n++; if (first) good++; if (n < total) return;
      add(clear(box), [h('b', {}, T('Right at the first try: ', 'Juste du premier coup : ', 'صحيح من أول محاولة: ') + good + '/' + total), ' ', good === total ? T('Very good!', 'Très bien !', 'أحسنت!') : T('The missed questions will come back in a warm-up.', 'Les questions manquées reviendront dans un échauffement.', 'ستعود الأسئلة التي أخطأت فيها في إحماء قادم.')]);
      if (good < total && pi === 5) add(box, h('div', { class: 'controls' }, btn(T('See the three ideas again', 'Revoir les trois idées', 'راجع الأفكار الثلاث'), function () { go(si, 2); }, 'ghost')));
    };
  }
  /* A button that opens the code in the lab, on the same page */
  function tryIt(lang, code, key) {
    var k = LAB.kind(lang, code), box = h('div'), stop = null; if (!k) return null;
    var b = btn(T('Change it and run it', 'Modifie et lance', 'غيّر الشفرة وشغّلها'), function () { b.hidden = true; stop = LAB.open(box, { kind: k, code: code, key: key }); });
    return { button: b, box: box, end: function () { if (stop) stop(); } };
  }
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
      var lab = tryIt(s.lang, s.example, s.n + '.example'); if (lab) clean = lab.end;
      return [title('Example'), h('p', { class: 'meta', text: s.lang }), pre, h('div', { class: 'controls' }, s.output ? btn('What will happen? Show the result', function (e) { o.hidden = false; e.currentTarget.disabled = true; }) : null, lab ? lab.button : null, cp), s.output ? o : null, lab ? lab.box : null];
    },
    function (s) { var box = h('div', { class: 'sim' }); clean = SIMS[s.sim.type](box, s.sim) || null; return [title(s.sim.title || 'Live show'), box]; },
    function (s) {
      var end = h('div', { class: 'scored', 'data-own': '', 'aria-live': 'polite' }), done = score(s.quiz.length, end);
      return [title('Quick quiz'), s.quiz.map(function (q, k) { return question(q, s.n + '.' + k, s.n * 13 + k * 7 + 1, null, done); }), end];
    },
    function (s) {
      var left = 45 * 60, clock = h('span', { class: 'clock', role: 'timer' }, mmss(left));
      var sb = btn('Start the timer', function () { if (tick) { clearInterval(tick); tick = null; sb.textContent = 'Continue'; return; } sb.textContent = 'Pause'; tick = setInterval(function () { left--; clock.textContent = mmss(left); if (left <= 0) { clearInterval(tick); tick = null; sb.textContent = 'Time is up'; sb.disabled = true; } }, 1000); });
      var k = /^(Python|JavaScript)$/.test(s.lang) && LAB.kind(s.lang, s.example), space = null;
      if (k) { space = h('div', { class: 'space' }, h('h2', { 'data-own': '' }, T('Write your program here', 'Écris ton programme ici', 'اكتب برنامجك هنا'))); clean = LAB.open(space, { kind: k, code: '', key: s.n + '.mine', rows: 10 }); }
      return [title(s.test ? 'Test day' : 'Your turn'), h('div', { class: 'levels' }, card('everyone', 'Everyone', s.practise), card('more', 'Challenge', s.extra), card('care', 'Watch out', s.mistake)), h('div', { class: 'controls' }, clock, sb), space];
    },
    function (s) {
      var nx = SS[si + 1] || B.next, label = nx ? 'Session ' + nx.n + ': ' + nx.title : 'Congratulations! The course is complete.';
      var faces = h('div', { class: 'faces', role: 'group' }, [[3, '😀', T('I can explain it to a friend', 'Je peux l\'expliquer à un ami', 'أستطيع شرحه لصديق')], [2, '🤔', T('I need more practice', 'J\'ai besoin de pratiquer', 'أحتاج إلى مزيد من التمرين')], [1, '🆘', T('I am lost', 'Je suis perdu', 'لم أفهم بعد')]].map(function (f) {
        var b = h('button', { type: 'button', class: 'face f' + f[0], 'aria-pressed': prog.feel[s.n] === f[0] ? 'true' : 'false', onclick: function () { prog.feel[s.n] = f[0]; save(prog); [].forEach.call(faces.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); } }, h('span', { class: 'emo', 'aria-hidden': 'true' }, f[1]), f[2]); return b; }));
      return [title('Say it back'), ideas(s, true), h('div', { class: 'check3', 'data-own': '' }, h('h2', {}, T('How is it going?', 'Où en es-tu ?', 'ما مستوى فهمك؟')), faces), h('div', { class: 'levels' }, card('more', 'Homework', s.homework), card('everyone', 'Next', nx && nx.url ? h('a', { href: nx.url }, label) : label))];
    },
    function (s) {
      var L = (window.REAL || {})[s.n] || [], names = ['Simple', 'Every day', 'Real case'], box = h('div', { class: 'case' }), tabs3 = L.map(function (e, i) { return h('button', { type: 'button', onclick: function () { show(i); } }, h('span', { class: 'emo', 'aria-hidden': 'true' }, e.icon), h('small', {}, (i + 1) + '. ', h('span', {}, names[i])), h('b', { 'data-own': '' }, my(e.title))); });
      function show(i) {
        if (clean) { clean(); clean = null; }
        var e = L[i], words = Array.isArray(e.code), pre = h('pre', { class: 'screen' + (e.page ? '' : ' big') + (words ? ' words3' : ''), 'data-own': '', text: my(e.code) }), o = null, side = null; clear(box);
        tabs3.forEach(function (t, k) { t.classList.toggle('on', k === i); t.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
        if (e.page) { side = h('iframe', { class: 'preview', sandbox: 'allow-scripts allow-forms allow-modals', title: 'Your page' }); side.srcdoc = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font-family:Arial,sans-serif;padding:12px}</style></head><body>' + e.page + '</body></html>'; }
        if (e.out && !e.page) o = h('div', { class: 'answer', hidden: true }, h('b', {}, 'Result'), h('pre', { class: 'screen big' + (Array.isArray(e.out) ? ' words3' : ''), 'data-own': '' }, my(e.out)));
        var lab = e.page ? null : tryIt(e.lang, e.code, s.n + '.real' + i), edit = null; if (lab) clean = lab.end;
        /* A page example: change the code on the left, and the page on the right follows */
        if (side && typeof e.code === 'string' && e.page.split(e.code).length === 2) {
          var whole = side.srcdoc.split(e.code), wait = null;
          edit = h('textarea', { class: 'code labcode', spellcheck: 'false', autocapitalize: 'off', dir: 'ltr', rows: Math.min(18, e.code.split('\n').length + 1), 'aria-label': T('Change the code: the page follows', 'Change le code : la page suit', 'غيّر الشفرة وستتغير الصفحة'), oninput: function () { clearTimeout(wait); wait = setTimeout(function () { side.srcdoc = whole[0] + edit.value + whole[1]; }, 400); } }); edit.value = e.code;
        }
        add(box, [h('h2', { 'data-own': '' }, my(e.title)), h('p', { class: 'lead', 'data-own': '' }, my(e.story)), h('p', { class: 'meta', 'data-own': '' }, my(e.lang)), side ? h('div', { class: 'split' }, edit || pre, h('div', {}, side, e.out ? h('p', { class: 'caption', 'data-own': '' }, '👉 ' + my(e.out)) : null)) : pre,
          o || lab ? h('div', { class: 'controls' }, o ? btn('What will happen? Show the result', function (v) { o.hidden = false; v.currentTarget.disabled = true; }) : null, lab ? lab.button : null) : null, o, lab ? lab.box : null,
          h('div', { class: 'see' }, h('b', {}, 'Look at this'), h('span', { 'data-own': '' }, my(e.see)))]);
      }
      if (L.length) show(0); return [title('Real life: from simple to real'), h('div', { class: 'climb' }, tabs3), box];
    },
    function (s) { var box = h('div'); if (window.SCENE3D) { SCENE3D.session = s.n; clean = scene3d(box, SCENE3D); } return box; },
    function (s) {
      var qs = picks(s.n), end = h('div', { class: 'scored', 'data-own': '', 'aria-live': 'polite' }), done = score(qs.length, end);
      return [h('h1', { 'data-own': '' }, T('Warm-up', 'Échauffement', 'إحماء')), h('div', { class: 'talk' }, h('span', { class: 'emo', 'aria-hidden': 'true' }, '💬'), h('div', {}, h('small', { 'data-own': '' }, T('Talk with your neighbour: 2 minutes', 'Parle avec ton voisin ou ta voisine : 2 minutes', 'تحدث مع زميلك: دقيقتان')), h('p', { text: s.ask }))),
        qs.length ? h('h2', { class: 'remember', 'data-own': '' }, T('Do you remember?', 'Tu te souviens ?', 'هل تتذكر؟')) : null, qs.map(function (x, k) { return question(x.q, x.id, s.n * 17 + k * 5 + 3, T('Session ', 'Séance ', 'الحصة ') + x.n, done); }), end];
    }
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
    prev.disabled = si === 0 && pi === 0; next.disabled = si === SS.length - 1 && pi === END; at.textContent = (ORDER.indexOf(pi) + 1) + '/' + ORDER.length; if (pen) draws2(); dark.hidden = true; drawNotes(); tell();
  }
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var fwd = LANG.rtl ? 'ArrowLeft' : 'ArrowRight', bwd = LANG.rtl ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === fwd || e.key === 'PageDown') { move(1); e.preventDefault(); } else if (e.key === bwd || e.key === 'PageUp') { move(-1); e.preventDefault(); } else if (e.key === 'n' || e.key === 'N') toggleNotes(); else if (/^[pf]$/i.test(e.key)) present(); else if (/^t$/i.test(e.key)) openDesk(); else if (/^d$/i.test(e.key)) draws2(); else if (/^b$/i.test(e.key)) black();
  });
  function fromHash() { var m = /^#session-(\d+)-(\d+)$/.exec(location.hash), a = 0, b = 0; if (m) SS.forEach(function (x, i) { if (x.n === +m[1]) { a = i; b = PAGES[m[2] - 1] ? m[2] - 1 : 0; } }); go(a, b); }
  window.addEventListener('hashchange', fromHash); fromHash();
}
if (window.BLOCK) block(); else home();
})();
