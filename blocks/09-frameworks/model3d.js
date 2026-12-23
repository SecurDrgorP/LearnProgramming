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

/* a cook or a waiter: body, head, arms */
function arm(k, c, pts) { k.tube(pts, 0.07, c); var e = pts[pts.length - 1]; k.ball(0.09, 0xf0c29a, e[0], e[1], e[2]); }
window.SCENE3D = {
  title: ['A web app is a restaurant', 'Une application web est un restaurant', 'تطبيق الويب مطعم'],
  intro: ['Follow the arrows: a visitor asks for a page, the kitchen prepares it, and the plate comes back. At the end you save your work and share it. Click each part to see its job.', 'Suis les flèches : un visiteur demande une page, la cuisine la prépare et l’assiette revient. À la fin, tu sauvegardes ton travail et tu le partages. Clique sur chaque partie pour voir son travail.', 'اتبع الأسهم: زائر يطلب صفحة، والمطبخ يحضّرها، ثم يعود الطبق إليه. في النهاية تحفظ عملك وتشاركه. انقر على كل جزء لترى عمله.'],
  color: '#a13d8e', view: { t: 0.14, p: 1.0, r: 15.5, at: [0, 0.6, 0] }, path: true, names: true,
  parts: [
    PART(['Framework (Flask)', 'Le framework (Flask)', 'إطار العمل (Flask)'],
      ['A framework is a restaurant that is already built and equipped. Flask is a small framework for making websites in Python.', 'Un framework est un restaurant déjà construit et équipé. Flask est un petit framework pour créer des sites web en Python.', 'إطار العمل مطعم مبني ومجهّز من قبل. Flask إطار عمل صغير لإنشاء مواقع الويب بلغة Python.'],
      ['It does the common work for you, so you only add your own recipes. For the site of a football club, Flask receives the visitors and you write the pages.', 'Il fait le travail commun à ta place : tu ajoutes seulement tes recettes. Pour le site d’un club de foot, Flask reçoit les visiteurs et toi, tu écris les pages.', 'يقوم بالعمل المشترك بدلًا منك، فتضيف وصفاتك فقط. في موقع نادي كرة قدم، Flask يستقبل الزوار وأنت تكتب الصفحات.'],
      function (k) {
        k.box(2.0, 1.45, 1.1, 0xf6e3c5, 0, 0.75, -0.35); k.box(2.12, 0.14, 1.22, 0x7a2c6b, 0, 1.52, -0.35); k.box(0.5, 0.95, 0.06, 0x7a4a24, 0.6, 0.5, 0.23); k.ball(0.05, 0xf2c230, 0.44, 0.5, 0.28); k.box(0.95, 0.6, 0.06, 0xbfe3ff, -0.4, 0.62, 0.23); k.box(0.04, 0.6, 0.08, 0xffffff, -0.4, 0.62, 0.24);
        var i; for (i = 0; i < 8; i++) k.box(0.25, 0.06, 0.55, i % 2 ? 0xffffff : 0xa13d8e, -0.88 + i * 0.25, 1.12, 0.42, { rx: 0.45 });
        k.box(1.5, 0.48, 0.1, 0x1d2b45, 0, 1.86, 0); k.txt('Flask', 1.4, 0.44, 0, 1.86, 0.06); [-0.75, 0.3].forEach(function (x) { k.cyl(0.13, 0.22, 0xb5562f, x, 0.11, 0.62, { r2: 0.17 }); k.ball(0.18, 0x3c8a4a, x, 0.36, 0.62); });
      }, null, null, { s: [42] }),
    PART(['Visitor (browser)', 'Le visiteur (navigateur)', 'الزائر (المتصفح)'],
      ['The visitor is the customer at the table. On the web, the customer uses a browser, such as Firefox or Chrome, on a phone or a computer.', 'Le visiteur est le client à table. Sur le web, le client utilise un navigateur, comme Firefox ou Chrome, sur un téléphone ou un ordinateur.', 'الزائر هو الزبون الجالس إلى الطاولة. على الويب يستعمل الزبون متصفحًا، مثل Firefox أو Chrome، على هاتف أو حاسوب.'],
      ['Everything starts with this person: nothing is cooked before an order. When you tap a link to read a match result, you are the visitor.', 'Tout commence avec cette personne : rien n’est cuisiné avant une commande. Quand tu touches un lien pour lire le résultat d’un match, c’est toi le visiteur.', 'كل شيء يبدأ من هذا الشخص: لا يُطبخ شيء قبل الطلب. عندما تضغط على رابط لتقرأ نتيجة مباراة، فأنت الزائر.'],
      function (k) {
        k.person(0x3f7fe8, 0, -0.55, 1.25); k.ball(0.35, 0x4a2f1c, 0, 1.62, -0.62); k.box(0.75, 1.2, 0.1, 0x8a5a2c, 0, 0.6, -1.0); k.cyl(0.88, 0.1, 0xffffff, 0, 0.78, 0.32); k.cyl(0.08, 0.72, 0x8a94a6, 0, 0.38, 0.32); k.cyl(0.4, 0.06, 0x8a94a6, 0, 0.04, 0.32);
        k.box(0.8, 0.05, 0.42, 0x3b465c, 0, 0.86, 0.38); var q = sub(k, 0, 1.08, 0.62, 0.25); q.box(0.8, 0.5, 0.05, 0x3b465c, 0, 0, 0); q.txt('www', 0.72, 0.42, 0, 0, 0.03, { bg: '#e8f1ff', fg: '#2f6fd0' });
      }, null, null, { s: [42] }),
    PART(['Request', 'La requête', 'الطلب'],
      ['The request is the order note. It says which page the visitor wants, and it can carry what they typed in a form.', 'La requête est le bon de commande. Elle dit quelle page le visiteur veut, et elle peut transporter ce qu’il a écrit dans un formulaire.', 'الطلب هو ورقة الطلبية. يقول أي صفحة يريدها الزائر، ويمكنه أن يحمل ما كتبه في نموذج.'],
      ['It carries the wish of the visitor to the server. When you type the address of a site and press Enter, your browser sends this note.', 'Elle transporte la demande du visiteur jusqu’au serveur. Quand tu tapes l’adresse d’un site et que tu appuies sur Entrée, ton navigateur envoie ce papier.', 'يحمل رغبة الزائر إلى الخادم. عندما تكتب عنوان موقع وتضغط على مفتاح الإدخال، يرسل متصفحك هذه الورقة.'],
      function (k) {
        k.box(1.55, 2.0, 0.1, 0x8a5a2c, 0, 1.1, 0, { rx: -0.12 }); var q = sub(k, 0, 1.08, 0.08, -0.12); q.box(1.35, 1.7, 0.03, 0xffffff, 0, -0.05, 0); q.box(0.6, 0.18, 0.12, 0x9aa5b8, 0, 0.92, 0.02, { m: 1 }); q.txt('GET', 0.9, 0.42, 0, 0.5, 0.025, { fg: '#a13d8e' }); q.txt('/about', 1.2, 0.42, 0, 0.12, 0.025, { fg: '#1d2b45', mono: 1 }); [-0.3, -0.5, -0.7].forEach(function (y, i) { q.box(i === 2 ? 0.6 : 1.0, 0.05, 0.02, 0xc9cfda, i === 2 ? -0.2 : 0, y, 0.02); });
        k.box(1.3, 0.12, 0.7, 0x5b3a1c, 0, 0.06, 0); k.cyl(0.05, 1.1, 0xf2c230, 0.92, 0.72, 0.25, { rz: -0.15 }); k.cyl(0.05, 0.14, 0x1d2b45, 0.83, 0.12, 0.25, { r2: 0, rz: PI - 0.15 });
      }, null, null, { s: [42, 43] }),
    PART(['Route', 'La route', 'المسار (route)'],
      ['The route is the waiter. It looks at the address on the note and knows which cook must prepare it.', 'La route est le serveur du restaurant. Elle regarde l’adresse sur le bon et sait quel cuisinier doit la préparer.', 'المسار (route) هو النادل. ينظر إلى العنوان المكتوب على الورقة ويعرف أي طاهٍ يجب أن يحضّرها.'],
      ['It links an address to a function: /about goes to the function about( ). If you type a wrong address, no route matches and you see "404": page not found.', 'Elle relie une adresse à une fonction : /about va vers la fonction about( ). Si tu tapes une mauvaise adresse, aucune route ne correspond et tu vois « 404 » : page introuvable.', 'يربط عنوانًا بدالة: ‎/about‎ يذهب إلى الدالة ‎about( )‎. إذا كتبت عنوانًا خاطئًا، فلا يوجد مسار مناسب وترى «404»: الصفحة غير موجودة.'],
      function (k) {
        k.person(0x2b3448, -0.3, 0, 1.4); k.box(0.3, 0.55, 0.05, 0xffffff, -0.3, 0.95, 0.36, { rx: -0.13 }); k.box(0.24, 0.1, 0.08, 0xc2413b, -0.3, 1.32, 0.33); k.ball(0.385, 0x2a1a10, -0.3, 1.77, -0.06); k.ball(0.36, 0xf0c29a, -0.3, 1.7, 0.05);
        arm(k, 0x2b3448, [[-0.02, 1.2, 0.05], [0.2, 0.98, 0.25], [0.45, 1.12, 0.35]]); k.cyl(0.42, 0.05, 0xc5ccd8, 0.55, 1.22, 0.35, { m: 1 }); k.cyl(0.3, 0.02, 0xffffff, 0.55, 1.26, 0.35); k.ball(0.26, 0xd9dfe8, 0.55, 1.27, 0.35, { m: 1 }); k.ball(0.05, 0xf2c230, 0.55, 1.55, 0.35);
        arm(k, 0x2b3448, [[-0.58, 1.2, 0.05], [-0.78, 0.95, 0.15], [-0.7, 0.75, 0.3]]); k.cyl(0.05, 0.7, 0x8a5a2c, 0.62, 0.35, 0.7); k.box(0.95, 0.34, 0.07, 0xa13d8e, 0.55, 0.65, 0.75); k.txt('/about', 0.92, 0.3, 0.55, 0.65, 0.79, { mono: 1 });
      }, null, null, { s: [42] }),
    PART(['Function', 'La fonction', 'الدالة'],
      ['The function is the cook. It receives the order, does the work step by step and gives back a finished page.', 'La fonction est le cuisinier. Elle reçoit la commande, fait le travail étape par étape et rend une page terminée.', 'الدالة هي الطاهي. تستقبل الطلبية وتقوم بالعمل خطوة بخطوة ثم ترجع صفحة جاهزة.'],
      ['Each page has its own function, so the code stays tidy. On a cinema site, one function prepares the list of films, another one prepares the prices.', 'Chaque page a sa fonction, donc le code reste bien rangé. Sur le site d’un cinéma, une fonction prépare la liste des films, une autre prépare les prix.', 'لكل صفحة دالتها، فتبقى الشفرة مرتبة. في موقع سينما، دالة تحضّر قائمة الأفلام ودالة أخرى تحضّر الأسعار.'],
      function (k) {
        k.person(0xffffff, -0.35, -0.4, 1.35); k.cyl(0.27, 0.22, 0xffffff, -0.35, 1.98, -0.4); [[-0.17, 0], [0.17, 0], [0, 0.15], [0, -0.12]].forEach(function (p) { k.ball(0.2, 0xffffff, -0.35 + p[0], 2.14, -0.4 + p[1]); }); k.box(0.2, 0.1, 0.08, 0xa13d8e, -0.35, 1.28, -0.1);
        k.box(1.9, 0.72, 0.75, 0x9aa5b8, 0.05, 0.36, 0.45); k.box(1.96, 0.07, 0.82, 0x2b3448, 0.05, 0.75, 0.45); k.box(0.8, 0.4, 0.04, 0x1d2b45, -0.35, 0.34, 0.84); [0.35, 0.55, 0.75].forEach(function (x) { k.cyl(0.055, 0.05, 0xc2413b, x, 0.55, 0.84, { ax: 'z' }); }); k.txt('def', 0.6, 0.3, -0.35, 0.34, 0.87, { mono: 1, fg: '#ffd27a' });
        k.cyl(0.32, 0.34, 0xc2413b, 0.55, 0.96, 0.45); k.cyl(0.29, 0.02, 0xf2a93b, 0.55, 1.13, 0.45); k.cyl(0.025, 0.6, 0x8a5a2c, 0.45, 1.35, 0.4, { rz: 0.5 }); k.cyl(0.24, 0.08, 0x3b465c, -0.4, 0.83, 0.5); arm(k, 0xffffff, [[-0.05, 1.15, -0.35], [0.12, 1.25, 0], [0.32, 1.55, 0.36]]);
      }, null, null, { s: [42] }),
    PART(['Database', 'La base de données', 'قاعدة البيانات'],
      ['The database is the big cupboard of the restaurant. Everything is kept there in tables, with rows, even when the lights are off.', 'La base de données est le grand placard du restaurant. Tout y est rangé dans des tables, avec des lignes, même quand la lumière est éteinte.', 'قاعدة البيانات هي خزانة المطعم الكبيرة. كل شيء محفوظ فيها داخل جداول وأسطر، حتى عندما تنطفئ الأضواء.'],
      ['It keeps the information for next time. In a guest book, INSERT adds a message, commit( ) saves it for good, and tomorrow it is still there.', 'Elle garde les informations pour la prochaine fois. Dans un livre d’or, INSERT ajoute un message, commit( ) l’enregistre pour de bon, et demain il est toujours là.', 'تحتفظ بالمعلومات للمرة القادمة. في سجل الزوار، INSERT تضيف رسالة، و‎commit( )‎ تحفظها بشكل نهائي، وتبقى موجودة غدًا.'],
      function (k) {
        k.box(1.7, 2.1, 0.85, 0x8a5a2c, 0, 1.05, -0.2); k.box(1.82, 0.12, 0.96, 0x5b3a1c, 0, 2.12, -0.2);
        [0.38, 0.95, 1.52].forEach(function (y, r) { k.box(1.5, 0.5, 0.1, 0xb98148, 0, y, 0.22); k.box(0.4, 0.07, 0.08, 0xf2c230, 0.45, y, 0.3); k.box(0.8, 0.3, 0.02, 0xffffff, -0.25, y, 0.28); k.txt(['1  Sara', '2  Adam', '3  Lina'][2 - r], 0.78, 0.28, -0.25, y, 0.295, { fg: '#1d2b45' }); });
        k.cyl(0.34, 0.12, 0xa13d8e, 0, 2.26, -0.2); k.cyl(0.34, 0.12, 0xc76bb6, 0, 2.4, -0.2);
      }, null, null, { s: [43] }),
    PART(['Template', 'Le modèle (template)', 'القالب'],
      ['The template is a plate with empty places. The shape is always the same, only the content changes.', 'Le modèle est une assiette avec des places vides. La forme est toujours la même, seul le contenu change.', 'القالب طبق فيه أماكن فارغة. الشكل يبقى نفسه دائمًا، والمحتوى وحده يتغير.'],
      ['You draw the page once and use it for everybody. "Hello, {{name}}" becomes "Hello, Sara" for Sara and "Hello, Adam" for Adam.', 'Tu dessines la page une fois et tu l’utilises pour tout le monde. « Hello, {{name}} » devient « Hello, Sara » pour Sara et « Hello, Adam » pour Adam.', 'ترسم الصفحة مرة واحدة وتستعملها للجميع. «Hello, ‎{{name}}‎» تصبح «Hello, Sara» من أجل Sara و«Hello, Adam» من أجل Adam.'],
      function (k) {
        var q = sub(k, 0, 1.12, 0, -0.4); q.box(2.0, 1.65, 0.12, 0xe3e8f0, 0, 0, 0); q.box(1.84, 0.34, 0.05, 0xa13d8e, 0, 0.58, 0.07); q.txt('Hello,', 0.8, 0.3, -0.45, 0.58, 0.1); q.box(0.8, 0.24, 0.04, 0x4c1d43, 0.42, 0.58, 0.085); q.txt('{{ }}', 0.6, 0.22, 0.42, 0.58, 0.11, { mono: 1, fg: '#ffd27a' });
        [[-0.48, -0.12, 0.8, 0.8], [0.48, 0.1, 0.8, 0.36], [0.48, -0.34, 0.8, 0.36]].forEach(function (b) { q.box(b[2], b[3], 0.04, 0x8a94a6, b[0], b[1], 0.06); q.box(b[2] - 0.12, b[3] - 0.12, 0.03, 0xc3cad6, b[0], b[1], 0.075); }); 
        k.box(1.4, 0.12, 0.9, 0x5b6472, 0, 0.06, 0); [-0.5, 0.5].forEach(function (x) { k.box(0.1, 1.3, 0.1, 0x5b6472, x, 0.7, -0.38); });
      }, null, null, { s: [42] }),
    PART(['Response', 'La réponse', 'الاستجابة'],
      ['The response is the finished plate that goes back to the table. On the web, it is the page that your browser shows.', 'La réponse est l’assiette terminée qui retourne à table. Sur le web, c’est la page que ton navigateur affiche.', 'الاستجابة هي الطبق الجاهز الذي يعود إلى الطاولة. على الويب، هي الصفحة التي يعرضها متصفحك.'],
      ['It gives the visitor what they asked for. You ask for the weather of your city, and half a second later the page with the sun and 24° is there.', 'Elle donne au visiteur ce qu’il a demandé. Tu demandes la météo de ta ville et, une demi-seconde après, la page avec le soleil et 24° est là.', 'تعطي الزائر ما طلبه. تطلب حالة الطقس في مدينتك، وبعد نصف ثانية تظهر الصفحة مع الشمس و‎24°‎.'],
      function (k) {
        k.cyl(1.05, 0.06, 0xc5ccd8, 0, 0.12, 0, { m: 1 }); k.cyl(0.55, 0.1, 0xffffff, 0, 0.2, 0, { r2: 0.88 }); k.box(1.5, 1.15, 0.08, 0xffffff, 0, 0.9, 0); k.box(1.5, 0.2, 0.1, 0xa13d8e, 0, 1.42, 0); [-0.64, -0.52, -0.4].forEach(function (x, i) { k.ball(0.04, [0xff6b61, 0xf2c230, 0x35d07f][i], x, 1.42, 0.06); });
        k.cyl(0.2, 0.05, 0xf2b01e, -0.4, 0.98, 0.05, { ax: 'z' }); var i; for (i = 0; i < 8; i++) k.box(0.1, 0.035, 0.03, 0xf2b01e, -0.4 + Math.cos(i * PI / 4) * 0.29, 0.98 + Math.sin(i * PI / 4) * 0.29, 0.05, { rz: i * PI / 4 }); k.txt('24°', 0.65, 0.42, 0.35, 1.0, 0.05, { fg: '#1d2b45' }); [0.6, 0.48].forEach(function (y) { k.box(1.2, 0.05, 0.02, 0xc9cfda, 0, y, 0.045); });
        [[-0.75, 0.5], [0.75, 0.5], [0.0, 0.72]].forEach(function (p) { k.ball(0.09, 0x3c8a4a, p[0], 0.28, p[1]); }); k.cyl(0.07, 0.05, 0x35a860, 0.62, 1.42, 0.04, { ax: 'z' });
      }, null, null, { s: [42, 43] }),
    PART(['Commit (Git)', 'Le commit (Git)', 'الحفظة (commit)'],
      ['A commit is a photo of your whole project, with a short message. Git is the program that takes the photos and keeps them in order.', 'Un commit est une photo de tout ton projet, avec un petit message. Git est le programme qui prend les photos et les garde dans l’ordre.', 'الحفظة (commit) صورة لمشروعك كله مع رسالة قصيرة. وGit هو البرنامج الذي يلتقط الصور ويحفظها بالترتيب.'],
      ['You can always go back, like with a save point in a game. Your page is broken on Friday? Go back to the photo of Thursday.', 'Tu peux toujours revenir en arrière, comme avec un point de sauvegarde dans un jeu. Ta page est cassée vendredi ? Reviens à la photo de jeudi.', 'يمكنك دائمًا الرجوع إلى الوراء، مثل نقطة حفظ في لعبة. تعطلت صفحتك يوم الجمعة؟ ارجع إلى صورة يوم الخميس.'],
      function (k) {
        [[-0.55, -0.25], [0.55, -0.25], [0, 0.45]].forEach(function (p) { k.tube([[0, 1.0, 0], [p[0] * 0.6, 0.5, p[1] * 0.6], [p[0], 0.02, p[1]]], 0.045, 0x3b465c); }); k.box(1.35, 0.85, 0.5, 0x2b3448, 0, 1.4, 0); k.box(1.37, 0.22, 0.52, 0xa13d8e, 0, 1.32, 0); k.box(0.5, 0.2, 0.36, 0x2b3448, 0, 1.9, 0); k.cyl(0.09, 0.1, 0xe23b3b, 0.5, 1.87, 0);
        k.cyl(0.36, 0.22, 0xc5ccd8, 0, 1.38, 0.32, { ax: 'z', m: 1 }); k.cyl(0.29, 0.26, 0x1d2b45, 0, 1.38, 0.32, { ax: 'z' }); k.cyl(0.19, 0.28, 0x5b8fd8, 0, 1.38, 0.32, { ax: 'z' }); k.ball(0.05, 0xffffff, -0.07, 1.45, 0.46); k.box(0.24, 0.14, 0.05, 0xfff6c9, -0.48, 1.68, 0.25);
        [[-0.72, 0.62, 0.25, 'v1'], [0.72, 0.62, -0.25, 'v2']].forEach(function (f) { var q = sub(k, f[0], 0.4, f[1], -0.3, 0, f[2] * 0.4); q.box(0.6, 0.7, 0.04, 0xffffff, 0, 0, 0); q.txt(f[3], 0.48, 0.44, 0, 0.07, 0.03, { bg: '#d9e8ff', fg: '#2f6fd0' }); });
      }, null, null, { s: [41] }),
    PART(['GitHub (push)', 'GitHub (push)', 'GitHub (push)'],
      ['GitHub is a website where projects are kept on the internet. Push means: send my commits up there.', 'GitHub est un site web où les projets sont gardés sur internet. Push veut dire : envoie mes commits là-haut.', 'GitHub موقع تُحفظ فيه المشاريع على الإنترنت. وpush تعني: أرسل حفظاتي (commits) إلى هناك.'],
      ['You can show your work and work with others. Your computer breaks? The project is still online. Never send passwords there.', 'Tu peux montrer ton travail et travailler à plusieurs. Ton ordinateur tombe en panne ? Le projet est toujours en ligne. N’y envoie jamais de mots de passe.', 'يمكنك أن تعرض عملك وأن تعمل مع الآخرين. تعطّل حاسوبك؟ المشروع ما زال على الإنترنت. لا ترسل كلمات المرور إلى هناك أبدًا.'],
      function (k) {
        [[-0.6, 1.6, 0.36], [0, 1.8, 0.52], [0.6, 1.62, 0.38], [-0.28, 1.5, 0.36], [0.3, 1.5, 0.36]].forEach(function (b) { k.ball(b[2], 0xeaf3ff, b[0], b[1], 0); }); k.txt('GitHub', 1.25, 0.42, 0, 1.68, 0.56, { fg: '#1d2b45' });
        k.box(1.0, 0.1, 0.62, 0x3b465c, 0, 0.06, 0.35); var q = sub(k, 0, 0.36, 0.0, -0.15); q.box(1.0, 0.58, 0.06, 0x3b465c, 0, 0, 0); q.txt('git push', 0.9, 0.48, 0, 0, 0.04, { bg: '#101828', fg: '#9fe0c3', mono: 1 }); [-0.75, 0.75].forEach(function (x) { arrow(k, 0x1b9f5a, x, 0.72, 0.1, 0.55, PI / 2, 0.07); });
      }, null, null, { s: [41] }),
    PART(['Other frameworks', 'Les autres frameworks', 'أطر عمل أخرى'],
      ['There are other restaurants in the country. React is for web pages that react to clicks (JavaScript), Spring Boot for large services (Java), Qt for desktop programs (C++).', 'Il y a d’autres restaurants dans le pays. React sert aux pages web interactives (JavaScript), Spring Boot aux grands services (Java), Qt aux programmes de bureau (C++).', 'هناك مطاعم أخرى في البلد: React لصفحات الويب التفاعلية (JavaScript)، وSpring Boot للخدمات الكبيرة (Java)، وQt لبرامج سطح المكتب (‎C++‎).'],
      ['Knowing them helps you to choose the right tool later. A bank may choose Spring Boot, while your small first site is happy with Flask. One is enough to start.', 'Les connaître t’aide à choisir le bon outil plus tard. Une banque peut choisir Spring Boot, alors que ton premier petit site est très bien avec Flask. Un seul suffit pour commencer.', 'معرفتها تساعدك على اختيار الأداة المناسبة لاحقًا. قد يختار بنك Spring Boot، بينما يكفي Flask لموقعك الصغير الأول. واحد يكفي للبداية.'],
      function (k) {
        k.cyl(0.3, 0.1, 0x8a94a6, 0, 0.05, 0); k.cyl(0.08, 2.2, 0x8a5a2c, 0, 1.1, 0); k.ball(0.13, 0xf2c230, 0, 2.25, 0);
        [['React', 0x2f8fc4, 1.88, 1], ['Spring Boot', 0x4f9a3a, 1.38, -1], ['Qt', 0x2b3448, 0.88, 1]].forEach(function (b) { var d = b[3], x = d * 0.25; k.box(1.3, 0.38, 0.1, b[1], x, b[2], 0.12); k.box(0.27, 0.27, 0.098, b[1], x + d * 0.65, b[2], 0.12, { rz: PI / 4 }); k.txt(b[0], 1.2, 0.32, x, b[2], 0.18); });
        [[-0.7, 0.45, 0xf2a93b], [0.7, 0.5, 0xa13d8e], [0, 0.78, 0x3f7fe8]].forEach(function (h) { k.box(0.42, 0.3, 0.32, 0xf6e3c5, h[0], 0.15, h[1]); k.cyl(0.34, 0.2, h[2], h[0], 0.4, h[1], { r2: 0, seg: 4, ry: PI / 4 }); });
      }, null, null, { s: [44] })
  ]
};
})();
