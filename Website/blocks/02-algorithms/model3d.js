(function () {
'use strict';
var P = Math.PI, SKIN = 0xf0c29a, WOOD = 0xb98a56, INK = '#1d2b45';
/* a small group with its own place, turn and size */
function sub(k, x, y, z, o, fn) {
  var g = new THREE.Group(), q = Object.create(k); q.g = g; g.position.set(x, y, z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); if (o.sc) g.scale.setScalar(o.sc);
  k.g.add(g); fn(q); return g;
}
function oval(k, y, c, stop) { k.cyl(0.42, 0.22, c, 0, y, 0, { ax: 'z' }).scale.x = 2; if (stop) k.box(0.34, 0.34, 0.06, 0xffffff, 0, y, 0.13); else k.put(new THREE.CylinderGeometry(0.25, 0.25, 0.06, 3).rotateX(P / 2), 0xffffff, -0.03, y, 0.13, { rz: P / 2 }); }
function slice(k, a, len, r, out, y) {
  var s = new THREE.Shape(), x = Math.cos(a + len / 2) * out, z = Math.sin(a + len / 2) * out, i;
  s.moveTo(0, 0); for (i = 0; i <= 8; i++) s.lineTo(Math.cos(a + len * i / 8) * r, Math.sin(a + len * i / 8) * r); s.closePath();
  function flat(sc, t, c, yy) { var g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }), m = k.put(g, c, x, z, yy); m.scale.set(sc, sc, 1); }
  flat(1, 0.16, 0xc98a45, y); flat(0.88, 0.04, 0xf4c64f, y + 0.16);
  [[0.4, 0.5], [0.68, 0.25], [0.7, 0.75]].forEach(function (p) { var b = a + len * p[1]; k.cyl(0.085, 0.03, 0xc0392b, x + Math.cos(b) * r * p[0], z + Math.sin(b) * r * p[0], y + 0.215, { ax: 'z' }); });
}
window.SCENE3D = {
  title: ['The road of a program', 'La route d’un programme', 'طريق البرنامج'],
  intro: ['Follow the orange arrows, from the problem to the end. Every program in the world is built with these few parts: click one to learn about it.', 'Suis les flèches orange, du problème jusqu’à la fin. Tous les programmes du monde sont faits avec ces quelques pièces : clique sur l’une d’elles pour la découvrir.', 'اتبع الأسهم البرتقالية، من المسألة إلى النهاية. كل برامج العالم مبنية بهذه الأجزاء القليلة: انقر على جزء لتتعرف عليه.'],
  color: '#7a4fd0', view: { t: 0.2, p: 0.98, r: 14.3, at: [0, 0.6, 0.2] }, path: true, names: true,
  parts: [
    PART(['Break it down', 'Découper', 'التقسيم'],
      ['Cutting a big problem into small ones. You eat a big pizza one slice at a time.', 'Couper un grand problème en petits problèmes. On mange une grande pizza une part à la fois.', 'تقسيم مسألة كبيرة إلى مسائل صغيرة. تأكل البيتزا الكبيرة قطعة بعد قطعة.'],
      ['A small problem is easy to solve and to check. “Organise a party” is scary; “choose the date”, “invite friends” and “buy drinks” are three easy jobs.', 'Un petit problème est facile à résoudre et à vérifier. « Organiser une fête » fait peur ; « choisir la date », « inviter les amis » et « acheter les boissons » sont trois tâches faciles.', 'المسألة الصغيرة سهلة الحل وسهلة التحقق. «تنظيم حفلة» أمر مخيف، أما «اختيار التاريخ» و«دعوة الأصدقاء» و«شراء المشروبات» فهي ثلاث مهام سهلة.'],
      function (k) { k.box(0.3, 0.9, 0.3, WOOD, 0, 0.45, -0.25); sub(k, 0, 0.98, 0, { rx: -0.85 }, function (q) { q.cyl(1.08, 0.08, WOOD, 0, 0, -0.06, { ax: 'z' }); for (var i = 0; i < 8; i++) slice(q, i * P / 4 + 0.03, P / 4 - 0.06, 0.92, i === 6 ? 0.42 : 0.02, i === 6 ? 0.12 : 0); }); }, null, null, { s: [12] }),
    PART(['Algorithm', 'Algorithme', 'خوارزمية'],
      ['Exact steps, in the right order, with an end. It is like a recipe: first the water, then the tea.', 'Des étapes exactes, dans le bon ordre, avec une fin. C’est comme une recette : d’abord l’eau, ensuite le thé.', 'خطوات دقيقة، بالترتيب الصحيح، ولها نهاية. إنها مثل وصفة الطبخ: الماء أولًا، ثم الشاي.'],
      ['It is the plan we write before the code, because a computer never guesses a missing step. A map app follows an algorithm to find your shortest way home.', 'C’est le plan qu’on écrit avant le code, car un ordinateur ne devine jamais une étape oubliée. Une application de cartes suit un algorithme pour trouver ton chemin le plus court.', 'هي الخطة التي نكتبها قبل الشفرة، لأن الحاسوب لا يخمّن أبدًا خطوة ناقصة. تطبيق الخرائط يتبع خوارزمية ليجد أقصر طريق إلى بيتك.'],
      function (k) { sub(k, -0.1, 1.12, -0.1, { rx: -0.16 }, function (q) { q.box(1.6, 2.1, 0.1, 0x8a5a33, 0, 0, 0); q.box(1.36, 1.75, 0.03, 0xffffff, 0, -0.08, 0.07); q.txt('1 ✓\n2 ✓\n3 …', 1.25, 1.6, 0, -0.1, 0.09, { fg: INK, mono: 1 }); q.box(0.6, 0.2, 0.12, 0x9aa7bd, 0, 0.93, 0.1, { m: 1 }); q.ring(0.1, 0.03, 0x9aa7bd, 0, 1.05, 0.1, { m: 1 }); });
        sub(k, 0.15, 0.06, 0.75, { ry: 0.3 }, function (q) { q.cyl(0.055, 1, 0xf2a93b, 0, 0, 0, { ax: 'x' }); q.cyl(0.055, 0.16, 0x2b3448, 0.58, 0, 0, { rz: -P / 2, r2: 0 }); }); }, null, null, { s: [7, 8, 12] }),
    PART(['Start', 'Début', 'البداية'],
      ['The first point of the road. In a flowchart, it is drawn as an oval.', 'Le premier point de la route. Dans un organigramme, on le dessine avec un ovale.', 'أول نقطة في الطريق. في المخطط الانسيابي نرسمها بشكل بيضوي.'],
      ['It tells the computer where to begin, so there is only one. When you tap the icon of an app, the app goes to its start.', 'Il dit à l’ordinateur où commencer, donc il n’y en a qu’un seul. Quand tu touches l’icône d’une application, elle va à son début.', 'تخبر الحاسوب من أين يبدأ، ولذلك توجد بداية واحدة فقط. عندما تلمس أيقونة تطبيق، يذهب التطبيق إلى بدايته.'],
      function (k) { k.cyl(0.07, 1.7, 0x5b6472, -0.72, 0.85, 0); k.cyl(0.07, 1.7, 0x5b6472, 0.72, 0.85, 0); oval(k, 1.72, 0x1f9d5b, false); for (var i = 0; i < 16; i++) k.box(0.2, 0.02, 0.2, (i + (i >> 3)) % 2 ? 0xffffff : 0x1d2b45, -0.7 + (i % 8) * 0.2, 0.015, i < 8 ? 0.3 : 0.5); }, null, null, { s: [7, 8] }),
    PART(['Input', 'Entrée', 'الإدخال'],
      ['The information you give to the program, like the numbers you press on a cash machine.', 'Les informations que tu donnes au programme, comme les chiffres que tu tapes sur un distributeur de billets.', 'المعلومات التي تعطيها للبرنامج، مثل الأرقام التي تضغط عليها في الصراف الآلي.'],
      ['The same program can work for everybody, because each person gives different information. You type “200” and the machine prepares 200, not 500.', 'Le même programme peut servir à tout le monde, car chacun donne des informations différentes. Tu tapes « 200 » et la machine prépare 200, pas 500.', 'البرنامج نفسه يخدم الجميع، لأن كل شخص يعطي معلومات مختلفة. تكتب «200» فتحضّر الآلة 200، وليس 500.'],
      function (k) { k.box(1.6, 0.9, 1, 0x3d6fd1, 0, 0.45, -0.1); sub(k, 0, 1.38, -0.05, { rx: -0.35 }, function (q) { q.box(1.6, 1.75, 0.25, 0x4d80e4, 0, 0, 0); q.txt('200', 1.25, 0.42, 0, 0.55, 0.135, { bg: '#0f2a1d', fg: '#7df0ae', mono: 1 }); for (var i = 0; i < 9; i++) { var x = -0.42 + (i % 3) * 0.42, y = 0.1 - Math.floor(i / 3) * 0.33; q.box(0.34, 0.26, 0.1, 0xf3f5fa, x, y, 0.16); q.txt(String(i + 1), 0.26, 0.24, x, y, 0.215, { fg: INK }); } });
        k.box(1, 0.08, 0.06, 0x1d2b45, 0, 0.4, 0.4); k.box(0.7, 0.03, 0.45, 0x7cc48f, 0, 0.4, 0.58); }, null, null, { s: [9] }),
    PART(['Variable', 'Variable', 'متغير'],
      ['A box with a name and a value. The label stays, but what is inside can change.', 'Une boîte avec un nom et une valeur. L’étiquette reste, mais le contenu peut changer.', 'صندوق له اسم وقيمة. الملصق يبقى، لكن ما بداخله يمكن أن يتغير.'],
      ['It keeps a value so the program can use it again later. In a game, the box “score” holds 20, then 30 when you win points.', 'Elle garde une valeur pour que le programme la réutilise plus tard. Dans un jeu, la boîte « score » contient 20, puis 30 quand tu gagnes des points.', 'يحتفظ بقيمة ليستعملها البرنامج مرة أخرى لاحقًا. في لعبة، يحتوي الصندوق «score» على 20، ثم 30 عندما تربح نقاطًا.'],
      function (k) { var c = 0xcf9a5b; k.box(1.6, 0.08, 1.2, c, 0, 0.05, 0); k.box(1.6, 1, 0.07, c, 0, 0.55, 0.57); k.box(1.6, 1, 0.07, c, 0, 0.55, -0.57); k.box(0.07, 1, 1.2, 0xbd8848, -0.77, 0.55, 0); k.box(0.07, 1, 1.2, 0xbd8848, 0.77, 0.55, 0);
        k.box(1.6, 0.05, 0.42, 0xddb079, 0, 0.94, 0.74, { rx: 0.65 }); k.box(1.6, 0.05, 0.42, 0xddb079, 0, 1.18, -0.72, { rx: 0.9 }); k.box(1.2, 0.5, 0.02, 0xffffff, 0, 0.42, 0.62); k.txt('score', 1.15, 0.45, 0, 0.42, 0.635, { fg: INK, mono: 1 });
        sub(k, 0, 1.28, -0.05, { ry: 0.2 }, function (q) { q.box(0.8, 0.8, 0.8, 0x7a4fd0, 0, 0, 0); q.txt('20', 0.72, 0.6, 0, 0.1, 0.41); }); }, null, null, { s: [9] }),
    PART(['Action', 'Action', 'فعل'],
      ['One small, clear order: do something. In a flowchart, it is a rectangle.', 'Un petit ordre clair : fais quelque chose. Dans un organigramme, c’est un rectangle.', 'أمر واحد صغير وواضح: افعل شيئًا. في المخطط الانسيابي يكون مستطيلًا.'],
      ['Actions do the real work: calculate, move, save, send. A shopping app does price * 3 when you put three shirts in the basket.', 'Les actions font le vrai travail : calculer, déplacer, enregistrer, envoyer. Une application d’achat fait price * 3 quand tu mets trois chemises dans le panier.', 'الأفعال تقوم بالعمل الحقيقي: تحسب وتنقل وتحفظ وترسل. تطبيق التسوق يحسب price * 3 عندما تضع ثلاثة قمصان في السلة.'],
      function (k) { k.box(2.1, 0.85, 0.7, 0x2f7fd6, 0, 0.44, 0.1); k.txt('5 * 3', 1.7, 0.7, 0, 0.44, 0.46, { mono: 1 }); k.gear(0.46, 0xf2a93b, -0.38, 1.46, 0); k.gear(0.3, 0x9aa7bd, 0.55, 1.3, 0); }, null, null, { s: [7, 8] }),
    PART(['Condition', 'Condition', 'شرط'],
      ['A question with two exits: true or false. In a flowchart, it is a diamond, like a crossroads.', 'Une question avec deux sorties : vrai ou faux. Dans un organigramme, c’est un losange, comme un carrefour.', 'سؤال له مخرجان: صحيح أو خطأ. في المخطط الانسيابي يكون معيّنًا، مثل مفترق الطرق.'],
      ['It lets the program choose. If the password is right, your phone opens; if not (ELSE), it asks again.', 'Elle permet au programme de choisir. Si le mot de passe est juste, ton téléphone s’ouvre ; sinon (ELSE), il le demande encore.', 'يسمح للبرنامج بأن يختار. إذا كانت كلمة المرور صحيحة يُفتح هاتفك، وإلا (ELSE) فإنه يطلبها من جديد.'],
      function (k) { k.cyl(0.08, 1, 0x5b6472, 0, 0.5, -0.05); k.box(1.05, 1.05, 0.22, 0xf5c02f, 0, 1.52, 0, { rz: P / 4 }); k.txt('?', 0.9, 1, 0, 1.52, 0.12, { fg: INK });
        k.box(0.62, 0.42, 0.14, 0x1f9d5b, -0.42, 0.42, 0.06); k.cyl(0.32, 0.32, 0x1f9d5b, -0.89, 0.42, 0.06, { rz: P / 2, r2: 0 }).scale.z = 0.3; k.txt('✓', 0.6, 0.6, -0.45, 0.42, 0.14);
        k.box(0.62, 0.42, 0.14, 0xc2413b, 0.42, 0.42, 0.06); k.cyl(0.32, 0.32, 0xc2413b, 0.89, 0.42, 0.06, { rz: -P / 2, r2: 0 }).scale.z = 0.3; k.txt('✗', 0.6, 0.6, 0.45, 0.42, 0.14); }, null, null, { s: [8, 10] }),
    PART(['Loop', 'Boucle', 'حلقة'],
      ['The same steps, again and again. It is like climbing stairs: one step, one step, one step… The counter says how many times.', 'Les mêmes étapes, encore et encore. C’est comme monter un escalier : une marche, une marche, une marche… Le compteur dit combien de fois.', 'نفس الخطوات مرة بعد مرة. مثل صعود الدرج: درجة، ثم درجة، ثم درجة… والعدّاد يقول كم مرة.'],
      ['We write the work once and the computer repeats it 5 or 5 million times without getting tired. An alarm rings, waits and rings again.', 'On écrit le travail une fois et l’ordinateur le répète 5 fois ou 5 millions de fois sans se fatiguer. Un réveil sonne, attend, puis sonne encore.', 'نكتب العمل مرة واحدة، ويكرره الحاسوب 5 مرات أو 5 ملايين مرة دون تعب. المنبه يرن، ثم ينتظر، ثم يرن من جديد.'],
      function (k) { k.box(0.9, 0.16, 0.5, 0x5b6472, 0, 0.08, 0); k.box(0.12, 0.7, 0.1, 0x5b6472, 0, 0.45, -0.12); k.ring(0.84, 0.12, 0x7a4fd0, 0, 1.18, 0, { arc: P * 1.6, rz: P * 0.55 }); k.cyl(0.27, 0.46, 0x7a4fd0, 0.12, 2.01, 0, { rz: -1.68, r2: 0 }); k.cyl(0.52, 0.14, 0xffffff, 0, 1.18, 0, { ax: 'z' }); k.txt('3/5', 0.85, 0.6, 0, 1.18, 0.08, { fg: INK }); }, null, null, { s: [11] }),
    PART(['Stop condition', 'Condition d’arrêt', 'شرط التوقف'],
      ['The rule that ends the loop, like the stop sign on a road.', 'La règle qui termine la boucle, comme le panneau stop sur une route.', 'القاعدة التي تنهي الحلقة، مثل إشارة «قف» في الطريق.'],
      ['Without it, the loop turns forever and the program freezes. A phone stops charging when the battery reaches 100.', 'Sans elle, la boucle tourne sans fin et le programme se bloque. Un téléphone arrête de se charger quand la batterie arrive à 100.', 'من دونه تدور الحلقة إلى الأبد ويتجمد البرنامج. يتوقف الهاتف عن الشحن عندما تصل البطارية إلى 100.'],
      function (k) { k.cyl(0.08, 1.2, 0x9aa7bd, 0, 0.6, -0.1, { m: 1 }); k.cyl(0.28, 0.1, 0x5b6472, 0, 0.05, -0.1); [[0.86, 0.12, 0xffffff, 0], [0.77, 0.14, 0xd03a2f, 0.01]].forEach(function (a) { var g = new THREE.CylinderGeometry(a[0], a[0], a[1], 8); g.rotateY(P / 8); g.rotateX(P / 2); k.put(g, a[2], 0, 1.42, a[3]); }); k.txt('5/5', 1.25, 0.8, 0, 1.42, 0.09); }, null, null, { s: [11] }),
    PART(['Output', 'Sortie', 'الإخراج'],
      ['What the program gives back to you: a number, a text, a picture or a sound.', 'Ce que le programme te rend : un nombre, un texte, une image ou un son.', 'ما يعيده البرنامج إليك: عدد أو نص أو صورة أو صوت.'],
      ['Without output, the work is done but nobody sees it. After all the calculations, the weather app simply shows “24°”.', 'Sans sortie, le travail est fait mais personne ne le voit. Après tous ses calculs, l’application météo affiche simplement « 24° ».', 'من دون إخراج يُنجز العمل لكن لا يراه أحد. بعد كل الحسابات، يعرض تطبيق الطقس ببساطة «24°».'],
      function (k) { k.screen('15', '#101828', '#ffd76a'); k.box(0.34, 0.8, 0.34, 0x2b3448, 0.8, 0.4, 0.5); k.cyl(0.11, 0.03, 0x9aa7bd, 0.8, 0.24, 0.68, { ax: 'z' }); k.cyl(0.08, 0.03, 0x9aa7bd, 0.8, 0.56, 0.68, { ax: 'z' }); }, null, null, { s: [9] }),
    PART(['End', 'Fin', 'النهاية'],
      ['The last point of the road. Like the start, it is an oval in a flowchart.', 'Le dernier point de la route. Comme le début, c’est un ovale dans un organigramme.', 'آخر نقطة في الطريق. ومثل البداية، يكون شكلها بيضويًا في المخطط الانسيابي.'],
      ['Every algorithm must finish: the work is done and the computer is free for something else. The tea is ready, so we stop.', 'Tout algorithme doit se terminer : le travail est fait et l’ordinateur est libre pour autre chose. Le thé est prêt, donc on s’arrête.', 'يجب أن تنتهي كل خوارزمية: العمل تمّ، والحاسوب متفرغ لشيء آخر. الشاي جاهز، إذن نتوقف.'],
      function (k) { k.cyl(0.07, 0.6, 0x5b6472, 0, 0.3, 0.45); sub(k, 0, 0, 0.45, {}, function (q) { oval(q, 0.68, 0xc2413b, true); }); k.cyl(0.05, 2.25, 0x9aa7bd, -0.65, 1.12, -0.3, { m: 1 }); k.ball(0.08, 0xf2a93b, -0.65, 2.27, -0.3); for (var i = 0; i < 20; i++) k.box(0.25, 0.23, 0.04, i % 2 ? 0xffffff : 0x1d2b45, -0.48 + (i % 5) * 0.25, 1.4 + Math.floor(i / 5) * 0.23, -0.3 + Math.sin(i % 5) * 0.03); }, null, null, { s: [7, 8] })
  ]
};
})();
