/* Presentation engine: home page and block pages. Works offline, no installation. */
(function () {
'use strict';
var h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, KEY = 'course-progress';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* private mode: progress is not kept */ } }
var prog = load(); prog.done = prog.done || {}; prog.miss = prog.miss || {}; prog.feel = prog.feel || {}; prog.steps = prog.steps || {};
var root = document.getElementById('app'), X = LANG.index;
/* Texts written in three languages choose their own; the others are translated by lang.js */
function my(v) { return Array.isArray(v) ? LANG.iso(v[X]) : v; }

var T = LANG.pick, BANK = window.BANK || {};
function pdf(f) { return X ? f.replace('.pdf', '-' + LANG.now + '.pdf') : f; }

/* ---------- Home ---------- */
function home() {
  var C = window.COURSE, total = Object.keys(prog.done).length, last = prog.last;
  add(root, h('header', { class: 'hero' }, LANG.buttons(), h('div', {}, h('h1', {}, 'Programming, from zero'), h('p', { class: 'forall', 'data-own': '' }, T('For everyone who is curious. No experience needed: take one block for a first idea, or follow the whole road.', 'Pour tous les curieux. Aucune expérience nécessaire : prends un bloc pour te faire une première idée, ou suis toute la route.', 'لكل من لديه فضول. لا تحتاج إلى أي خبرة: خذ وحدة واحدة لتكوّن فكرة أولى، أو اتبع الطريق كله.')), h('p', {}, '11 blocks, 52 sessions. Every block has real-life examples, a 3D model, live simulations, exercises and a PDF.'),
    h('div', { class: 'controls' }, h('a', { class: 'btn', href: last ? last.url : C[0].dir + '/index.html' }, last ? 'Continue: session ' + last.n : 'Start session 1'), h('span', { class: 'stepnum' }, total + ' of 52 sessions done')))));
  add(root, [finder(), review()]);
  add(root, h('main', { class: 'road' }, C.map(function (b, i) {
    var d = 0; for (var n = b.from; n <= b.to; n++) if (prog.done[n]) d++;
    var fill = h('span'); fill.style.width = d / (b.to - b.from + 1) * 100 + '%';
    var c = h('section', { class: 'stop', 'aria-label': b.name }, h('span', { class: 'emo', 'aria-hidden': 'true' }, b.icon), h('p', { class: 'meta' }, 'Block ' + (i + 1) + ', sessions ' + b.from + '–' + b.to + (b.extra ? ' (extra)' : '')), h('h2', {}, h('a', { href: b.dir + '/index.html' }, b.name)), h('p', {}, b.can), h('div', { class: 'meter', role: 'img', 'aria-label': d + ' sessions done' }, fill), h('div', { class: 'controls' }, h('a', { class: 'btn', href: b.dir + '/index.html' }, 'Open'), h('a', { class: 'btn ghost', href: b.dir + '/index.html#session-' + b.from + '-10' }, '3D model'), h('a', { class: 'btn ghost', href: b.dir + '/' + pdf(b.pdf) }, 'PDF')));
    c.style.setProperty('--c', b.color); return c;
  })));
  add(root, h('section', { class: 'help' }, h('h2', {}, T('At your own pace', 'À ton rythme', 'على إيقاعك')), h('p', { 'data-own': '' }, T('Stop whenever you like: your place and your answers are saved on this computer. The arrow keys turn the pages.', 'Arrête-toi quand tu veux : ta place et tes réponses sont enregistrées sur cet ordinateur. Les flèches du clavier tournent les pages.', 'توقف متى شئت: يُحفظ مكانك وإجاباتك على هذا الحاسوب. تقلب مفاتيح الأسهم الصفحات.')), btn('Reset progress on this computer', function () { if (confirm('Forget all progress on this computer?')) { save({}); location.reload(); } }, 'ghost')));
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
/* Sessions to see again: you said so, or missed a question */
function review() {
  var why = {};
  Object.keys(prog.miss).forEach(function (k) { why[k.split('.')[0]] = T('a question to answer again', 'une question à refaire', 'سؤال يجب إعادته'); });
  Object.keys(prog.feel).forEach(function (n) { if (prog.feel[n] < 3) why[n] = prog.feel[n] === 1 ? T('you were lost', 'tu étais perdu', 'لم تفهم بعد') : T('you wanted more practice', 'tu voulais plus de pratique', 'أردت مزيدا من التمرين'); });
  var ns = Object.keys(why).filter(function (n) { return BANK[n]; });
  if (!ns.length) return null;
  return h('section', { class: 'again', 'data-own': '' }, h('h2', {}, T('To see again', 'À revoir', 'للمراجعة')), h('ul', { class: 'hits' }, ns.slice(0, 6).map(function (n) { var s = BANK[n]; return h('li', {}, h('a', { href: s.url + '#session-' + n + '-3' }, h('span', { class: 'emo', 'aria-hidden': 'true' }, s.icon), h('b', {}, LANG.tr(s.title)), h('small', {}, T('Session ', 'Séance ', 'الحصة ') + n + ' · ' + why[n]))); })));
}
/* ---------- Block ---------- */
function block() {
  var B = window.BLOCK, SS = B.sessions, si = 0, pi = 0, shown = 0, clean = null;
  document.documentElement.style.setProperty('--c', B.color);
  /* The number of a page never changes, because saved links use it. ORDER is the order on the screen. */
  var PAGES = ['Start', 'Words', 'Learn', 'Example', 'Live show', 'Quiz', 'Practise', 'Recap', 'Real life', '3D model', T('Warm-up', 'Échauffement', 'إحماء'), T('Step by step', 'Pas à pas', 'خطوة بخطوة')], END = 7, ORDER, STEPS = window.STEPS || {};
  /* The page 11, "Step by step", is only there when the session has its exercises in steps.js */
  function order(s) { return [0, 10, 1, 9, 2, 3, 8, 4, 5, 11, 6, 7].filter(function (i) { return i !== 11 || STEPS[s.n]; }); }
  ORDER = order(SS[0]);
  var at = h('span', { class: 'stepnum at', 'data-own': '' });
  var nav = h('nav', { class: 'side', 'aria-label': 'Sessions' }), stage = h('main', { class: 'stage', tabindex: '-1' }), tabs = h('div', { class: 'tabs' });
  var prev = btn('← Back', function () { move(-1); }, 'ghost'), next = btn('Next →', function () { move(1); });
  add(root, [h('header', { class: 'top' }, h('a', { href: '../../index.html' }, '← All blocks'), h('b', {}, B.icon + ' Block ' + B.number + ': ' + B.name), h('span', {}, LANG.buttons(), ' ', h('a', { href: pdf(B.pdf) }, 'PDF'))), h('div', { class: 'layout' }, nav, h('div', { class: 'main' }, tabs, stage, h('footer', { class: 'bar' }, prev, next, at)))]);
  function go(s, p) {
    si = s; ORDER = order(SS[s]); pi = ORDER.indexOf(p) < 0 ? 6 : p; shown = 0; var hash = '#session-' + SS[si].n + '-' + (pi + 1);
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
      return [h('p', { class: 'meta' }, 'Session ' + s.n), h('div', { class: 'opener' }, h('div', {}, h('h1', { class: 'huge', text: s.title }), h('p', { class: 'lead', text: s.picture })), h('span', { class: 'emo giant', 'aria-hidden': 'true' }, s.icon)), h('p', { 'data-own': '' }, T('Take your time. You can stop on any page and come back later.', 'Prends ton temps. Tu peux t\'arrêter à n\'importe quelle page et revenir plus tard.', 'خذ وقتك. يمكنك التوقف في أي صفحة والعودة لاحقا.'))];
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
      var k = /^(Python|JavaScript)$/.test(s.lang) && LAB.kind(s.lang, s.example), space = null;
      if (k) { space = h('div', { class: 'space' }, h('h2', { 'data-own': '' }, T('Write your program here', 'Écris ton programme ici', 'اكتب برنامجك هنا'))); clean = LAB.open(space, { kind: k, code: '', key: s.n + '.mine', rows: 10 }); }
      return [title('Your turn'), h('div', { class: 'levels' }, card('everyone', 'Your task', s.practise), card('more', 'Challenge', s.extra), card('care', 'Watch out', s.mistake)), s.note ? h('p', { class: 'see' }, h('b', { 'data-own': '' }, T('Good to know', 'Bon à savoir', 'معلومة مفيدة')), h('span', {}, s.note)) : null, space];
    },
    function (s) {
      var nx = SS[si + 1] || B.next, label = nx ? 'Session ' + nx.n + ': ' + nx.title : 'Congratulations! The course is complete.';
      var faces = h('div', { class: 'faces', role: 'group' }, [[3, '😀', T('I can explain it to a friend', 'Je peux l\'expliquer à un ami', 'أستطيع شرحه لصديق')], [2, '🤔', T('I need more practice', 'J\'ai besoin de pratiquer', 'أحتاج إلى مزيد من التمرين')], [1, '🆘', T('I am lost', 'Je suis perdu', 'لم أفهم بعد')]].map(function (f) {
        var b = h('button', { type: 'button', class: 'face f' + f[0], 'aria-pressed': prog.feel[s.n] === f[0] ? 'true' : 'false', onclick: function () { prog.feel[s.n] = f[0]; save(prog); [].forEach.call(faces.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); } }, h('span', { class: 'emo', 'aria-hidden': 'true' }, f[1]), f[2]); return b; }));
      return [title('Say it back'), ideas(s, true), h('div', { class: 'check3', 'data-own': '' }, h('h2', {}, T('How is it going?', 'Où en es-tu ?', 'ما مستوى فهمك؟')), faces), h('div', { class: 'levels' }, card('more', 'Practise more', s.more), card('everyone', 'Next', nx && nx.url ? h('a', { href: nx.url }, label) : label))];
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
      return [h('h1', { 'data-own': '' }, T('Warm-up', 'Échauffement', 'إحماء')), h('div', { class: 'talk' }, h('span', { class: 'emo', 'aria-hidden': 'true' }, '💬'), h('div', {}, h('small', { 'data-own': '' }, T('Think first. Answer aloud or on paper.', 'Réfléchis d\'abord. Réponds à voix haute ou sur papier.', 'فكّر أولا. أجب بصوت عال أو على الورق.')), h('p', { text: s.ask }))),
        qs.length ? h('h2', { class: 'remember', 'data-own': '' }, T('Do you remember?', 'Tu te souviens ?', 'هل تتذكر؟')) : null, qs.map(function (x, k) { return question(x.q, x.id, s.n * 17 + k * 5 + 3, T('Session ', 'Séance ', 'الحصة ') + x.n, done); }), end];
    },
    function (s) {
      var box = h('div', { class: 'steps' }); prog.steps[s.n] = prog.steps[s.n] || {};
      clean = STEPPER.open(box, STEPS[s.n], prog.steps[s.n], { n: s.n, save: function () { save(prog); }, finish: function () { go(si, 6); } });
      return [h('h1', { 'data-own': '' }, PAGES[11]), box];
    }
  ];
  function draw() {
    if (clean) { clean(); clean = null; } 
    clear(nav); SS.forEach(function (x, i) { add(nav, h('button', { type: 'button', class: i === si ? 'on' : '', 'aria-current': i === si ? 'true' : null, onclick: function () { go(i, 0); } }, h('b', {}, x.n), h('span', {}, x.title), prog.done[x.n] ? h('i', { title: 'Done' }, '✓') : null)); });
    clear(tabs); ORDER.forEach(function (i) { add(tabs, h('button', { type: 'button', class: i === pi ? 'on' : '', 'aria-current': i === pi ? 'step' : null, onclick: function () { go(si, i); } }, PAGES[i])); });
    clear(stage); stage.className = 'stage p' + pi; add(stage, draws[pi](SS[si]));
    prev.disabled = si === 0 && pi === 0; next.disabled = si === SS.length - 1 && pi === END; at.textContent = (ORDER.indexOf(pi) + 1) + '/' + ORDER.length;
  }
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var fwd = LANG.rtl ? 'ArrowLeft' : 'ArrowRight', bwd = LANG.rtl ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === fwd || e.key === 'PageDown') { move(1); e.preventDefault(); } else if (e.key === bwd || e.key === 'PageUp') { move(-1); e.preventDefault(); }
  });
  function fromHash() { var m = /^#session-(\d+)-(\d+)$/.exec(location.hash), a = 0, b = 0; if (m) SS.forEach(function (x, i) { if (x.n === +m[1]) { a = i; b = PAGES[m[2] - 1] ? m[2] - 1 : 0; } }); go(a, b); }
  window.addEventListener('hashchange', fromHash); fromHash();
}
if (window.BLOCK) block(); else home();
})();
