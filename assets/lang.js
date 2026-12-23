/* Languages: English, French, Arabic. The pages are written in English; this file translates them while they are drawn.
   The texts are in lang-text.js. Code on the page is never translated. */
(function () {
'use strict';
var KEY = 'course-lang', NAMES = { en: 'English', fr: 'Français', ar: 'العربية' }, cur = null;
var q = /[?&]lang=(en|fr|ar)\b/.exec(location.search);
if (q) cur = q[1]; else { try { cur = localStorage.getItem(KEY); } catch (e) { /* private mode */ } }
if (!NAMES[cur]) cur = 'en';
function keep() { try { localStorage.setItem(KEY, cur); } catch (e) { /* the address keeps the language */ } }
keep();
var html = document.documentElement, IX = { fr: 0, ar: 1 }[cur], D = window.LANGTEXT || { exact: {}, patterns: [] }, own = Object.prototype.hasOwnProperty;
html.lang = cur; html.dir = cur === 'ar' ? 'rtl' : 'ltr';
var PAT = cur === 'en' ? [] : D.patterns.map(function (p) { return [new RegExp(p[0]), p[1 + IX]]; });

function look(s, depth) {
  if (own.call(D.exact, s)) return D.exact[s][IX];
  if (depth > 4) return null;
  for (var i = 0; i < PAT.length; i++) {
    var m = PAT[i][0].exec(s);
    if (m) return PAT[i][1].replace(/\$(T?)(\d)/g, function (_, t, n) { var g = m[n] || ''; return t ? tr(g, depth + 1) : g; });
  }
  return null;
}
function tr(s, depth) {
  if (cur === 'en' || !s) return s;
  var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), r = m[2] ? look(m[2], depth || 0) : null;
  return r === null ? s : m[1] + r + m[3];
}

/* Arabic: code inside a sentence, such as <h1>, => or input(), must keep its own direction, or the browser flips it */
var ISO = [String.fromCharCode(8294), String.fromCharCode(8297)];
function iso(s) {
  if (cur !== 'ar' || !s || s.indexOf(ISO[0]) >= 0) return s;
  return s.replace(/[^\p{Script=Arabic}،؛؟«»\n]+/gu, function (run, at) {
    var m = /^([\s.:!]*)([\s\S]*?)([\s.:!,]*)$/.exec(run), c = m[2], n = 0;
    if (!/[<>=()[\]{}]/.test(c) && !/^\d+(, ?\d+)+$/.test(c) || /^-*>$/.test(c) && (at === 0 || c !== '>')) return run;
    for (var i = 0; i < c.length; i++) { if (c[i] === '(') n++; else if (c[i] === ')' && --n < 0) return run; }
    return n ? run : m[1] + ISO[0] + c + ISO[1] + m[3];
  });
}

/* ---------- Translate the page while it changes ---------- */
var ATTR = ['aria-label', 'placeholder', 'title', 'alt', 'label'], seen = new WeakMap();
var CODE = 'code,textarea,.tracecode,.var,.calnote,script,style,[data-own]';
var LINE = /^(Line \d+: |> |\s*(Goal|Context|Limits|Plan first): )/;
function text(n) {
  var s = n.nodeValue, p = n.parentElement, r;
  if (!s.trim() || !p || seen.get(n) === s) return;
  var pre = p.closest('pre');
  if (pre) {
    r = own.call(D.exact, s) ? D.exact[s][IX] : s.split('\n').map(function (l) { return LINE.test(l) || own.call(D.exact, l) && l[0] === '(' || /^Stopped after/.test(l) ? tr(l) : l; }).join('\n');
    pre.classList.toggle('told', r !== s);
  } else if (p.closest(CODE)) { r = p.closest('.node') || p.closest('em') ? tr(s) : s; }
  else r = iso(tr(s));
  if (r !== s) n.nodeValue = r;
  seen.set(n, r);
}
function walk(n) {
  if (n.nodeType === 3) { text(n); return; }
  if (n.nodeType !== 1) return;
  if (!n.closest('[data-own]')) ATTR.forEach(function (a) { var v = n.getAttribute(a); if (v) { var r = tr(v); if (r !== v) n.setAttribute(a, r); } });
  for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (cur !== 'en') {
  new MutationObserver(function (l) { l.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.isConnected) walk(n); }); }); }).observe(html, { childList: true, subtree: true });
  var ask = window.confirm; window.confirm = function (s) { return ask.call(window, tr(s)); };
  walk(html);
}

/* ---------- The three buttons, and links that remember the language ---------- */
function address(url, l) { var i = url.indexOf('#'), h = i < 0 ? '' : url.slice(i), u = i < 0 ? url : url.slice(0, i); return u.split('?')[0] + '?lang=' + l + h; }
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
  var u = a.getAttribute('href'); if (/^[a-z]+:/i.test(u) || !/\.html([?#]|$)/.test(u)) return;
  a.setAttribute('href', address(u, cur));
}, true);
window.LANG = {
  now: cur, index: ['en', 'fr', 'ar'].indexOf(cur), rtl: cur === 'ar', tr: tr, iso: iso,
  /* For new texts: LANG.pick('English', 'Français', 'العربية') */
  pick: function (en, fr, ar) { return cur === 'fr' ? fr : cur === 'ar' ? ar : en; },
  buttons: function () {
    var n = document.createElement('nav'); n.className = 'langs'; n.setAttribute('data-own', ''); n.setAttribute('aria-label', 'Language / Langue / اللغة');
    Object.keys(NAMES).forEach(function (l) {
      var b = document.createElement('button'); b.type = 'button'; b.lang = l; b.textContent = NAMES[l]; b.setAttribute('aria-pressed', l === cur ? 'true' : 'false');
      b.addEventListener('click', function () { if (l === cur) return; cur = l; keep(); location.href = address(location.href, l); });
      n.appendChild(b);
    });
    return n;
  }
};
})();
