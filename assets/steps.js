/* Step by step: small guided exercises between watching and writing.
   The exercises are in blocks/<block>/steps.js. A text is [English, French, Arabic], and |code| inside it is shown as code.
   Kinds: choose (predict), fill (one blank), order (put the lines in order), code (change, repair or write, checked by running it). */
(function () {
'use strict';
var h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, T = LANG.pick;
var KIND = {
  choose: ['🔮', T('Predict', 'Prévois', 'توقّع')], fill: ['🧩', T('Fill in the blank', 'Complète', 'أكمل الفراغ')], order: ['🔀', T('Put the lines in order', 'Remets les lignes dans l\'ordre', 'رتّب الأسطر')],
  change: ['✏️', T('Change the program', 'Modifie le programme', 'غيّر البرنامج')], fix: ['🔧', T('Repair the program', 'Répare le programme', 'أصلح البرنامج')], write: ['🚀', T('Write it yourself', 'Écris-le toi-même', 'اكتبه بنفسك')]
};
function say(t) { return Array.isArray(t) ? t[LANG.index] : t; }
function rich(t) { return say(t).split('|').map(function (x, i) { return i % 2 ? h('code', { dir: 'ltr' }, x) : LANG.iso(x); }); }
function lines(t) { return t.split('\n').map(function (x) { return x.trim().replace(/\s+/g, ' '); }).filter(Boolean); }

/* list: the steps of the session. state: { id: 1 done alone, 2 done with help }. o: { n: session, save: fn, finish: fn } */
function open(box, list, state, o) {
  var stop = null, cur = null, alive = true;
  function all() { var r = []; list.forEach(function (s) { r.push(s); if (state[s.id] === 2 && s.more) r.push(s.more); }); return r; }
  function end() { if (stop) stop(); stop = null; }
  function firstOpen() { return all().filter(function (s) { return !state[s.id]; })[0] || null; }
  function dots() {
    var a = all(), todo = firstOpen();
    return h('ol', { class: 'dots', 'aria-label': T('Your steps', 'Tes étapes', 'خطواتك') }, a.map(function (s, i) {
      var d = state[s.id], can = d || s === todo;
      return h('li', {}, h('button', { type: 'button', class: (d ? 'd' + d : '') + (s === cur ? ' on' : ''), disabled: !can, 'aria-current': s === cur ? 'step' : null, 'aria-label': T('Step ', 'Étape ', 'الخطوة ') + (i + 1) + (d ? ': ' + T('done', 'faite', 'منجزة') : ''), onclick: function () { show(s); } }, d ? '✓' : String(i + 1)));
    }));
  }
  function finished() {
    end(); cur = null; clear(box); var a = all(), alone = a.filter(function (s) { return state[s.id] === 1; }).length;
    add(box, [dots(), h('div', { class: 'stepcard', tabindex: '-1' }, h('h2', {}, '🎉 ' + T('You did all the steps', 'Tu as fait toutes les étapes', 'أنجزت كل الخطوات')),
      h('p', { class: 'lead' }, T('Done alone: ', 'Faites sans aide : ', 'دون مساعدة: ') + alone + '/' + a.length + '. ' + (alone === a.length ? T('You are ready for a bigger program.', 'Tu es prêt pour un programme plus grand.', 'أنت مستعد لبرنامج أكبر.') : T('For the others you used help, and that is how we learn. Do them again tomorrow without hints.', 'Pour les autres, tu as eu de l\'aide : c\'est comme ça qu\'on apprend. Refais-les demain sans indice.', 'في البقية استعنت بمساعدة، وهكذا نتعلم. أعدها غدا دون تلميحات.'))),
      h('div', { class: 'controls' }, btn(T('Go to “Your turn”', 'Aller à « À toi »', 'انتقل إلى التمرين الحر'), o.finish), btn(T('Start the steps again', 'Recommencer les étapes', 'أعد الخطوات من البداية'), function () { list.forEach(function (s) { delete state[s.id]; if (s.more) delete state[s.more.id]; }); LAB.forget(o.n + '.step.'); o.save(); show(list[0]); }, 'ghost')))]);
  }
  function show(s) {
    end(); cur = s; clear(box);
    var wrong = 0, helped = false, solved = false, used = 0, k = KIND[s.kind], extra = !list.some(function (x) { return x === s; });
    var work = h('div', { class: 'work' }), msg = h('div', { class: 'why', 'aria-live': 'polite' }), hints = h('ol', { class: 'hintlist' }), after = h('div'), go = h('div', { class: 'controls' });
    var hb = s.hints ? btn('', hint, 'ghost') : null;
    function label() { if (hb) hb.textContent = used < s.hints.length ? '💡 ' + T('Hint ', 'Indice ', 'تلميح ') + (used + 1) + '/' + s.hints.length : T('Show a solution', 'Montrer une solution', 'أظهر حلا'); }
    function hint() {
      if (used < s.hints.length) { add(hints, h('li', {}, rich(s.hints[used]))); used++; label(); if (used === s.hints.length && !s.answer) hb.hidden = true; return; }
      helped = true; hb.hidden = true;
      add(hints, h('li', { class: 'sol' }, h('p', {}, T('Read it line by line and say what each line does. Then write it yourself and check.', 'Lis-la ligne par ligne et dis ce que fait chaque ligne. Puis écris-la toi-même et vérifie.', 'اقرأه سطرا سطرا وقل ماذا يفعل كل سطر. ثم اكتبه بنفسك وتحقق.')), h('pre', { class: 'screen', text: s.answer })));
    }
    function no(why, free) { if (!free) wrong++; msg.className = 'why bad'; clear(msg); add(msg, [h('b', {}, T('Not yet. ', 'Pas encore. ', 'ليس بعد. ')), h('span', {}, why)]); if (wrong === 2 && hb && !used) add(msg, h('p', {}, T('Would a hint help?', 'Un indice peut t\'aider ?', 'هل تريد تلميحا؟'))); }
    function yes(run) {
      if (solved) return; solved = true; if (hb) hb.hidden = true;
      var mark = helped || wrong >= (s.kind === 'choose' ? 1 : 2) ? 2 : 1; if (!state[s.id]) state[s.id] = mark; o.save();
      msg.className = 'why good'; clear(msg); add(msg, [h('b', {}, T('Yes! ', 'Oui ! ', 'نعم! ')), h('span', {}, rich(s.yes))]);
      if (state[s.id] === 2 && s.more && !state[s.more.id]) add(msg, h('p', {}, T('One more like this one, to be sure.', 'Encore un du même genre, pour être sûr.', 'تمرين آخر مشابه للتأكد.')));
      if (run) { add(after, h('p', { class: 'caption' }, T('Now run it, then change something and run it again:', 'Maintenant lance-le, puis change quelque chose et relance :', 'الآن شغّله، ثم غيّر شيئا وشغّله من جديد:'))); stop = LAB.open(after, { kind: 'py', code: run, key: o.n + '.step.' + s.id }); }
      var nx = firstOpen(), b = btn(nx ? T('Next step', 'Étape suivante', 'الخطوة التالية') : T('Finish', 'Terminer', 'إنهاء'), function () { if (nx) show(nx); else finished(); });
      add(clear(go), b); box.replaceChild(dots(), box.firstChild); if (!run) b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
    }
    var kinds = {
      choose: function () {
        add(work, [h('pre', { class: 'screen big', text: s.code }), h('div', { class: 'opts' }, UI.shuffle(s.options, s.code.length).map(function (x) {
          var b = btn('', function () { if (solved) return; if (x[1] === true) { b.classList.add('right'); yes(s.code); } else { b.classList.add('wrong'); b.disabled = true; no(rich(x[1])); } }, 'opt'); add(b, h('span', {}, rich(x[0]))); return b;
        }))]);
      },
      fill: function () {
        var p = s.code.split('____'), f = h('input', { class: 'blank', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', size: 10, 'aria-label': T('The missing word', 'Le mot qui manque', 'الكلمة الناقصة'), onkeydown: function (e) { if (e.key === 'Enter') test(); } });
        function test() { if (solved) return; var v = f.value.trim(); if (v === s.word) { f.disabled = true; yes(p[0] + v + p[1]); } else if (!v) no(T('The blank is still empty.', 'Le trou est encore vide.', 'الفراغ ما زال خاليا.'), true); else no(rich((s.wrong.filter(function (w) { return w[0].test(v); })[0] || [0, s.other])[1])); }
        add(work, h('pre', { class: 'screen big' }, p[0], f, p[1])); add(go, btn(T('Check', 'Vérifier', 'تحقق'), test));
      },
      order: function () {
        var got = [], pool = UI.shuffle(s.lines.map(function (_, i) { return i; }), 5), a = h('ol', { class: 'lines mine', 'aria-label': T('Your program', 'Ton programme', 'برنامجك') }), b = h('ul', { class: 'lines', 'aria-label': T('Lines to use', 'Lignes à utiliser', 'الأسطر المتاحة') });
        function one(i, from, to) { return h('li', {}, h('button', { type: 'button', dir: 'ltr', onclick: function () { if (solved) return; from.splice(from.indexOf(i), 1); to.push(i); paint(); } }, s.lines[i])); }
        function paint() { add(clear(a), got.length ? got.map(function (i) { return one(i, got, pool); }) : h('li', { class: 'empty' }, T('Click the line that comes first.', 'Clique sur la première ligne.', 'انقر على السطر الأول.'))); add(clear(b), pool.map(function (i) { return one(i, pool, got); })); }
        function test() {
          if (solved) return; if (pool.length) { no(T('Use all the lines first.', 'Utilise d\'abord toutes les lignes.', 'استعمل كل الأسطر أولا.'), true); return; }
          for (var k = 0; k < got.length; k++) if (got[k] !== k) { var n = s.needs[got[k]]; no(rich(n && got.indexOf(n[0]) > k ? n[1] : s.other)); return; }
          yes(s.lines.join('\n'));
        }
        paint(); add(work, [h('div', { class: 'split' }, h('div', {}, a, b), h('div', {}, h('b', {}, T('The screen must show', 'L\'écran doit montrer', 'يجب أن تعرض الشاشة')), h('pre', { class: 'screen', text: s.screen })))]); add(go, btn(T('Check', 'Vérifier', 'تحقق'), test));
      },
      code: function () {
        stop = LAB.open(work, { kind: 'py', code: s.code || '', key: o.n + '.step.' + s.id, rows: s.rows || 7 });
        var b = btn(T('Check my program', 'Vérifier mon programme', 'تحقق من برنامجي'), function () {
          var code = work.querySelector('textarea').value; if (solved) return; if (!code.trim()) { no(T('There is no program yet. Start with one line, then run it.', 'Il n\'y a pas encore de programme. Commence par une ligne, puis lance-la.', 'لا يوجد برنامج بعد. ابدأ بسطر واحد ثم شغّله.'), true); return; }
          stop(); b.disabled = true;
          /* Run it once for each set of answers, one after the other */
          var rs = [], p = Promise.resolve(); (s.runs || [[]]).forEach(function (a) { p = p.then(function () { return rs.length && rs[rs.length - 1].err ? null : LAB.test(code, a).then(function (r) { rs.push(r); }); }); });
          p.then(function () {
            if (!alive || cur !== s) return; b.disabled = false; var last = rs[rs.length - 1];
            if (last.err) { var e = LAB.explain(last.err); no([e.line ? T('Line ', 'Ligne ', 'السطر ') + e.line + '. ' : '', LANG.iso(e.text)]); return; }
            var why = s.check(rs.map(function (r) { return { lines: lines(r.out), asked: r.asked, given: r.given }; }), code); if (why) no(rich(why)); else yes();
          }, function () { b.disabled = false; no(T('Python did not start. Reload the page.', 'Python n\'a pas démarré. Recharge la page.', 'لم يبدأ Python. أعد تحميل الصفحة.')); });
        }); add(go, b);
      }
    };
    label(); (kinds[s.kind] || kinds.code)();
    if (hb) add(go, hb);
    var card = h('div', { class: 'stepcard', tabindex: '-1' }, h('p', { class: 'meta' }, k[0] + ' ' + k[1] + (extra ? ' · ' + T('extra practice', 'entraînement en plus', 'تمرين إضافي') : '')), s.idea ? h('p', { class: 'newidea' }, h('b', {}, T('New idea: ', 'Nouvelle idée : ', 'فكرة جديدة: ')), rich(s.idea)) : null, s.story ? h('p', { class: 'lead' }, rich(s.story)) : null, h('h2', {}, rich(s.task)), work, msg, hints, after, go);
    add(box, [dots(), card]); card.focus({ preventScroll: true });
  }
  box.setAttribute('data-own', ''); var f = firstOpen(); if (f) show(f); else finished();
  return function () { alive = false; end(); };
}
window.STEPPER = { open: open };
})();
