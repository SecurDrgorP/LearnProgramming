(function () { 'use strict';
var PI = Math.PI;
/* small helpers shared by several parts */
function arrow(k, c, x, y, z, L, a, r) { r = r || 0.06; k.cyl(r, L, c, x, y, z, { rz: a - PI / 2 }); k.cyl(r * 2.6, r * 5, c, x + Math.cos(a) * (L / 2 + r * 2), y + Math.sin(a) * (L / 2 + r * 2), z, { r2: 0, rz: a - PI / 2 }); }
function loop(k, c, x, y, z, R, r) { k.ring(R, r, c, x, y, z, { arc: PI * 1.55, rz: 0.4 }); var a = PI * 1.55 + 0.4; k.cyl(r * 2.6, r * 5, c, x + Math.cos(a) * R - Math.sin(a) * r * 2, y + Math.sin(a) * R + Math.cos(a) * r * 2, z, { r2: 0, rz: a }); }
function house(k, x, y, z, s, wall, roof) {
  k.box(1.1 * s, 0.8 * s, 0.9 * s, wall, x, y + 0.4 * s, z); k.cyl(0.92 * s, 0.55 * s, roof, x, y + 1.07 * s, z, { r2: 0, seg: 4, ry: PI / 4 });
  k.box(0.26 * s, 0.48 * s, 0.05, 0x7a4a24, x, y + 0.25 * s, z + 0.46 * s); [-0.35, 0.35].forEach(function (d) { k.box(0.22 * s, 0.22 * s, 0.05, 0xbfe3ff, x + d * s, y + 0.5 * s, z + 0.46 * s); });
}
/* a tilted or moved group with the same drawing tools */
function sub(k, x, y, z, rx, ry, rz) { var g = new THREE.Group(), q = Object.create(Object.getPrototypeOf(k)); q.g = g; q.live = k.live; g.position.set(x, y, z); g.rotation.set(rx || 0, ry || 0, rz || 0); k.g.add(g); return q; }

/* a rocket: body, nose, fins, window */
function rocket(k, x, y, z, s) {
  k.cyl(0.3 * s, 1.0 * s, 0xf4f6fa, x, y + 0.6 * s, z, { r2: 0.26 * s }); k.cyl(0.26 * s, 0.45 * s, 0xc2413b, x, y + 1.32 * s, z, { r2: 0 }); k.cyl(0.31 * s, 0.1 * s, 0xc2413b, x, y + 0.2 * s, z); k.cyl(0.2 * s, 0.14 * s, 0x3b465c, x, y + 0.04 * s, z, { r2: 0.14 * s });
  k.cyl(0.13 * s, 0.06, 0x3b465c, x, y + 0.8 * s, z + 0.27 * s, { ax: 'z' }); k.cyl(0.09 * s, 0.08, 0x7fd0ff, x, y + 0.8 * s, z + 0.27 * s, { ax: 'z' });
  [0, 1, 2].forEach(function (i) { var a = PI / 6 + i * PI * 2 / 3; k.box(0.3 * s, 0.4 * s, 0.06, 0xc2413b, x + Math.cos(a) * 0.4 * s, y + 0.2 * s, z + Math.sin(a) * 0.4 * s, { ry: -a }); });
}
window.SCENE3D = {
  title: ['The road to the launch', 'La route vers le lancement', 'الطريق إلى الإطلاق'],
  intro: ['Your project is a rocket. Follow the arrows from the last checks on the ground to the day it takes off in front of everybody.', 'Ton projet est une fusée. Suis les flèches, des dernières vérifications au sol jusqu’au jour où elle décolle devant tout le monde.', 'مشروعك صاروخ. اتبع الأسهم من آخر الفحوص على الأرض إلى يوم انطلاقه أمام الجميع.'],
  color: '#925312', view: { t: 0.14, p: 1.0, r: 15.5, at: [0, 0.6, 0] }, path: true, names: true,
  parts: [
    PART(['Trace the code', 'Suivre la trace', 'تتبّع الشفرة'],
      ['To trace is to follow the code line by line, with your finger or a magnifying glass, and to note what each variable holds.', 'Suivre la trace, c’est lire le code ligne par ligne, avec le doigt ou une loupe, et noter ce que contient chaque variable.', 'التتبّع هو أن تتبع الشفرة سطرًا بسطر، بإصبعك أو بعدسة مكبّرة، وتكتب ما يحمله كل متغير.'],
      ['It shows you what the program really does, not what you believe. Predict the result first, then run it: if they differ, you have found what to revise.', 'Ça te montre ce que le programme fait vraiment, pas ce que tu crois. Prédis d’abord le résultat, puis exécute : si c’est différent, tu as trouvé quoi réviser.', 'يبيّن لك ما يفعله البرنامج حقًا، لا ما تظنه. توقّع النتيجة أولًا ثم شغّل البرنامج: إذا اختلفتا، فقد وجدت ما يجب أن تراجعه.'],
      function (k) {
        k.box(1.3, 0.12, 0.6, 0x5b6472, 0, 0.06, -0.1); var q = sub(k, 0, 1.12, -0.1, -0.12); q.box(1.7, 1.95, 0.08, 0xffffff, 0, 0, 0); [0.72, 0.38, 0.04, -0.3].forEach(function (y, i) { q.txt(String(i + 1), 0.24, 0.26, -0.68, y, 0.05, { fg: '#9aa5b8', mono: 1 }); }); q.box(1.3, 0.3, 0.02, 0xffe08a, 0.12, 0.04, 0.045);
        q.txt('for w in words:', 1.2, 0.28, 0.12, 0.72, 0.06, { fg: '#1d2b45', mono: 1, left: 1 }); q.txt('  n = len(w)', 1.2, 0.28, 0.12, 0.38, 0.06, { fg: '#1d2b45', mono: 1, left: 1 }); q.txt('  if n == 3:', 1.2, 0.28, 0.12, 0.04, 0.06, { fg: '#c2413b', mono: 1, left: 1 }); q.txt('    print(w)', 1.2, 0.28, 0.12, -0.3, 0.06, { fg: '#1d2b45', mono: 1, left: 1 }); 
        q.ring(0.36, 0.055, 0x925312, 0.42, 0.04, 0.3); q.cyl(0.35, 0.03, 0xbfe3ff, 0.42, 0.04, 0.3, { ax: 'z', o: 0.3 }); q.cyl(0.065, 0.65, 0x5b3a1c, 0.8, -0.5, 0.3, { rz: 0.6 });
      }, null, null, { s: [49] }),
    PART(['Four languages', 'Quatre langages', 'أربع لغات'],
      ['Python, JavaScript, Java and C++ are like four books that tell the same story. The ideas are the same; the spelling rules (the syntax) change.', 'Python, JavaScript, Java et C++ sont comme quatre livres qui racontent la même histoire. Les idées sont les mêmes ; les règles d’écriture (la syntaxe) changent.', 'Python وJavaScript وJava و‎C++‎ مثل أربعة كتب تروي نفس القصة. الأفكار نفسها، وقواعد الكتابة (الصياغة) هي التي تتغير.'],
      ['When you know a loop in one language, you recognise it in the others. It is like driving: after one car, you soon learn another one. Looking up a detail is normal.', 'Quand tu connais une boucle dans un langage, tu la reconnais dans les autres. C’est comme conduire : après une voiture, tu apprends vite avec une autre. Chercher un détail est normal.', 'عندما تعرف الحلقة في لغة واحدة، تتعرف عليها في اللغات الأخرى. الأمر مثل القيادة: بعد سيارة أولى تتعلم بسرعة قيادة أخرى. والبحث عن تفصيل أمر عادي.'],
      function (k) {
        k.box(2.2, 0.12, 0.9, 0x8a5a2c, 0, 0.3, 0); [-0.85, 0.85].forEach(function (x) { k.box(0.12, 0.26, 0.8, 0x5b3a1c, x, 0.13, 0); }); [-1.02, 1.02].forEach(function (x) { k.box(0.08, 0.7, 0.8, 0x5b3a1c, x, 0.68, 0); });
        [['Py', 0x2f6fb0, 1.55], ['JS', 0xe0a81a, 1.4], ['Java', 0xb23a48, 1.65], ['C++', 0x3d5a80, 1.45]].forEach(function (b, i) { var x = -0.72 + i * 0.48; k.box(0.42, b[2], 0.72, b[1], x, 0.37 + b[2] / 2, 0); k.box(0.32, 0.03, 0.64, 0xffffff, x, 0.37 + b[2], 0.02); [0.2, b[2] - 0.2].forEach(function (y) { k.box(0.42, 0.05, 0.02, 0xffe9a8, x, 0.37 + y, 0.365); }); k.txt(b[0], 0.4, 0.4, x, 0.4 + b[2] / 2, 0.38); });
      }, null, null, { s: [50] }),
    PART(['Your project', 'Ton projet', 'مشروعك'],
      ['Your project is the rocket on the workshop floor: it already stands, but the scaffolding is still around it.', 'Ton projet est la fusée dans l’atelier : elle tient déjà debout, mais l’échafaudage est encore autour.', 'مشروعك هو الصاروخ في الورشة: إنه واقف بالفعل، لكن السقالة ما زالت حوله.'],
      ['It brings together all that you learned in something useful for real people, for example an app that shares the costs of a trip between friends. Now repair and finish: no big new feature.', 'Il réunit tout ce que tu as appris dans quelque chose d’utile, par exemple une appli qui partage les dépenses d’un voyage entre amis. Maintenant, répare et termine : pas de grande nouveauté.', 'يجمع كل ما تعلمته في شيء مفيد لأشخاص حقيقيين، مثل تطبيق يقسم مصاريف رحلة بين الأصدقاء. الآن أصلح وأنهِ: لا ميزة كبيرة جديدة.'],
      function (k) {
        k.cyl(0.7, 0.12, 0x8a94a6, 0, 0.06, 0); rocket(k, 0, 0.16, 0, 1.25);
        [[-0.85, -0.5], [0.85, -0.5], [-0.85, 0.5], [0.85, 0.5]].forEach(function (p) { k.cyl(0.035, 1.75, 0xf2a93b, p[0], 0.87, p[1]); }); [0.6, 1.2, 1.7].forEach(function (y) { [-0.5, 0.5].forEach(function (z) { if (z < 0 || y < 1) k.box(1.75, 0.05, 0.05, 0xf2a93b, 0, y, z); }); [-0.85, 0.85].forEach(function (x) { k.box(0.05, 0.05, 1.05, 0xf2a93b, x, y, 0); }); }); [-0.72, 0.72].forEach(function (x) { k.box(0.26, 0.05, 1.0, 0xc08a50, x, 1.23, 0); });
      }, null, null, { s: [51] }),
    PART(['Debug', 'Déboguer', 'تصحيح الأخطاء (debug)'],
      ['A bug is a mistake in the program. To debug is to find the bug and repair it.', 'Un bug est une erreur dans le programme. Déboguer, c’est trouver le bug et le réparer.', 'الـ bug خطأ في البرنامج. وتصحيح الأخطاء هو إيجاد الخطأ وإصلاحه.'],
      ['It makes the app reliable. If the total of a shopping basket is wrong, test with one product, then two, until you see where it goes wrong. Repair one thing at a time.', 'Ça rend l’application fiable. Si le total d’un panier est faux, teste avec un produit, puis deux, jusqu’à voir où ça se passe mal. Répare une seule chose à la fois.', 'يجعل التطبيق موثوقًا. إذا كان مجموع سلة المشتريات خاطئًا، فجرّب بمنتج واحد ثم بمنتجين حتى ترى أين يقع الخطأ. أصلح شيئًا واحدًا في كل مرة.'],
      function (k) {
        var b = k.ball(0.55, 0xd23c34, -0.15, 0.5, 0.1); b.scale.set(1, 0.72, 1.15); k.ball(0.27, 0x1d2b45, -0.15, 0.5, 0.75); [-0.27, -0.03].forEach(function (x) { k.ball(0.07, 0xffffff, x, 0.62, 0.95); k.ball(0.035, 0x000000, x, 0.63, 1.01); });
        var s = k.box(0.04, 0.04, 1.1, 0x1d2b45, -0.15, 0.9, 0.05); s.scale.y = 0.6; [[-0.38, 0.8, 0.3], [0.1, 0.8, 0.3], [-0.42, 0.78, -0.15], [0.12, 0.78, -0.15]].forEach(function (d) { k.ball(0.1, 0x1d2b45, d[0], d[1], d[2]); });
        [-0.3, 0.1, 0.5].forEach(function (z) { [-1, 1].forEach(function (d) { k.tube([[-0.15 + d * 0.4, 0.42, z], [-0.15 + d * 0.68, 0.45, z + 0.03], [-0.15 + d * 0.8, 0.04, z + 0.08]], 0.04, 0x1d2b45); }); }); [-1, 1].forEach(function (d) { k.tube([[-0.15 + d * 0.1, 0.7, 0.85], [-0.15 + d * 0.2, 0.95, 0.95], [-0.15 + d * 0.32, 1.0, 1.05]], 0.025, 0x1d2b45); });
        var q = sub(k, 0.55, 1.35, -0.25, 0, 0, -0.5); q.box(0.2, 1.3, 0.12, 0xb9c4d4, 0, 0, 0, { m: 1 }); q.ring(0.24, 0.095, 0xb9c4d4, 0, 0.82, 0, { arc: PI * 1.5, rz: PI * 0.75, m: 1 }); q.ring(0.15, 0.07, 0xb9c4d4, 0, -0.72, 0, { m: 1 });
      }, null, null, { s: [50, 51] }),
    PART(['User test', 'Le test utilisateur', 'اختبار المستخدم'],
      ['A user test is when another person tries your app while you watch and say nothing.', 'Un test utilisateur, c’est quand une autre personne essaie ton application pendant que tu regardes sans rien dire.', 'اختبار المستخدم هو أن يجرّب شخص آخر تطبيقك وأنت تراقب دون أن تتكلم.'],
      ['It shows what you no longer see, because you know your app too well. If your friend looks for the "Save" button for a minute, the button is in the wrong place, not your friend.', 'Il montre ce que tu ne vois plus, car tu connais trop bien ton appli. Si ton ami cherche le bouton « Enregistrer » pendant une minute, le problème, c’est le bouton, pas ton ami.', 'يبيّن ما لم تعد تراه لأنك تعرف تطبيقك جيدًا. إذا بحث صديقك عن زر «حفظ» لمدة دقيقة، فالمشكلة في مكان الزر، لا في صديقك.'],
      function (k) {
        k.person(0x1b8a7a, -0.4, -0.15, 1.3); k.ball(0.365, 0x2a1a10, -0.4, 1.66, -0.22); k.ball(0.34, 0xc98f62, -0.4, 1.58, -0.1); [-0.52, -0.28].forEach(function (x) { k.ball(0.04, 0x1d2b45, x, 1.6, 0.22); });
        k.tube([[-0.14, 1.1, -0.1], [0.12, 0.88, 0.2], [0.35, 0.95, 0.42]], 0.075, 0x1b8a7a); k.ball(0.1, 0xc98f62, 0.35, 0.95, 0.42); var q = sub(k, 0.45, 1.1, 0.52, -0.2, -0.15); q.box(0.62, 1.0, 0.08, 0x1d2b45, 0, 0, 0); q.box(0.54, 0.84, 0.02, 0xe8f1ff, 0, 0, 0.045); q.box(0.4, 0.16, 0.03, 0x925312, 0, -0.2, 0.06); q.ball(0.15, 0xf2c230, 0, 0.18, 0.02); q.box(0.4, 0.05, 0.02, 0x9aa5b8, 0, -0.06, 0.055);
        k.ball(0.31, 0xffffff, 0.5, 2.02, -0.2); k.ball(0.09, 0xffffff, 0.12, 1.88, -0.15); k.txt('?', 0.45, 0.5, 0.5, 2.02, 0.12, { fg: '#c2413b' });
      }, null, null, { s: [51] }),
    PART(['Backup', 'La sauvegarde', 'النسخة الاحتياطية'],
      ['A backup is a second copy of your project in another place, for example on a USB stick or on GitHub.', 'Une sauvegarde est une deuxième copie de ton projet à un autre endroit, par exemple sur une clé USB ou sur GitHub.', 'النسخة الاحتياطية نسخة ثانية من مشروعك في مكان آخر، مثل مفتاح USB أو GitHub.'],
      ['It saves you on the bad day. The computer does not start one hour before your talk? You take the USB stick, borrow another computer and go on.', 'Elle te sauve le mauvais jour. L’ordinateur ne démarre pas une heure avant ta présentation ? Tu prends la clé USB, tu empruntes un autre ordinateur et tu continues.', 'تنقذك في اليوم السيئ. لم يشتغل الحاسوب قبل عرضك بساعة؟ تأخذ مفتاح USB وتستعير حاسوبًا آخر وتواصل.'],
      function (k) {
        var q = sub(k, -0.35, 1.12, 0, 0, 0.1, 0.12); q.box(0.8, 1.25, 0.3, 0x925312, 0, -0.2, 0); q.box(0.82, 0.12, 0.32, 0x5b3409, 0, 0.36, 0); q.box(0.52, 0.5, 0.2, 0xd5dbe5, 0, 0.66, 0, { m: 1 }); [-0.12, 0.12].forEach(function (x) { q.box(0.12, 0.12, 0.03, 0x1d2b45, x, 0.7, 0.1); }); q.txt('USB', 0.7, 0.4, 0, -0.1, 0.16); q.ball(0.05, 0x35d07f, 0, -0.55, 0.15); q.ring(0.12, 0.035, 0x9aa5b8, 0, -0.93, 0, { m: 1 });
        [[0.62, 0.72, -0.25, 0x9aa5b8], [0.72, 0.6, 0.2, 0xffffff]].forEach(function (f) { k.box(0.72, 0.95, 0.05, f[3], f[0], f[1], f[2]); }); k.box(0.72, 0.24, 0.06, 0x3f7fe8, 0.72, 0.96, 0.2); [0.68, 0.54, 0.4].forEach(function (y) { k.box(0.5, 0.05, 0.02, 0xb9c1ce, 0.72, y, 0.23); }); k.txt('x2', 0.55, 0.24, 0.72, 0.96, 0.24); k.box(1.5, 0.12, 0.7, 0x5b6472, 0.1, 0.06, 0);
      }, null, null, { s: [51] }),
    PART(['5-minute talk', 'La présentation de 5 minutes', 'عرض من 5 دقائق'],
      ['Your talk lasts 5 minutes: the problem and who it is for, the demo, one piece of code, then what was hard.', 'Ta présentation dure 5 minutes : le problème et à qui s’adresse le projet, la démo, un morceau de code, puis ce qui était difficile.', 'عرضك يدوم 5 دقائق: المشكلة ولمن هذا المشروع، ثم العرض التوضيحي، ثم جزء من الشفرة، ثم ما كان صعبًا.'],
      ['The time limit helps you to keep only what matters. It is the same in a job interview: a clear short story is remembered. Rehearse at home with a watch.', 'La limite de temps t’aide à garder l’essentiel. C’est pareil pendant un entretien d’embauche : on retient une histoire courte et claire. Répète à la maison avec une montre.', 'الوقت المحدود يساعدك على الاحتفاظ بالمهم فقط. الأمر نفسه في مقابلة عمل: القصة القصيرة الواضحة تبقى في الذاكرة. تدرّب في البيت مع ساعة.'],
      function (k) {
        k.box(1.0, 0.16, 0.6, 0x5b3a1c, 0, 0.08, 0); k.cyl(0.88, 0.26, 0xf2b01e, 0, 1.08, 0, { ax: 'z', m: 1 }); k.cyl(0.76, 0.3, 0xffffff, 0, 1.08, 0, { ax: 'z' }); k.cyl(0.13, 0.22, 0xf2b01e, 0, 2.02, 0, { m: 1 }); k.cyl(0.2, 0.12, 0x5b6472, 0, 2.18, 0); k.cyl(0.08, 0.2, 0x5b6472, 0.66, 1.78, 0, { rz: -0.75 });
        var i, a; for (i = 0; i < 12; i++) { a = i * PI / 6; k.box(i % 3 ? 0.03 : 0.05, i % 3 ? 0.08 : 0.14, 0.02, 0x1d2b45, Math.sin(a) * 0.65, 1.08 + Math.cos(a) * 0.65, 0.16, { rz: -a }); }
        k.box(0.045, 0.52, 0.03, 0xc2413b, Math.sin(PI / 6) * 0.24, 1.08 + Math.cos(PI / 6) * 0.24, 0.18, { rz: -PI / 6 }); k.cyl(0.06, 0.06, 0x1d2b45, 0, 1.08, 0.18, { ax: 'z' }); k.txt('5:00', 0.7, 0.3, 0, 0.8, 0.165, { fg: '#1d2b45' });
      }, null, null, { s: [51, 52] }),
    PART(['Demo', 'La démo', 'العرض التوضيحي (demo)'],
      ['The demo is the moment on stage when you show your app working for real.', 'La démo est le moment sur scène où tu montres ton application qui fonctionne en vrai.', 'العرض التوضيحي هو اللحظة التي تُظهر فيها على المنصة أن تطبيقك يعمل فعلًا.'],
      ['People believe what they see. Do not describe the button for a long time: press it, and let everybody see the task appear in the list.', 'Les gens croient ce qu’ils voient. Ne décris pas le bouton pendant longtemps : appuie dessus, et tout le monde voit la tâche apparaître dans la liste.', 'الناس يصدّقون ما يرونه. لا تصف الزر طويلًا: اضغط عليه ودع الجميع يرى المهمة تظهر في القائمة.'],
      function (k) {
        k.box(2.2, 0.26, 1.5, 0x8a5a2c, 0, 0.13, 0); k.box(2.2, 0.06, 1.5, 0xc08a50, 0, 0.27, 0); [-1, 1].forEach(function (d) { [0, 1, 2].forEach(function (i) { k.cyl(0.09, 1.7, i % 2 ? 0x9c2430 : 0xc2323f, d * (0.98 - i * 0.13), 1.15, -0.55); }); }); k.box(2.2, 0.26, 0.22, 0xc2323f, 0, 2.05, -0.5); k.box(2.24, 0.06, 0.26, 0xf2c230, 0, 1.92, -0.5);
        k.box(1.2, 0.85, 0.06, 0x1d2b45, 0, 1.38, -0.55); k.box(1.08, 0.73, 0.03, 0xe8f1ff, 0, 1.38, -0.51); k.cyl(0.24, 0.04, 0x1b9f5a, 0, 1.38, -0.48, { ax: 'z' }); k.txt('▶', 0.34, 0.34, 0.02, 1.38, -0.45);
        k.person(0x3f7fe8, -0.62, 0.2, 0.62); k.g.children.slice(-2).forEach(function (m) { m.position.y += 0.3; }); k.box(0.42, 0.55, 0.3, 0x5b3a1c, 0.55, 0.57, 0.25); k.box(0.52, 0.06, 0.4, 0x5b3a1c, 0.55, 0.87, 0.25, { rx: 0.25 }); k.cyl(0.02, 0.3, 0x1d2b45, 0.55, 1.02, 0.2); k.ball(0.06, 0x1d2b45, 0.55, 1.18, 0.2);
      }, null, null, { s: [52] }),
    PART(['Audience', 'Le public', 'الجمهور'],
      ['The audience is the people who listen to you: your friends, your family, perhaps a future boss.', 'Le public, ce sont les personnes qui t’écoutent : tes amis, ta famille, peut-être un futur patron.', 'الجمهور هم الأشخاص الذين يستمعون إليك: أصدقاؤك وعائلتك وربما مديرك المستقبلي.'],
      ['You choose your words for them. For your grandmother, say "the app remembers your list", not "the database saves the rows". Speak to people, not to the screen.', 'Tu choisis tes mots pour lui. À ta grand-mère, dis « l’appli se souvient de ta liste », pas « la base de données enregistre les lignes ». Parle aux gens, pas à l’écran.', 'تختار كلماتك من أجله. قل لجدتك «التطبيق يتذكر قائمتك»، ولا تقل «قاعدة البيانات تحفظ الأسطر». تكلّم مع الناس لا مع الشاشة.'],
      function (k) {
        var c = [0x3f7fe8, 0xf2a93b, 0x1b9f5a, 0xa13d8e, 0xe0584f, 0x2b9fb0, 0x8a4fd0], s = [0xf0c29a, 0xc98f62, 0x8d5a3a], n = 0; k.box(2.1, 0.4, 0.75, 0x6b4a2a, 0, 0.2, -0.45);
        [[-0.7, 0.4, -0.35], [0, 0.4, -0.35], [0.7, 0.4, -0.35], [-0.75, 0, 0.5], [-0.25, 0, 0.6], [0.25, 0, 0.6], [0.75, 0, 0.5]].forEach(function (p, i) { var y = p[1]; k.box(0.44, 0.5, 0.06, 0x8e2b27, p[0], y + 0.42, p[2] - 0.24); k.cyl(0.2, 0.6, c[n], p[0], y + 0.32, p[2], { r2: 0.13 }); k.ball(0.17, s[n % 3], p[0], y + 0.78, p[2]); k.ball(0.18, [0x2a1a10, 0x5b3a1c, 0x14100c][n % 3], p[0], y + 0.82, p[2] - 0.05); n++; if (i === 0 || i === 2) [-1, 1].forEach(function (d) { k.tube([[p[0] + d * 0.13, y + 0.5, p[2]], [p[0] + d * 0.26, y + 0.75, p[2] + 0.05], [p[0] + d * 0.2, y + 1.08, p[2] + 0.05]], 0.04, s[(n - 1) % 3]); }); });
      }, null, null, { s: [52] }),
    PART(['Feedback', 'Le retour (feedback)', 'الملاحظات (feedback)'],
      ['Feedback is what people tell you after the talk: what was good (the star) and what can be better (the arrow up).', 'Le retour, c’est ce que les gens te disent après la présentation : ce qui était bien (l’étoile) et ce qui peut être mieux (la flèche vers le haut).', 'الملاحظات هي ما يقوله لك الناس بعد العرض: ما كان جيدًا (النجمة) وما يمكن تحسينه (السهم إلى الأعلى).'],
      ['It gives you the ideas for the next version, like the reviews of an app in a store. Say thank you, write everything down and choose one point to improve.', 'Il te donne des idées pour la prochaine version, comme les avis sur une appli dans un magasin d’applis. Dis merci, note tout et choisis un point à améliorer.', 'تعطيك أفكارًا للنسخة القادمة، مثل آراء المستعملين حول تطبيق في متجر التطبيقات. اشكرهم واكتب كل شيء واختر نقطة واحدة لتحسينها.'],
      function (k) {
        function bub(x, y, z, c, d) { k.box(1.15, 0.85, 0.2, c, x, y, z); k.cyl(0.16, 0.4, c, x + d * 0.3, y - 0.52, z, { r2: 0, rz: PI + d * 0.4 }); }
        bub(-0.4, 1.62, -0.2, 0x1b9f5a, -1); bub(0.42, 0.88, 0.3, 0xf2a93b, 1); k.txt('★', 0.8, 0.8, -0.4, 1.63, -0.085, { fg: '#ffe680' }); arrow(k, 0xffffff, 0.42, 0.82, 0.43, 0.3, PI / 2, 0.07);
        k.cyl(0.05, 1.0, 0x5b6472, -0.62, 0.5, -0.3); k.box(0.5, 0.08, 0.4, 0x5b6472, -0.62, 0.05, -0.3); k.box(0.5, 0.08, 0.4, 0x5b6472, 0.42, 0.05, 0.25); k.cyl(0.05, 0.42, 0x5b6472, 0.42, 0.25, 0.25);
      }, null, null, { s: [52] }),
    PART(['Launch', 'Le lancement', 'الإطلاق'],
      ['The launch is the moment when your project leaves your computer and real people can use it. The rocket takes off!', 'Le lancement est le moment où ton projet quitte ton ordinateur et où de vraies personnes peuvent l’utiliser. La fusée décolle !', 'الإطلاق هو اللحظة التي يغادر فيها مشروعك حاسوبك ويستطيع أناس حقيقيون استعماله. الصاروخ ينطلق!'],
      ['It is not the end, it is your first step. Put the link in your CV, share it with friends, and choose one small thing to build next month.', 'Ce n’est pas la fin, c’est ton premier pas. Mets le lien dans ton CV, partage-le avec tes amis et choisis une petite chose à créer le mois prochain.', 'ليست النهاية بل خطوتك الأولى. ضع الرابط في سيرتك الذاتية، وشاركه مع أصدقائك، واختر شيئًا صغيرًا تنجزه الشهر القادم.'],
      function (k) {
        [[-0.55, 0.2, 0.3], [0.55, 0.2, 0.32], [0, 0.22, 0.36], [-0.3, -0.35, 0.3], [0.32, -0.35, 0.3], [-0.2, 0.55, 0.26], [0.28, 0.58, 0.24]].forEach(function (p) { k.ball(p[2], 0xe9edf4, p[0], p[2] * 0.75, p[1]); });
        k.cyl(0.05, 0.75, 0xf26a1b, 0, 0.75, 0, { r2: 0.2 }); k.cyl(0.03, 0.5, 0xffd23f, 0, 0.88, 0.05, { r2: 0.14 }); rocket(k, 0, 1.1, 0, 0.88); [[-0.8, 1.5], [0.8, 1.75], [0.65, 1.1]].forEach(function (p) { k.txt('★', 0.34, 0.34, p[0], p[1], 0, { fg: '#e0a021', two: 1 }); });
      }, null, null, { s: [52] })
  ]
};
})();
