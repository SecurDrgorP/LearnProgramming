/* Teacher screen: a second window for the teacher's own screen. The class sees only the presentation.
   It asks the presentation once a second where it is, so it also follows when you change block. */
(function () {
'use strict';
var h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, T = LANG.pick, KEY = 'course-clock', WEB = /^http/.test(location.protocol);
document.title = T('Teacher screen', 'Écran du prof', 'شاشة الأستاذ');
var PLAN = [[10, T('Review', 'Révision', 'مراجعة')], [25, T('Learn', 'Apprendre', 'تعلّم')], [20, T('Watch', 'Observer', 'مشاهدة')], [10, T('Break', 'Pause', 'استراحة')], [45, T('Practise', 'Pratiquer', 'تطبيق')], [10, T('Recap', 'Récap', 'خلاصة')]];
var last = '', state = null, heard = 0, clock = { from: null, ran: 0 };
try { clock = JSON.parse(sessionStorage.getItem(KEY)) || clock; } catch (e) { /* the clock starts at zero */ }
function send(m) { m.course = 'teacher'; if (window.opener) window.opener.postMessage(m, WEB ? location.origin : '*'); }
function secs() { return clock.ran + (clock.from ? (Date.now() - clock.from) / 1000 : 0); }
function hold() { try { sessionStorage.setItem(KEY, JSON.stringify(clock)); } catch (e) { /* not kept */ } }

var time = h('span', { class: 'clock', role: 'timer' }), pace = h('p', { class: 'pace' }), bar = h('div', { class: 'planbar', 'data-own': '' }), mark = h('i', { class: 'planmark' }), body = h('div', { class: 'tbody', 'data-own': '' }), lost = h('p', { class: 'tlost', hidden: true, role: 'alert' }, T('The presentation is not answering. Open a session, then click “Teacher screen” again.', 'La présentation ne répond pas. Ouvre une séance, puis clique de nouveau sur « Écran du prof ».', 'العرض لا يستجيب. افتح حصة ثم انقر مرة أخرى على «شاشة الأستاذ».'));
var run = btn('', function () { if (clock.from) { clock.ran = secs(); clock.from = null; } else clock.from = Date.now(); hold(); tick(); });
var zero = btn(T('Back to zero', 'Remettre à zéro', 'إعادة إلى الصفر'), function () { clock = { from: null, ran: 0 }; hold(); tick(); }, 'ghost');
PLAN.forEach(function (p) { var e = h('div', {}, h('b', {}, p[0] + ' min'), p[1]); e.style.flex = p[0] + ' 1 0'; add(bar, e); }); add(bar, mark);
add(document.getElementById('app'), h('main', { class: 'teacher' },
  h('section', { class: 'tclock' }, h('div', { class: 'controls' }, time, run, zero), bar, pace), lost, body,
  h('footer', { class: 'bar' }, btn(T('← Back', '← Retour', '→ رجوع'), function () { send({ move: -1 }); }, 'ghost'), btn(T('Next →', 'Suivant →', 'التالي ←'), function () { send({ move: 1 }); }), h('span', { class: 'grow' }), btn(T('Black screen', 'Écran noir', 'شاشة سوداء'), function () { send({ black: 1 }); }, 'ghost'))));

function tick() {
  var s = Math.floor(secs()), m = s / 60, sum = 0, now = 0;
  time.textContent = Math.floor(s / 3600) + ':' + ('0' + Math.floor(s / 60) % 60).slice(-2) + ':' + ('0' + s % 60).slice(-2);
  run.textContent = clock.from ? T('Pause', 'Pause', 'إيقاف مؤقت') : s ? T('Continue', 'Continuer', 'متابعة') : T('Start the class', 'Commencer le cours', 'ابدأ الدرس');
  PLAN.forEach(function (p, i) { if (m >= sum) now = i; sum += p[0]; bar.children[i].classList.toggle('on', state && state.phase === i); });
  mark.style.insetInlineStart = Math.min(100, m / 120 * 100) + '%';
  var a = 0, i; pace.textContent = '';
  if (s && state) {
    for (i = 0; i < state.phase; i++) a += PLAN[i][0];
    var b = a + PLAN[state.phase][0];
    pace.textContent = m > b + 1 ? T('Late by ', 'En retard de ', 'متأخر بـ ') + Math.round(m - b) + T(' min. Go to the next part soon.', ' min. Passe bientôt à la suite.', ' د. انتقل قريبا إلى الجزء التالي.') : m < a - 1 ? T('Early by ', 'En avance de ', 'متقدم بـ ') + Math.round(a - m) + T(' min. Take time for questions.', ' min. Prends le temps pour les questions.', ' د. خذ وقتا للأسئلة.') : T('On time.', 'Dans les temps.', 'في الوقت المناسب.');
  }
  lost.hidden = Date.now() - heard < 4000;
}
function draw() {
  clear(body); var s = state;
  add(body, [h('p', { class: 'meta' }, s.block + ' · ' + s.session), h('div', { class: 'tnow' }, h('div', {}, h('small', {}, T('On the screen', 'À l\'écran', 'على الشاشة') + ' (' + s.at + '/' + s.of + ')'), h('h1', {}, s.page)), h('div', { class: 'tnext' }, h('small', {}, T('Next', 'Ensuite', 'التالي')), h('b', {}, s.next))),
    h('div', { class: 'see' }, h('b', {}, T('What to do', 'Que faire', 'ماذا تفعل')), h('span', {}, s.tip)),
    h('dl', { class: 'tnotes' }, s.notes.map(function (n) { return [h('dt', {}, n[0]), h('dd', {}, n[1])]; }))]);
}
window.addEventListener('message', function (e) {
  if (e.source !== window.opener || WEB && e.origin !== location.origin || !e.data || e.data.course !== 'show') return;
  if (e.data.lang !== LANG.now && /^(en|fr|ar)$/.test(e.data.lang)) { location.replace(location.href.split('?')[0] + '?lang=' + e.data.lang); return; }
  heard = Date.now(); var t = JSON.stringify(e.data); state = e.data; if (t !== last) { last = t; draw(); } tick();
});
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  var fwd = LANG.rtl ? 'ArrowLeft' : 'ArrowRight', bwd = LANG.rtl ? 'ArrowRight' : 'ArrowLeft';
  if (e.key === fwd || e.key === 'PageDown') { send({ move: 1 }); e.preventDefault(); } else if (e.key === bwd || e.key === 'PageUp') { send({ move: -1 }); e.preventDefault(); } else if (/^b$/i.test(e.key)) send({ black: 1 });
});
heard = Date.now(); send({ hello: 1 }); setInterval(function () { send({ hello: 1 }); tick(); }, 1000); tick();
})();
