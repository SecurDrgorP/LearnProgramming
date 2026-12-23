/* 3D models: turn, zoom, take apart, click a part to read its definition and role. Uses three.js (assets/three). */
(function () {
'use strict';
if (window.THREE && THREE.ColorManagement) { THREE.ColorManagement.enabled = true; THREE.ColorManagement.legacyMode = false; }
var h = UI.h, add = UI.add, clear = UI.clear, btn = UI.btn, X = window.LANG ? LANG.index : 0, RTL = window.LANG && LANG.rtl;
var W = {
  hint: ['Drag to turn. Scroll or pinch to zoom. Click a part to learn about it.', 'Glisse pour tourner. Molette ou deux doigts pour zoomer. Clique sur une pièce pour la découvrir.', 'اسحب للتدوير. استعمل العجلة أو إصبعين للتكبير. انقر على جزء لتتعرف عليه.'],
  what: ['What is it?', 'Qu’est-ce que c’est ?', 'ما هو؟'], role: ['What is its role?', 'Quel est son rôle ?', 'ما دوره؟'],
  apart: ['Take apart', 'Démonter', 'تفكيك'], names: ['Names', 'Noms', 'الأسماء'], xray: ['See through', 'Transparence', 'شفافية'], spin: ['Turn by itself', 'Rotation auto', 'دوران تلقائي'],
  on: ['Switch on', 'Allumer', 'تشغيل'], off: ['Switch off', 'Éteindre', 'إطفاء'], reset: ['Start view', 'Vue de départ', 'العرض الأول'],
  game: ['Game: find the part', 'Jeu : trouve la pièce', 'لعبة: ابحث عن الجزء'], stop: ['Stop the game', 'Arrêter le jeu', 'إيقاف اللعبة'],
  find: ['Find: ', 'Trouve : ', 'ابحث عن: '], yes: ['Correct! ', 'Bravo ! ', 'أحسنت! '], no: ['No, this is: ', 'Non, ceci est : ', 'لا، هذا هو: '], score: ['Score: ', 'Score : ', 'النتيجة: '],
  next: ['Next part', 'Pièce suivante', 'الجزء التالي'], prev: ['Previous part', 'Pièce précédente', 'الجزء السابق'], parts: ['All the parts', 'Toutes les pièces', 'كل الأجزاء'],
  zin: ['Zoom in', 'Zoom avant', 'تكبير'], zout: ['Zoom out', 'Zoom arrière', 'تصغير'], left: ['Turn left', 'Tourner à gauche', 'تدوير لليسار'], right: ['Turn right', 'Tourner à droite', 'تدوير لليمين'],
  star: ['★ = in this session', '★ = dans cette séance', '★ = في هذه الحصة'],
  none: ['This browser cannot show 3D here. You can still read about each part in the list.', 'Ce navigateur ne peut pas afficher la 3D ici. Tu peux quand même lire la fiche de chaque pièce dans la liste.', 'لا يستطيع هذا المتصفح عرض ثلاثي الأبعاد هنا. يمكنك مع ذلك قراءة شرح كل جزء في القائمة.']
};
function w(k) { return W[k][X]; }

/* ---------- Building blocks for the models ---------- */
function Kit(group, live) { this.g = group; this.live = live; }
Kit.prototype = {
  mat: function (c, o) { o = o || {}; return new THREE.MeshStandardMaterial({ color: c, roughness: o.m ? 0.35 : 0.65, metalness: o.m ? 0.6 : 0.05, transparent: o.o != null, opacity: o.o == null ? 1 : o.o, emissive: o.e || 0, side: o.two ? THREE.DoubleSide : THREE.FrontSide }); },
  put: function (geo, c, x, y, z, o) {
    var m = new THREE.Mesh(geo, c.isMaterial ? c : this.mat(c, o)); o = o || {};
    m.position.set(x || 0, y || 0, z || 0); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    m.castShadow = o.o == null; m.receiveShadow = true; this.g.add(m); return m;
  },
  box: function (a, b, d, c, x, y, z, o) {
    var s = Math.min(a, b, d), e = s < 0.1 ? 0 : Math.min(0.06, s * 0.2), geo;
    if (!e) geo = new THREE.BoxGeometry(a, b, d);
    else {
      var p = a / 2 - e, r = b / 2 - e, sh = new THREE.Shape(); sh.moveTo(-p, -r); sh.lineTo(p, -r); sh.lineTo(p, r); sh.lineTo(-p, r); sh.closePath();
      geo = new THREE.ExtrudeGeometry(sh, { depth: d - 2 * e, bevelEnabled: true, bevelSize: e, bevelThickness: e, bevelSegments: 2 }); geo.translate(0, 0, -(d - 2 * e) / 2);
    }
    return this.put(geo, c, x, y, z, o);
  },
  cyl: function (r, t, c, x, y, z, o) { o = o || {}; if (o.ax === 'x') o.rz = Math.PI / 2; if (o.ax === 'z') o.rx = Math.PI / 2; return this.put(new THREE.CylinderGeometry(o.r2 == null ? r : o.r2, r, t, o.seg || 36, 1, !!o.open), c, x, y, z, o); },
  ball: function (r, c, x, y, z, o) { return this.put(new THREE.SphereGeometry(r, 28, 20), c, x, y, z, o); },
  ring: function (R, r, c, x, y, z, o) { o = o || {}; return this.put(new THREE.TorusGeometry(R, r, 14, 48, o.arc || Math.PI * 2), c, x, y, z, o); },
  tube: function (pts, r, c, o) { return this.put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); })), 40, r, 8), c, 0, 0, 0, o); },
  /* a picture with text, for labels, screens and paper */
  txt: function (s, a, b, x, y, z, o) {
    o = o || {}; var cv = document.createElement('canvas'), k = 256 / Math.max(a, b) * 2; cv.width = Math.round(a * k); cv.height = Math.round(b * k);
    var g = cv.getContext('2d'), ls = s.split('\n'), f = cv.height / (ls.length + 0.5) * 0.82;
    if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, cv.width, cv.height); }
    g.font = (o.mono ? '600 ' : '700 ') + '100px ' + (o.mono ? 'Consolas,"DejaVu Sans Mono",monospace' : '"Segoe UI",Arial,"Noto Color Emoji",sans-serif');
    var wide = Math.max.apply(null, ls.map(function (l) { return g.measureText(l).width; })) || 1; f = Math.min(f, cv.width * 0.9 / wide * 100);
    g.font = g.font.replace('100px', f + 'px'); g.fillStyle = o.fg || '#fff'; g.textBaseline = 'middle'; g.textAlign = o.left ? 'left' : 'center';
    ls.forEach(function (l, i) { g.fillText(l, o.left ? cv.width * 0.06 : cv.width / 2, cv.height / 2 + (i - (ls.length - 1) / 2) * f * 1.22); });
    var t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
    var m = this.put(new THREE.PlaneGeometry(a, b), new THREE.MeshBasicMaterial({ map: t, transparent: !o.bg, side: o.two ? THREE.DoubleSide : THREE.FrontSide }), x, y, z, o); m.castShadow = false; m.receiveShadow = false;
    if (o.lit) this.live.push({ lit: m }); return m;
  },
  fan: function (r, x, y, z, ax, c) {
    var f = new THREE.Group(), k = new Kit(f, this.live), i, b; k.ring(r, r * 0.09, 0x2b3448, 0, 0, 0); k.cyl(r * 0.26, 0.1, c || 0x3f7fe8, 0, 0, 0, { ax: 'z' });
    var s = new THREE.Group(), q = new Kit(s, this.live);
    for (i = 0; i < 7; i++) { b = q.box(r * 0.34, r * 0.66, 0.03, 0x8fa3c4, 0, 0, 0, { ry: 0.5 }); b.geometry.translate(0, r * 0.56, 0); b.rotation.order = 'ZYX'; b.rotation.z = i * Math.PI * 2 / 7; }
    f.add(s); f.position.set(x, y, z); if (ax === 'x') f.rotation.y = Math.PI / 2; if (ax === 'y') f.rotation.x = Math.PI / 2; this.g.add(f); this.live.push({ spin: s }); return f;
  },
  sheet: function (s, c, o) { o = o || {}; this.box(1.7, 2, 0.08, c || 0xffffff, 0, 1.15, 0); this.txt(s, 1.55, 1.85, 0, 1.15, 0.05, { fg: o.fg || '#1d2b45', mono: 1, left: 1 }); },
  person: function (c, x, z, s) { s = s || 1; this.cyl(0.36 * s, 0.95 * s, c, x || 0, 0.5 * s, z || 0, { r2: 0.2 * s }); this.ball(0.27 * s, 0xf0c29a, x || 0, 1.22 * s, z || 0); },
  gear: function (r, c, x, y, z) { this.cyl(r, 0.24, c, x, y, z, { ax: 'z', m: 1 }); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; this.box(r * 0.36, r * 0.36, 0.22, c, x + Math.cos(a) * r * 1.05, y + Math.sin(a) * r * 1.05, z, { rz: a, m: 1 }); } this.cyl(r * 0.35, 0.27, 0x1d2b45, x, y, z, { ax: 'z' }); },
  screen: function (s, bg, fg) { this.box(2, 1.35, 0.12, 0x1d2b45, 0, 1.25, 0); this.txt(s, 1.84, 1.18, 0, 1.25, 0.07, { bg: bg || '#101828', fg: fg || '#9fe0c3', mono: 1, left: 1 }); this.cyl(0.09, 0.5, 0x5b6472, 0, 0.4, -0.05); this.cyl(0.5, 0.08, 0x5b6472, 0, 0.12, -0.05); }
};

