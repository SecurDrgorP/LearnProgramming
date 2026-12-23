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

window.SCENE3D = {
  title: ['Java: the building site', 'Java : le chantier', 'Java: ورشة البناء'],
  intro: ['A Java program is built like a street of houses: first a plan, then the houses. Click each part of the building site to see which Java word it stands for.', 'Un programme Java se construit comme une rue de maisons : d’abord un plan, ensuite les maisons. Clique sur chaque partie du chantier pour voir quel mot de Java elle représente.', 'برنامج Java يُبنى مثل شارع من المنازل: المخطط أولا، ثم المنازل. انقر على كل جزء من الورشة لترى أي كلمة من Java يمثّل.'],
  color: '#b23a48', view: { t: 0.14, p: 1.0, r: 15.5, at: [0, 0.6, 0] }, names: true,
  parts: [
    PART(['Types', 'Les types', 'الأنواع'],
      ['A type says what kind of value fits in a box: a whole number (int), a decimal number (double), a text (String), or yes/no (boolean).', 'Un type dit quelle sorte de valeur va dans une boîte : un nombre entier (int), un nombre à virgule (double), un texte (String) ou oui/non (boolean).', 'النوع يحدد أي قيمة تناسب الصندوق: عدد صحيح (int)، أو عدد عشري (double)، أو نص (String)، أو نعم/لا (boolean).'],
      ['It stops mix-ups before the program runs. In a shop app, the quantity is an int: if you try to put the text "two" in it, Java refuses.', 'Il évite les mélanges avant même que le programme démarre. Dans une appli de magasin, la quantité est un int : si tu veux y mettre le texte "deux", Java refuse.', 'يمنع الخلط قبل أن يعمل البرنامج. في تطبيق متجر، الكمية من نوع int: إذا حاولت أن تضع فيها النص "اثنان"، يرفض Java ذلك.'],
      function (k) {
        [['int', 0x3f7fe8, -0.52, 0.5], ['double', 0x1b9f5a, 0.52, 0.5], ['String', 0xe0a021, -0.52, -0.45], ['boolean', 0x8a4fd0, 0.52, -0.45]].forEach(function (b, i) {
          var h = i < 2 ? 0.55 : 1.25; k.box(0.96, h, 0.82, b[1], b[2], h / 2, b[3]); k.box(0.72, 0.04, 0.58, 0x1d2b45, b[2], h + 0.01, b[3]); k.txt(b[0], 0.88, 0.34, b[2], h - 0.27, b[3] + 0.42);
        });
        k.box(0.36, 0.36, 0.36, 0xa9c8ff, -0.52, 0.72, 0.5, { ry: 0.3 }); k.cyl(0.2, 0.4, 0xa6e3c0, 0.52, 0.74, 0.5);
        k.box(0.62, 0.36, 0.1, 0xfff1c9, -0.52, 1.46, -0.45); k.txt('"Sara"', 0.6, 0.3, -0.52, 1.46, -0.39, { fg: '#1d2b45' });
        k.box(0.5, 0.2, 0.24, 0xe9defa, 0.52, 1.38, -0.45); k.cyl(0.045, 0.34, 0x5b6472, 0.6, 1.6, -0.45, { rz: -0.4, m: 1 }); k.ball(0.09, 0xc2413b, 0.67, 1.78, -0.45);
      }, null, null, { s: [34] }),
    PART(['main', 'main', 'main'],
      ['main is the starting point of a Java program, like the "Start" button of a machine.', 'main est le point de départ d’un programme Java, comme le bouton « Démarrer » d’une machine.', 'main هي نقطة انطلاق برنامج Java، مثل زر «ابدأ» في آلة.'],
      ['Java looks for main and runs its lines from top to bottom. When you open a small quiz program, main is what shows the first question.', 'Java cherche main et exécute ses lignes de haut en bas. Quand tu ouvres un petit programme de quiz, c’est main qui lance la première question.', 'يبحث Java عن main وينفّذ سطورها من الأعلى إلى الأسفل. عندما تفتح برنامج أسئلة صغيرا، main هي التي تطلق السؤال الأول.'],
      function (k) {
        k.box(1.5, 0.7, 1.1, 0x3b465c, 0, 0.35, 0.15); k.cyl(0.46, 0.12, 0xf2c230, 0, 0.75, 0.15); k.cyl(0.36, 0.24, 0x1b9f5a, 0, 0.88, 0.15, { r2: 0.32 }); k.txt('▶', 0.5, 0.5, 0.02, 1.01, 0.15, { rx: -PI / 2 });
        k.txt('START', 1.2, 0.4, 0, 0.34, 0.72); [-0.6, 0.6].forEach(function (x) { k.cyl(0.05, 1.9, 0x8a94a6, x, 0.95, -0.6, { m: 1 }); }); k.box(1.7, 0.62, 0.1, 0x1b9f5a, 0, 1.85, -0.6); k.txt('main( )', 1.6, 0.56, 0, 1.85, -0.54, { mono: 1 });
      }, null, null, { s: [34] }),
    PART(['Compiler', 'Le compilateur', 'المترجم'],
      ['The compiler is the translator of the building site. It reads your whole Java text and turns it into a form the machine can run.', 'Le compilateur est le traducteur du chantier. Il lit tout ton texte Java et le transforme en une forme que la machine peut exécuter.', 'المترجم (compiler) آلة تقرأ كل النص الذي كتبته بلغة Java وتحوّله إلى شكل يستطيع الحاسوب تشغيله.'],
      ['It also checks your text first. You forgot a semicolon? It stops and shows you the line, like a teacher with a red pen, before anyone uses the program.', 'Il vérifie aussi ton texte. Tu as oublié un point-virgule ? Il s’arrête et te montre la ligne, comme un prof avec un stylo rouge, avant que quelqu’un utilise le programme.', 'وهو يفحص نصك أيضا. نسيت فاصلة منقوطة؟ يتوقف ويبيّن لك السطر، مثل أستاذ بقلم أحمر، قبل أن يستعمل أحد البرنامج.'],
      function (k) {
        k.box(1.5, 0.95, 0.9, 0xb23a48, -0.05, 0.55, -0.1); k.cyl(0.3, 0.4, 0x8a94a6, -0.35, 1.2, -0.1, { r2: 0.52, m: 1 });
        k.box(0.62, 0.8, 0.03, 0xffe9a8, -0.35, 1.76, -0.1); k.txt('.java\n{ ; }', 0.58, 0.6, -0.35, 1.84, -0.08, { fg: '#b23a48', mono: 1 });
        k.gear(0.24, 0xf2c230, -0.4, 0.58, 0.42); k.gear(0.17, 0xd9dfe8, 0.05, 0.75, 0.42); k.cyl(0.07, 0.5, 0x5b6472, 0.45, 1.25, -0.25); k.ball(0.11, 0x35d07f, 0.45, 1.55, -0.25);
        k.box(0.5, 0.35, 0.1, 0x1d2b45, 0.42, 0.62, 0.36); k.box(0.9, 0.1, 0.62, 0x3b465c, 0.62, 0.22, 0.55); k.box(0.66, 0.05, 0.5, 0xd8f5e4, 0.62, 0.3, 0.58); k.txt('01\n10', 0.6, 0.46, 0.62, 0.335, 0.58, { fg: '#0f6b3c', mono: 1, rx: -PI / 2 });
      }, null, null, { s: [34] }),
    PART(['Loop', 'La boucle', 'الحلقة'],
      ['A loop repeats the same instructions several times, like a builder who lays brick after brick with the same movement.', 'Une boucle répète les mêmes instructions plusieurs fois, comme un maçon qui pose brique après brique avec le même geste.', 'الحلقة تكرر نفس التعليمات عدة مرات، مثل بنّاء يضع لبنة بعد لبنة بنفس الحركة.'],
      ['You write the work once and Java does it 10 or 1000 times. Example: send the same message to every student of the class. i++ adds 1 to count the turns.', 'Tu écris le travail une fois et Java le fait 10 ou 1000 fois. Exemple : envoyer le même message à tous les élèves de la classe. i++ ajoute 1 pour compter les tours.', 'تكتب العمل مرة واحدة وينفّذه Java 10 أو 1000 مرة. مثال: إرسال نفس الرسالة إلى كل طلاب القسم. ‎i++‎ تضيف 1 لعدّ الدورات.'],
      function (k) {
        var n = 1; [[-0.66, 0.2], [0, 0.2], [0.66, 0.2], [-0.33, 0.56], [0.33, 0.56]].forEach(function (b) { k.box(0.62, 0.32, 0.42, n % 2 ? 0xc65a3a : 0xd9774f, b[0], b[1], 0.2); k.txt(String(n++), 0.3, 0.28, b[0], b[1], 0.42); });
        loop(k, 0xf2a93b, 0, 1.45, 0.1, 0.55, 0.075); k.txt('i++', 0.8, 0.42, 0, 1.45, 0.12, { fg: '#b23a48', mono: 1, two: 1 });
      }, null, null, { s: [35] }),
    PART(['Method', 'La méthode', 'الدالة (method)'],
      ['A method is an action that an object can do, like a doorbell: you press, something happens. It is a function that lives in a class.', 'Une méthode est une action que l’objet sait faire, comme une sonnette : tu appuies, il se passe quelque chose. C’est une fonction qui vit dans une classe.', 'الدالة (method) فعل يستطيع الكائن القيام به، مثل جرس الباب: تضغط فيحدث شيء. إنها دالة تعيش داخل صنف.'],
      ['You call it by its name and it can send back an answer. passed( ) looks at the mark of a student and answers true or false.', 'Tu l’appelles par son nom et elle peut renvoyer une réponse. passed( ) regarde la note d’un étudiant et répond true ou false.', 'تناديها باسمها ويمكنها أن ترجع جوابا. ‎passed( )‎ تنظر إلى نقطة الطالب وتجيب true أو false.'],
      function (k) {
        k.box(1.9, 2.1, 0.2, 0xf0dcc0, 0, 1.05, -0.3); k.box(0.92, 1.72, 0.1, 0x6e4322, -0.4, 0.86, -0.18); k.box(0.78, 1.6, 0.1, 0x9a5f30, -0.4, 0.82, -0.12); k.box(0.52, 0.5, 0.04, 0x7f4c25, -0.4, 1.2, -0.06); k.box(0.52, 0.5, 0.04, 0x7f4c25, -0.4, 0.5, -0.06); k.ball(0.07, 0xf2c230, -0.12, 0.85, -0.02, { m: 1 });
        k.box(0.34, 0.5, 0.1, 0x3b465c, 0.48, 0.95, -0.16); k.cyl(0.11, 0.1, 0xe23b3b, 0.48, 0.95, -0.08, { ax: 'z' });
        k.cyl(0.26, 0.34, 0xf2c230, 0.48, 1.62, 0, { r2: 0.1, m: 1 }); k.cyl(0.3, 0.05, 0xd9a516, 0.48, 1.44, 0, { m: 1 }); k.ball(0.07, 0x7a5a10, 0.48, 1.38, 0);
        k.box(1.4, 0.12, 0.5, 0xa7afbd, -0.2, 0.06, 0.2); k.box(1.0, 0.34, 0.06, 0xb23a48, 0.35, 0.36, 0.55); k.txt('passed( )', 0.96, 0.3, 0.35, 0.36, 0.59, { mono: 1 }); k.cyl(0.04, 0.3, 0x5b6472, 0.35, 0.1, 0.55);
      }, null, null, { s: [35, 36] }),
    PART(['Class', 'La classe', 'الصنف'],
      ['A class is the plan of a house on the drawing table. It is a drawing: nobody can live in it yet.', 'Une classe est le plan d’une maison sur la table à dessin. C’est un dessin : personne ne peut encore y habiter.', 'الصنف هو مخطط المنزل على طاولة الرسم. إنه رسم فقط: لا أحد يستطيع السكن فيه بعد.'],
      ['It says once what every object will have and will do. In a school app, the class Student says: each student has a name and a mark.', 'Elle dit une seule fois ce que chaque objet aura et saura faire. Dans une appli d’école, la classe Student dit : chaque étudiant a un nom et une note.', 'يحدد مرة واحدة ما سيملكه كل كائن وما سيفعله. في تطبيق مدرسة، يقول الصنف Student: لكل طالب اسم ونقطة.'],
      function (k) {
        [-0.75, 0.75].forEach(function (x) { k.box(0.1, 0.75, 0.1, 0x8a5a2c, x, 0.37, 0.5); k.box(0.1, 1.5, 0.1, 0x8a5a2c, x, 0.75, -0.42); k.box(0.08, 0.08, 0.9, 0x8a5a2c, x, 0.3, 0.04); }); k.box(1.5, 0.08, 0.08, 0x8a5a2c, 0, 0.3, -0.42);
        var q = sub(k, 0, 1.22, 0, -0.75); q.box(2.0, 1.45, 0.1, 0xc08a50, 0, 0, 0); q.box(1.8, 1.26, 0.03, 0x2459a8, 0, 0, 0.07);
        function l(a, b, x, y, r) { q.box(a, b, 0.02, 0xffffff, x, y, 0.095, { rz: r || 0 }); }
        l(0.9, 0.035, -0.2, -0.45); l(0.9, 0.035, -0.2, 0.1); l(0.035, 0.55, -0.65, -0.17); l(0.035, 0.55, 0.25, -0.17); l(0.56, 0.035, -0.43, 0.26, 0.6); l(0.56, 0.035, 0.03, 0.26, -0.6); l(0.03, 0.3, -0.3, -0.3); l(0.03, 0.3, -0.1, -0.3); l(0.2, 0.03, -0.2, -0.15);
        l(0.03, 0.55, 0.42, -0.17); l(0.12, 0.03, 0.42, 0.1); l(0.12, 0.03, 0.42, -0.45); q.box(1.8, 0.07, 0.08, 0x8a5a2c, 0, -0.68, 0.09); q.cyl(0.035, 0.6, 0xf2c230, 0.66, -0.3, 0.13, { rz: 0.5 });
        q.txt('class', 0.66, 0.28, 0.52, 0.42, 0.1, { mono: 1 });
      }, null, null, { s: [34, 36] }),
    PART(['Constructor (new)', 'Le constructeur (new)', 'المُنشئ (new)'],
      ['The constructor is the crane of the building site. The word new starts it, and it builds one house from the plan.', 'Le constructeur est la grue du chantier. Le mot new la met en marche, et elle construit une maison à partir du plan.', 'المُنشئ هو رافعة الورشة. كلمة new تشغّلها، فتبني منزلا واحدا انطلاقا من المخطط.'],
      ['It creates the object and gives it its first values. When someone signs up in an app, new Student("Sara", 14) builds the record of Sara.', 'Il crée l’objet et lui donne ses premières valeurs. Quand quelqu’un s’inscrit dans une appli, new Student("Sara", 14) construit la fiche de Sara.', 'ينشئ الكائن ويعطيه قيمه الأولى. عندما يسجّل شخص في تطبيق، تبني new Student("Sara", 14) بطاقة Sara.'],
      function (k) {
        var Y = 0xf2b01e, i; k.box(0.6, 0.14, 0.6, 0x5b6472, -0.7, 0.07, -0.3); [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]].forEach(function (p) { k.cyl(0.03, 2.1, Y, -0.7 + p[0], 1.1, -0.3 + p[1]); });
        for (i = 0; i < 6; i++) k.box(0.36, 0.03, 0.03, Y, -0.7, 0.32 + i * 0.32, -0.17, { rz: i % 2 ? 0.75 : -0.75 });
        k.box(0.36, 0.3, 0.36, 0xb23a48, -0.7, 2.05, -0.3); k.box(1.95, 0.1, 0.12, Y, 0.1, 2.28, -0.3); k.box(0.3, 0.28, 0.3, 0x5b6472, -1.0, 2.18, -0.3);
        k.cyl(0.015, 0.62, 0x1d2b45, 0.5, 1.95, -0.3); k.cyl(0.5, 0.34, 0xb23a48, 0.5, 1.5, -0.3, { r2: 0, seg: 4, ry: PI / 4 });
        k.box(0.78, 0.62, 0.68, 0xf6e3c5, 0.5, 0.31, -0.3); k.box(0.2, 0.36, 0.04, 0x7a4a24, 0.5, 0.19, 0.06); arrow(k, 0x1b9f5a, 0.5, 1.12, -0.3, 0.2, -PI / 2, 0.045);
        k.box(0.95, 0.4, 0.08, 0x1d2b45, -0.35, 0.3, 0.65); k.txt('new', 0.85, 0.36, -0.35, 0.3, 0.7, { mono: 1 });
      }, null, null, { s: [36] }),
    PART(['Objects', 'Les objets', 'الكائنات'],
      ['An object is a real house built from the plan. With one plan you can build many houses, and each one has its own colour.', 'Un objet est une vraie maison construite à partir du plan. Avec un seul plan, tu peux construire beaucoup de maisons, chacune avec sa couleur.', 'الكائن منزل حقيقي بُني انطلاقا من المخطط. بمخطط واحد يمكنك بناء منازل كثيرة، ولكل منزل لونه.'],
      ['The program works with objects, not with the plan. In a chat app, you and your friend are two objects of the same class User.', 'Le programme travaille avec les objets, pas avec le plan. Dans une messagerie, ton ami et toi êtes deux objets de la même classe User.', 'البرنامج يعمل بالكائنات، لا بالمخطط. في تطبيق محادثة، أنت وصديقك كائنان من نفس الصنف User.'],
      function (k) { k.cyl(1.12, 0.05, 0x7fbf6a, 0, 0.03, 0); house(k, -0.52, 0.05, -0.35, 0.8, 0xf6e3c5, 0xc2413b); house(k, 0.55, 0.05, -0.3, 0.8, 0xcfe4ff, 0x2f6fd0); house(k, 0.0, 0.05, 0.6, 0.66, 0xd6f3df, 0x1b8a50); }, null, null, { s: [36] }),
    PART(['Fields', 'Les champs', 'الحقول'],
      ['Fields are what an object has: its information. They are like the name plate and the number in front of a house.', 'Les champs sont ce que l’objet possède : ses informations. C’est comme la plaque avec le nom et le numéro devant une maison.', 'الحقول هي ما يملكه الكائن: معلوماته. إنها مثل اللوحة التي تحمل الاسم والرقم أمام المنزل.'],
      ['They let each object remember its own values. On your profile in an app, your name, your age and your photo are fields.', 'Ils permettent à chaque objet de garder ses propres valeurs. Sur ton profil dans une appli, ton nom, ton âge et ta photo sont des champs.', 'تسمح لكل كائن بأن يتذكر قيمه الخاصة. في ملفك الشخصي داخل تطبيق، اسمك وعمرك وصورتك هي حقول.'],
      function (k) {
        [-0.75, 0.75].forEach(function (x) { k.box(0.13, 1.9, 0.13, 0x8a5a2c, x, 0.95, 0); k.ball(0.11, 0xf2c230, x, 1.98, 0); }); k.box(1.9, 0.12, 0.14, 0x8a5a2c, 0, 1.78, 0);
        [[1.38, 'name = "Sara"', 0xb23a48], [0.8, 'mark = 14', 0x2f6fd0]].forEach(function (r) { k.box(1.72, 0.46, 0.1, r[2], 0, r[0], 0.08); k.box(1.62, 0.36, 0.03, 0xffffff, 0, r[0], 0.14); k.txt(r[1], 1.58, 0.34, 0, r[0], 0.165, { fg: '#1d2b45', mono: 1 }); });
        k.box(2.0, 0.16, 0.5, 0x7a4a24, 0, 0.08, 0.15); [-0.7, -0.35, 0, 0.35, 0.7].forEach(function (x, i) { k.cyl(0.02, 0.2, 0x3c8a4a, x, 0.24, 0.2); k.ball(0.09, [0xe85d75, 0xf2c230, 0xffffff, 0xf2c230, 0xe85d75][i], x, 0.36, 0.2); });
      }, null, null, { s: [36] }),
    PART(['Encapsulation', 'L’encapsulation', 'التغليف'],
      ['Encapsulation puts the data in a safe. The word private closes the door: from outside, you can only use the buttons.', 'L’encapsulation met les données dans un coffre-fort. Le mot private ferme la porte : de l’extérieur, tu peux seulement utiliser les boutons.', 'التغليف يضع البيانات في خزنة. كلمة private تغلق الباب: من الخارج يمكنك استعمال الأزرار فقط.'],
      ['It protects the values from mistakes. At a cash machine you ask for 200, the machine checks your balance, and you never touch the money box yourself.', 'Elle protège les valeurs contre les erreurs. Au distributeur, tu demandes 200, la machine vérifie ton solde, et tu ne touches jamais la caisse toi-même.', 'يحمي القيم من الأخطاء. في الشباك الآلي تطلب 200، فتتحقق الآلة من رصيدك، ولا تلمس صندوق النقود بنفسك أبدا.'],
      function (k) {
        [[-0.7, 0.4], [0.7, 0.4], [-0.7, -0.4], [0.7, -0.4]].forEach(function (p) { k.cyl(0.1, 0.14, 0x1d2b45, p[0], 0.07, p[1]); });
        k.box(1.85, 1.75, 1.3, 0x4a5670, 0, 1.0, -0.1); k.box(1.55, 1.45, 0.1, 0x6d7b96, 0, 1.0, 0.57); [0.55, 1.45].forEach(function (y) { k.cyl(0.07, 0.3, 0xc5ccd8, -0.8, y, 0.6, { m: 1 }); });
        k.cyl(0.3, 0.1, 0xc5ccd8, -0.3, 0.95, 0.66, { ax: 'z', m: 1 }); [0, 1, 2].forEach(function (i) { k.cyl(0.035, 0.78, 0xe3e8f0, -0.3, 0.95, 0.74, { rz: i * PI / 3, m: 1 }); }); k.ball(0.09, 0xf2c230, -0.3, 0.95, 0.77);
        k.box(0.52, 0.72, 0.08, 0x1d2b45, 0.42, 0.9, 0.64); [0, 1, 2].forEach(function (r) { [0, 1, 2].forEach(function (c) { k.box(0.11, 0.13, 0.06, r === 2 && c === 2 ? 0x35d07f : 0xf4f6fa, 0.27 + c * 0.15, 1.1 - r * 0.2, 0.7); }); });
        k.box(1.05, 0.28, 0.05, 0xb23a48, 0.1, 1.53, 0.64); k.txt('private', 1.0, 0.26, 0.1, 1.53, 0.675, { mono: 1 });
      }, null, null, { s: [37] }),
    PART(['Inheritance', 'L’héritage', 'الوراثة'],
      ['With inheritance, a child class starts from the plan of its parent and adds something. The big house is the small house plus one floor.', 'Avec l’héritage, une classe enfant part du plan de son parent et ajoute quelque chose. La grande maison, c’est la petite maison plus un étage.', 'في الوراثة، ينطلق الصنف الابن من مخطط الصنف الأب ويضيف إليه شيئا. المنزل الكبير هو المنزل الصغير مع طابق إضافي.'],
      ['You do not write the same thing twice. In a school app, Teacher extends Person: a teacher already has the name of a person, and can also teach.', 'Tu n’écris pas deux fois la même chose. Dans une appli d’école, Teacher extends Person : un professeur a déjà le nom d’une personne, et en plus il peut enseigner.', 'لا تكتب نفس الشيء مرتين. في تطبيق مدرسة، Teacher extends Person: للأستاذ اسم مثل أي شخص، ويستطيع أيضا أن يدرّس.'],
      function (k) {
        house(k, -0.62, 0, 0, 0.7, 0xf6e3c5, 0xb23a48); k.box(0.86, 0.72, 0.72, 0xf6e3c5, 0.56, 0.36, 0); k.box(0.22, 0.42, 0.05, 0x7a4a24, 0.56, 0.22, 0.37); [-0.28, 0.28].forEach(function (d) { k.box(0.17, 0.2, 0.05, 0xbfe3ff, 0.56 + d, 0.45, 0.37); k.box(0.24, 0.26, 0.05, 0xbfe3ff, 0.56 + d * 0.75, 1.1, 0.37); });
        k.box(0.98, 0.07, 0.8, 0x1b8a50, 0.56, 0.75, 0); k.box(0.86, 0.6, 0.72, 0xa6e3c0, 0.56, 1.08, 0); k.cyl(0.74, 0.46, 0xb23a48, 0.56, 1.6, 0, { r2: 0, seg: 4, ry: PI / 4 });
        k.tube([[-0.62, 1.1, 0], [-0.52, 1.55, 0], [-0.3, 1.72, 0], [-0.05, 1.56, 0]], 0.04, 0xf2a93b); k.cyl(0.1, 0.2, 0xf2a93b, 0.0, 1.47, 0, { r2: 0, rz: -2.5 }); k.box(1.2, 0.3, 0.07, 0x1d2b45, 0, 0.15, 0.72); k.txt('extends', 1.1, 0.27, 0, 0.15, 0.765, { mono: 1 });
      }, null, null, { s: [37] })
  ]
};
})();