/* Where the parts stand when a model has no plan of its own: two rows, joined by arrows if the order matters */
function place(sc) {
  var n = sc.parts.length, top = Math.ceil(n / 2);
  sc.parts.forEach(function (p, i) {
    if (p.at) return; var back = i < top, c = back ? i : i - top, m = back ? top : n - top;
    if (!back && sc.path) c = m - 1 - c;
    p.pos = [(c - (m - 1) / 2) * 2.9 * (RTL ? -1 : 1), 0, back ? -1.9 : 1.9];
  });
}

window.scene3d = function (box, sc) {
  var parts = sc.parts, sel = -1, game = null, msg = h('p', { class: 'caption', 'aria-live': 'polite' }), info = h('div', { class: 's3info', 'aria-live': 'polite' }), list = h('div', { class: 's3list' });
  var view = h('div', { class: 's3view' }), tags = h('div', { class: 's3tags', 'aria-hidden': 'true' }), api = null;
  place(sc);
  var chips = parts.map(function (p, i) { return h('button', { type: 'button', class: 's3chip', onclick: function () { choose(i, true); } }, p.name[X]); });
  var root = h('div', { class: 's3', 'data-own': '' }); root.style.setProperty('--s3', sc.color);
  function card() {
    clear(info);
    if (sel < 0) { add(info, [h('h2', {}, sc.title[X]), h('p', {}, sc.intro[X])]); return; }
    var p = parts[sel];
    add(info, [h('p', { class: 'meta' }, (sel + 1) + ' / ' + parts.length), h('h2', {}, p.name[X]), h('h3', {}, w('what')), h('p', {}, p.def[X]), h('h3', {}, w('role')), h('p', {}, p.role[X])]);
  }
  function choose(i, focus) {
    if (game && i >= 0) { answer(i); return; }
    sel = i; chips.forEach(function (c, k) { c.classList.toggle('on', k === i); c.setAttribute('aria-pressed', k === i ? 'true' : 'false'); }); card(); if (api) api.select(i, focus);
  }
  function step(d) { choose((sel + d + (sel < 0 && d < 0 ? 1 : 0) + parts.length) % parts.length, true); }
  function ask() { var i; do i = Math.floor(Math.random() * parts.length); while (parts.length > 1 && i === game.goal); game.goal = i; game.wait = false; }
  function tell(t) { msg.textContent = t + w('find') + parts[game.goal].name[X] + '   (' + w('score') + game.ok + ' / ' + game.n + ')'; }
  function answer(i) {
    if (game.wait) return; game.n++; var good = i === game.goal; if (good) game.ok++;
    if (api) api.flash(i, good);
    if (good) { game.wait = true; msg.textContent = w('yes') + parts[i].name[X] + ' (' + w('score') + game.ok + ' / ' + game.n + ')'; sel = i; card(); game.t = setTimeout(function () { ask(); tell(''); }, 2200); }
    else tell(w('no') + parts[i].name[X] + '. ');
  }
  function play() {
    if (game) { clearTimeout(game.t); game = null; msg.textContent = w('hint'); } else { choose(-1); game = { ok: 0, n: 0, goal: -1 }; ask(); tell(''); }
    gb.textContent = w(game ? 'stop' : 'game'); root.classList.toggle('playing', !!game); if (api) api.reset(true); if (!game) choose(-1);
  }
  function check(label, on, fn) { var c = h('input', { type: 'checkbox', checked: on, onchange: function () { fn(c.checked); } }); return h('label', { class: 'check s3check' }, c, label); }
  function icon(sign, label, fn) { return h('button', { type: 'button', class: 's3btn', 'aria-label': label, title: label, onclick: fn }, sign); }
  var gb = btn(w('game'), play), bar = h('div', { class: 'controls' });
  add(root, [h('div', { class: 's3main' }, view, h('div', { class: 's3side' }, info, h('div', { class: 'controls s3step' }, btn(RTL ? '→' : '←', function () { step(-1); }, 'ghost small'), btn(w('next') + (RTL ? ' ←' : ' →'), function () { step(1); }, 'small')))), msg, bar, h('details', { class: 's3all', open: true }, h('summary', {}, w('parts')), list)]);
  root.querySelector('.s3step .btn').setAttribute('aria-label', w('prev'));
  add(list, chips); add(box, root); msg.textContent = w('hint'); card();
  chips.forEach(function (c, i) { if (sc.session && (parts[i].s || []).indexOf(sc.session) >= 0) { c.classList.add('now'); c.appendChild(document.createTextNode(' ★')); } });
  if (root.querySelector('.s3chip.now')) add(list, h('p', { class: 'meta', style: 'width:100%' }, w('star')));
  try { api = stage3(); } catch (e) { if (window.console) console.warn(e); api = null; }
  if (!api) { view.classList.add('no3d'); clear(view); add(view, h('p', {}, w('none'))); msg.textContent = ''; return function () {}; }
  if (sc.apart) { var r = h('input', { type: 'range', min: 0, max: 100, value: 0, oninput: function () { api.apart(r.value / 100); } }); add(bar, h('label', { class: 'field' }, w('apart'), r)); }
  if (sc.power) { var on = false, pb = btn(w('on'), function () { on = !on; pb.textContent = w(on ? 'off' : 'on'); api.power(on); }); add(bar, pb); }
  add(bar, [check(w('names'), !!sc.names, api.names), check(w('xray'), true, api.xray), check(w('spin'), false, api.auto), btn(w('reset'), function () { if (!game) choose(-1); api.reset(); if (r) r.value = 0; }, 'ghost'), gb]);
  return function () { if (game) clearTimeout(game.t); api.end(); };

  function stage3() {
    if (!window.THREE) return null;
    var R = new THREE.WebGLRenderer({ antialias: true, alpha: true }), cv = R.domElement; R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.outputEncoding = THREE.sRGBEncoding; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
    add(view, [cv, tags, h('div', { class: 's3zoom' }, icon('+', w('zin'), function () { zoom(0.8); }), icon('−', w('zout'), function () { zoom(1.25); }), icon('↺', w('left'), function () { want.t -= 0.5; wake(); }), icon('↻', w('right'), function () { want.t += 0.5; wake(); }))]);
    var S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.1, 200), live = [], groups = [], S0 = sc.view, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    S.add(new THREE.HemisphereLight(0xffffff, 0x9aa7bd, 0.95)); var sun = new THREE.DirectionalLight(0xffffff, 1.15); sun.position.set(7, 14, 11); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    var a = 13; sun.shadow.camera.left = sun.shadow.camera.bottom = -a; sun.shadow.camera.right = sun.shadow.camera.top = a; sun.shadow.camera.far = 50; S.add(sun); var fill = new THREE.DirectionalLight(0xbcd0ff, 0.3); fill.position.set(-8, 4, 6); S.add(fill);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.position.y = sc.floor || 0; floor.receiveShadow = true; S.add(floor);
    parts.forEach(function (p, i) {
      var g = new THREE.Group(), k = new Kit(g, live), at = p.at || p.pos;
      if (!p.at) { k.cyl(1.25, 0.12, sc.color, 0, -0.06, 0, { r2: 1.18 }); }
      p.make(k); g.position.set(at[0], at[1] + (p.at ? 0 : 0.12), at[2]); g.traverse(function (m) { if (m.isMesh) { m.userData.i = i; m.userData.o = m.material.opacity; m.userData.tr = m.material.transparent; m.userData.cs = m.castShadow; } });
      S.add(g); g.updateMatrixWorld(true); var b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3());
      groups.push({ g: g, home: g.position.clone(), ex: new THREE.Vector3().fromArray(p.ex || [0, 0, 0]), mid: c.clone().sub(g.position), size: b.getSize(new THREE.Vector3()).length(), top: b.max.y - g.position.y });
    });
    if (sc.path) for (var i = 0; i < parts.length - 1; i++) arrow(groups[i].home, groups[i + 1].home);
    function arrow(p, q) {
      var d = q.clone().sub(p), len = d.length(); d.normalize(); var from = p.clone().addScaledVector(d, 1.3), L = len - 2.75, m = new THREE.MeshStandardMaterial({ color: 0xf2a93b });
      if (L < 0.12) L = 0.12; var c = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.34, 20), m); c.position.copy(from).addScaledVector(d, L); c.position.y = 0.14; c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); S.add(c);
      if (L > 0.3) { var b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, L, 12), m); b.position.copy(from).addScaledVector(d, L / 2); b.position.y = 0.14; b.quaternion.copy(c.quaternion); S.add(b); }
    }
    var labs = parts.map(function (p, i) { var e = h('button', { type: 'button', tabindex: '-1', dir: RTL ? 'rtl' : 'ltr', onclick: function () { choose(i, true); } }, p.name[X]); add(tags, e); return e; });

    var now = { t: S0.t, p: S0.p, r: S0.r, x: S0.at[0], y: S0.at[1], z: S0.at[2], e: 0 }, want = Object.assign({}, now), chosen = -1, xray = true, auto = false, power = false, names = !!sc.names, glow = null, raf = 0, last = 0, fit = 1, dead = false, bits = Object.keys(now);
    function wake() { if (!raf && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function size() { var W1 = view.clientWidth, H1 = view.clientHeight; if (!W1 || !H1) return; R.setSize(W1, H1, false); cam.aspect = W1 / H1; fit = Math.max(1, 1.75 / cam.aspect); cam.updateProjectionMatrix(); wake(); }
    function zoom(f) { want.r = Math.max(2.2, Math.min(S0.r * 2, want.r * f)); wake(); }
    var v = new THREE.Vector3();
    function frame(time) {
      raf = 0; if (dead) return; var dt = Math.min(0.05, (time - last) / 1000 || 0.016), move = false; last = time;
      if (auto && !hold.size) { want.t += dt * 0.35; move = true; }
      bits.forEach(function (k) { var d = want[k] - now[k]; if (Math.abs(d) > 0.0008) { now[k] += still ? d : d * Math.min(1, dt * 9); move = true; } else now[k] = want[k]; });
      if (power && !still) { live.forEach(function (l) { if (l.spin) l.spin.rotation.z -= dt * 9; }); move = true; }
      groups.forEach(function (g) { g.g.position.copy(g.home).addScaledVector(g.ex, now.e); });
      var r = now.r * fit; cam.position.set(now.x + r * Math.sin(now.p) * Math.sin(now.t), now.y + r * Math.cos(now.p), now.z + r * Math.sin(now.p) * Math.cos(now.t)); cam.lookAt(now.x, now.y, now.z);
      R.render(S, cam); label(); if (move) raf = requestAnimationFrame(frame);
    }
    /* names: the nearest ones win when two would overlap */
    function label() {
      var W1 = view.clientWidth, H1 = view.clientHeight, used = [], o = [];
      groups.forEach(function (g, i) { v.copy(g.g.position).add(g.mid); v.y = g.g.position.y + g.top + 0.12; var d = v.distanceTo(cam.position); v.project(cam); o.push({ i: i, d: i === chosen ? -1 : d, x: (v.x + 1) / 2 * W1, y: (1 - v.y) / 2 * H1, ok: v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1.05 }); });
      o.sort(function (a, b) { return a.d - b.d; }).forEach(function (q) {
        var e = labs[q.i], show = q.ok && !game && (q.i === chosen || (names && chosen < 0));
        if (show) { var hw = (e._w = e._w || e.offsetWidth || 90) / 2 + 3; q.x = Math.max(hw, Math.min(W1 - hw, q.x)); q.y = Math.max(30, q.y); show = !used.some(function (u) { return Math.abs(u.x - q.x) < u.w + hw && Math.abs(u.y - q.y) < 27; }); if (show) used.push({ x: q.x, y: q.y, w: hw }); }
        e.style.visibility = show ? 'visible' : 'hidden'; if (show) e.style.transform = 'translate(-50%,-100%) translate(' + q.x.toFixed(1) + 'px,' + q.y.toFixed(1) + 'px)'; e.classList.toggle('on', q.i === chosen);
      });
    }
    function paint() {
      groups.forEach(function (g, i) {
        var ghost = chosen >= 0 && xray && i !== chosen, col = glow && glow.i === i ? (glow.ok ? 0x1b9f5a : 0xc2413b) : i === chosen ? sc.color : 0;
        g.g.traverse(function (m) {
          if (!m.isMesh) return; var k = m.material; if (ghost !== !!m.userData.g) { k.transparent = ghost || m.userData.tr; k.depthWrite = !ghost && !(m.userData.o < 1); k.needsUpdate = true; m.userData.g = ghost; } k.opacity = ghost ? m.userData.o * 0.16 : m.userData.o; m.castShadow = m.userData.cs && !ghost;
          if (k.emissive) { k.emissive.set(col); k.emissiveIntensity = col ? (i === chosen ? 0.18 : 0.45) : 1; }
        });
      });
      live.forEach(function (l) { if (l.lit) l.lit.visible = power; }); wake();
    }

    /* mouse and fingers */
    var hold = new Map(), far = 0, pinch = 0, ray = new THREE.Raycaster();
    function at(e) { var b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top, w: b.width, h: b.height }; }
    function hit(e) { var p = at(e); ray.setFromCamera(new THREE.Vector2(p.x / p.w * 2 - 1, 1 - p.y / p.h * 2), cam); var l = ray.intersectObjects(groups.map(function (g) { return g.g; }), true), f = null; l.some(function (x) { if (x.object.visible && !parts[x.object.userData.i].glass) { f = x; return true; } }); return f ? f.object.userData.i : l.length ? l[0].object.userData.i : -1; }
    function spread() { var p = Array.from(hold.values()); return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); }
    cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); if (!hold.size) far = 0; hold.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (hold.size === 2) { pinch = spread(); far = 99; } });
    cv.addEventListener('pointermove', function (e) {
      var o = hold.get(e.pointerId); if (!o) { if (e.pointerType === 'mouse') cv.style.cursor = hit(e) >= 0 ? 'pointer' : 'grab'; return; }
      var dx = e.clientX - o.x, dy = e.clientY - o.y; o.x = e.clientX; o.y = e.clientY; far += Math.abs(dx) + Math.abs(dy);
      if (hold.size === 2) { var s = spread(); if (pinch) zoom(pinch / s); pinch = s; return; }
      if (e.buttons === 2 || e.shiftKey) { var k = now.r / 700; want.x -= Math.cos(now.t) * dx * k; want.z += Math.sin(now.t) * dx * k; want.y = Math.max(-1, Math.min(8, want.y + dy * k)); }
      else { want.t -= dx * 0.008; want.p = Math.max(0.15, Math.min(sc.floor < 0 ? 2 : 1.52, want.p - dy * 0.006)); }
      wake();
    });
    function up(e) { if (!hold.delete(e.pointerId)) return; if (e.type === 'pointerup' && far < 8) { var i = hit(e); if (game) { if (i >= 0) answer(i); } else choose(i, false); } }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('wheel', function (e) { e.preventDefault(); zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaMode ? e.deltaY * 20 : e.deltaY)) * 0.0022)); }, { passive: false });
    var ro = new ResizeObserver(size); ro.observe(view); size(); paint();
    function home() { want.t = now.t + Math.atan2(Math.sin(S0.t - now.t), Math.cos(S0.t - now.t)); want.p = S0.p; want.r = S0.r; want.x = S0.at[0]; want.y = S0.at[1]; want.z = S0.at[2]; }
    var ft = 0;
    return {
      select: function (i, focus) {
        chosen = i; glow = null;
        if (i >= 0 && focus) { var g = groups[i]; want.x = g.home.x + g.ex.x * want.e + g.mid.x; want.y = g.home.y + g.ex.y * want.e + g.mid.y; want.z = g.home.z + g.ex.z * want.e + g.mid.z; want.r = Math.max(4, Math.min(S0.r, g.size * 1.9 + 0.8)); }
        paint();
      },
      flash: function (i, ok) { glow = { i: i, ok: ok }; paint(); clearTimeout(ft); ft = setTimeout(function () { glow = null; if (!dead) paint(); }, 1500); },
      apart: function (e) { want.e = e; if (chosen < 0) want.r = S0.r * (1 + 0.3 * e); wake(); },
      names: function (o) { names = o; wake(); }, xray: function (o) { xray = o; paint(); }, auto: function (o) { auto = o; wake(); }, power: function (o) { power = o; paint(); },
      reset: function (keep) { home(); if (!keep) want.e = 0; wake(); },
      end: function () { dead = true; clearTimeout(ft); cancelAnimationFrame(raf); ro.disconnect(); S.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); R.dispose(); R.forceContextLoss(); }
    };
  }
};
window.SCENES = {};
/* one part: name, definition, role (each in English, French, Arabic), the model, and for special models a place and a direction to move apart */
window.PART = function (name, def, role, make, at, ex, more) { return Object.assign({ name: name, def: def, role: role, make: make, at: at, ex: ex }, more || {}); };
})();
