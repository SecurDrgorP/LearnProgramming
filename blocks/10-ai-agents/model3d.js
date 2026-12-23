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
  title: ['The workshop of the AI agent', 'L’atelier de l’agent IA', 'ورشة وكيل الذكاء الاصطناعي'],
  intro: ['You are the boss, the AI agent is a fast worker. Follow the arrows to see how a job goes from your request to a first version that works.', 'Tu es le chef, l’agent IA est un ouvrier rapide. Suis les flèches pour voir comment un travail passe de ta demande à une première version qui fonctionne.', 'أنت رئيس الورشة، ووكيل الذكاء الاصطناعي عامل سريع. اتبع الأسهم لترى كيف ينتقل العمل من طلبك إلى نسخة أولى تعمل.'],
  color: '#4b3fbf', view: { t: 0.14, p: 1.0, r: 15.5, at: [0, 0.6, 0] }, path: true, names: true,
  parts: [
    PART(['You, the boss', 'Toi, le chef', 'أنت، رئيس الورشة'],
      ['You are the architect of the project. You choose what to build, and you stay responsible for the result.', 'Tu es l’architecte du projet. Tu choisis ce qu’il faut construire et tu restes responsable du résultat.', 'أنت المهندس المعماري للمشروع. تختار ما يجب بناؤه، وتبقى مسؤولًا عن النتيجة.'],
      ['The agent is fast, but it does not know what you really need. For the site of your cousin’s shop, you decide on the pages, the colours and what must stay private.', 'L’agent est rapide, mais il ne sait pas ce dont tu as vraiment besoin. Pour le site du magasin de ton cousin, c’est toi qui décides des pages, des couleurs et de ce qui doit rester privé.', 'الوكيل سريع، لكنه لا يعرف ما تحتاج إليه حقًا. في موقع متجر قريبك، أنت من يقرر الصفحات والألوان وما يجب أن يبقى خاصًا.'],
      function (k) {
        k.person(0x3f7fe8, 0, -0.25, 1.35); k.ball(0.385, 0xf2b01e, 0, 1.72, -0.25); k.cyl(0.46, 0.05, 0xf2b01e, 0, 1.72, -0.2); k.ball(0.35, 0xf0c29a, 0, 1.6, -0.18); [-0.12, 0.12].forEach(function (x) { k.ball(0.04, 0x1d2b45, x, 1.6, 0.16); });
        [-1, 1].forEach(function (d) { k.tube([[d * 0.27, 1.15, -0.2], [d * 0.55, 0.95, 0.1], [d * 0.6, 0.95, 0.42]], 0.075, 0x3f7fe8); k.ball(0.1, 0xf0c29a, d * 0.6, 0.95, 0.46); });
        var q = sub(k, 0, 0.88, 0.55, -0.35); q.box(1.25, 0.75, 0.04, 0x2459a8, 0, 0, 0); [[0.6, 0.03, 0, -0.25], [0.6, 0.03, 0, 0.05], [0.03, 0.3, -0.29, -0.1], [0.03, 0.3, 0.29, -0.1], [0.03, 0.17, 0, -0.17]].forEach(function (l) { q.box(l[0], l[1], 0.02, 0xffffff, l[2], l[3], 0.03); }); q.box(0.38, 0.03, 0.02, 0xffffff, -0.16, 0.15, 0.03, { rz: 0.55 }); q.box(0.38, 0.03, 0.02, 0xffffff, 0.16, 0.15, 0.03, { rz: -0.55 });
      }, null, null, { s: [45, 48] }),
    PART(['Request (prompt)', 'La demande (prompt)', 'الطلب (prompt)'],
      ['The prompt is the work order that you write to the AI. A good one has a goal (the target), a context (the folder) and limits (the stop sign).', 'Le prompt est l’ordre de travail que tu écris à l’IA. Un bon prompt a un but (la cible), un contexte (le dossier) et des limites (le panneau stop).', 'الطلب (prompt) هو أمر العمل الذي تكتبه للذكاء الاصطناعي. الطلب الجيد فيه هدف (لوحة التصويب) وسياق (المجلد) وحدود (إشارة قف).'],
      ['It tells the AI where to go, like the address you give to a taxi. "Make my site better" is vague; "add a clear all button in todo.html, change only this file" is clear.', 'Il dit à l’IA où aller, comme l’adresse que tu donnes au taxi. « Améliore mon site » est vague ; « ajoute un bouton pour tout effacer dans todo.html, ne change que ce fichier » est clair.', 'يخبر الذكاء الاصطناعي إلى أين يذهب، مثل العنوان الذي تعطيه لسائق سيارة أجرة. «حسّن موقعي» طلب غامض، أما «أضف زرًا لمسح الكل في todo.html ولا تغيّر إلا هذا الملف» فهو واضح.'],
      function (k) {
        k.box(1.3, 0.12, 0.7, 0x5b3a1c, 0, 0.06, 0); var q = sub(k, 0, 1.1, 0, -0.14), i; q.box(1.55, 2.0, 0.1, 0x8a5a2c, 0, 0, 0); q.box(1.36, 1.75, 0.03, 0xffffff, 0, -0.05, 0.06); q.box(0.6, 0.18, 0.12, 0x9aa5b8, 0, 0.9, 0.06, { m: 1 });
        [0.45, -0.07, -0.59].forEach(function (y) { q.box(0.68, 0.06, 0.02, 0x7d879a, 0.24, y + 0.08, 0.08); q.box(0.5, 0.06, 0.02, 0xc9cfda, 0.15, y - 0.08, 0.08); });
        [[0.21, 0xc2413b], [0.14, 0xffffff], [0.075, 0xc2413b]].forEach(function (r, n) { q.cyl(r[0], 0.03 + n * 0.02, r[1], -0.4, 0.45, 0.09, { ax: 'z' }); });
        q.box(0.4, 0.28, 0.05, 0xf2b01e, -0.4, -0.09, 0.09); q.box(0.18, 0.08, 0.05, 0xf2b01e, -0.5, 0.07, 0.09); q.cyl(0.22, 0.05, 0xc2413b, -0.4, -0.59, 0.09, { ax: 'z', seg: 8 }); q.box(0.27, 0.07, 0.03, 0xffffff, -0.4, -0.59, 0.12);
        k.cyl(0.05, 1.1, 0xf2a93b, 0.93, 0.68, 0.2, { rz: -0.12 });
      }, null, null, { s: [46] }),
    PART(['Context', 'Le contexte', 'السياق'],
      ['The context is the open folder on the workbench: everything the AI must know to do the job, such as your files and your rules.', 'Le contexte est le dossier ouvert sur l’établi : tout ce que l’IA doit savoir pour faire le travail, comme tes fichiers et tes règles.', 'السياق هو المجلد المفتوح على طاولة العمل: كل ما يجب أن يعرفه الذكاء الاصطناعي لإنجاز العمل، مثل ملفاتك وقواعدك.'],
      ['Without it, the AI guesses. Ask a friend to buy shoes for you without your size and you get the same problem. Never put passwords in it.', 'Sans lui, l’IA devine. Demande à un ami de t’acheter des chaussures sans donner ta pointure, et tu auras le même problème. N’y mets jamais de mots de passe.', 'بدونه يخمّن الذكاء الاصطناعي. اطلب من صديق أن يشتري لك حذاءً دون أن تعطيه المقاس، وستقع في نفس المشكلة. لا تضع فيه كلمات المرور أبدًا.'],
      function (k) {
        k.box(2.0, 1.3, 0.1, 0xd9951a, 0, 0.78, -0.4, { rx: -0.12 }); k.box(0.7, 0.2, 0.1, 0xd9951a, -0.62, 1.48, -0.48, { rx: -0.12 });
        [['.html', 0xe0584f, -0.55, 1.42, -0.27, 0.1], ['.css', 0x3f7fe8, 0.05, 1.55, -0.18, 0], ['.js', 0xf2b01e, 0.6, 1.38, -0.08, -0.1]].forEach(function (f) { var q = sub(k, f[2], f[3] - 0.4, f[4], -0.12, 0, f[5]); q.box(0.74, 1.1, 0.04, 0xffffff, 0, 0, 0); q.box(0.74, 0.32, 0.05, f[1], 0, 0.34, 0.005); q.txt(f[0], 0.7, 0.3, 0, 0.34, 0.035, { mono: 1 }); [0.06, -0.06].forEach(function (y) { q.box(0.5, 0.04, 0.02, 0xb9c1ce, 0, y, 0.02); }); });
        k.box(2.0, 0.95, 0.1, 0xf2b84a, 0, 0.5, 0.22, { rx: 0.3 }); k.box(1.9, 0.08, 0.7, 0xd9951a, 0, 0.05, -0.1);
      }, null, null, { s: [46] }),
    PART(['AI model', 'Le modèle d’IA', 'نموذج الذكاء الاصطناعي'],
      ['The model is the brain of the robot. It has read an enormous number of texts, and it writes the next words from what it learned.', 'Le modèle est le cerveau du robot. Il a lu une quantité énorme de textes et il écrit les mots suivants à partir de ce qu’il a appris.', 'النموذج هو دماغ الروبوت. قرأ كمية هائلة من النصوص، ويكتب الكلمات التالية انطلاقًا مما تعلّمه.'],
      ['It understands your request and proposes an answer or some code. But it can be wrong and still sound sure, like a friend who gives you a false direction with a big smile.', 'Il comprend ta demande et propose une réponse ou du code. Mais il peut se tromper en ayant l’air sûr de lui, comme un ami qui t’indique un mauvais chemin avec un grand sourire.', 'يفهم طلبك ويقترح جوابًا أو شفرة. لكنه قد يخطئ وهو يبدو واثقًا، مثل صديق يدلّك على طريق خاطئ بابتسامة عريضة.'],
      function (k) {
        k.box(1.15, 0.8, 0.7, 0x9fb0cc, 0, 0.45, 0); k.box(0.6, 0.36, 0.06, 0x1d2b45, 0, 0.5, 0.36); k.txt('AI', 0.5, 0.34, 0, 0.5, 0.4, { fg: '#9fe0c3' }); k.cyl(0.18, 0.16, 0x5b6472, 0, 0.92, 0); [-0.7, 0.7].forEach(function (x) { k.cyl(0.1, 0.55, 0x5b6472, x, 0.5, 0); k.ball(0.13, 0x4b3fbf, x, 0.2, 0); });
        k.box(1.25, 0.62, 0.85, 0xc9d5ea, 0, 1.28, 0); [-0.28, 0.28].forEach(function (x) { k.cyl(0.14, 0.06, 0x1d2b45, x, 1.33, 0.43, { ax: 'z' }); k.cyl(0.09, 0.08, 0x5fe0ff, x, 1.33, 0.44, { ax: 'z' }); }); k.box(0.4, 0.05, 0.04, 0x1d2b45, 0, 1.1, 0.44); [-0.68, 0.68].forEach(function (x) { k.cyl(0.15, 0.14, 0x4b3fbf, x, 1.28, 0, { ax: 'x' }); });
        [[-0.19, 0.12], [-0.21, -0.14], [0.19, 0.12], [0.21, -0.14]].forEach(function (p) { k.ball(0.22, 0xf08aa8, p[0], 1.76, p[1]); }); [[-0.13, 0], [0.13, 0]].forEach(function (p) { k.ball(0.22, 0xf5a0ba, p[0], 1.88, p[1]); }); k.ball(0.53, 0xcfe8ff, 0, 1.72, 0, { o: 0.28 });
      }, null, null, { s: [45] }),
    PART(['Plan', 'Le plan', 'الخطة'],
      ['The plan is the list of steps that the agent shows you before it touches anything.', 'Le plan est la liste des étapes que l’agent te montre avant de toucher à quoi que ce soit.', 'الخطة هي قائمة الخطوات التي يعرضها عليك الوكيل قبل أن يلمس أي شيء.'],
      ['You can correct a bad idea while it is still cheap. A mechanic tells you what they will repair and the price before opening the engine: ask for the same.', 'Tu peux corriger une mauvaise idée avant qu’elle coûte cher. Un garagiste te dit ce qu’il va réparer et le prix avant d’ouvrir le moteur : demande la même chose.', 'يمكنك تصحيح فكرة سيئة قبل أن تصبح مكلفة. الميكانيكي يخبرك بما سيصلحه وبالثمن قبل أن يفتح المحرك: اطلب الشيء نفسه.'],
      function (k) {
        [-0.8, 0.8].forEach(function (x) { k.box(0.09, 2.1, 0.09, 0x8a5a2c, x, 1.05, -0.12, { rx: -0.05 }); }); k.box(1.9, 1.5, 0.1, 0x8a5a2c, 0, 1.35, 0); k.box(1.76, 1.36, 0.04, 0xffffff, 0, 1.35, 0.05); k.box(1.4, 0.07, 0.16, 0x8a5a2c, 0, 0.57, 0.08); k.cyl(0.04, 0.35, 0xc2413b, -0.3, 0.64, 0.1, { ax: 'x' });
        [1.78, 1.35, 0.92].forEach(function (y, i) { k.cyl(0.17, 0.04, [0x1b9f5a, 0xf2a93b, 0x9aa5b8][i], -0.6, y, 0.09, { ax: 'z' }); k.txt(String(i + 1), 0.26, 0.26, -0.6, y, 0.12); k.box(0.7, 0.07, 0.02, 0x5b6472, 0.02, y, 0.08); k.box(0.26, 0.26, 0.02, 0x4b3fbf, 0.64, y, 0.08); k.box(0.2, 0.2, 0.03, 0xffffff, 0.64, y, 0.085); if (!i) k.txt('✓', 0.32, 0.32, 0.66, y + 0.03, 0.11, { fg: '#1b9f5a' }); if (i < 2) k.box(0.04, 0.12, 0.02, 0x9aa5b8, -0.6, y - 0.215, 0.08); });
      }, null, null, { s: [46] }),
    PART(['Permission', 'La permission', 'الإذن'],
      ['The permission is a gate with a guard. The agent stops there and asks you: may I do this?', 'La permission est une barrière avec un gardien. L’agent s’y arrête et te demande : est-ce que je peux faire ça ?', 'الإذن حاجز مع حارس. يتوقف الوكيل عنده ويسألك: هل يمكنني فعل هذا؟'],
      ['It keeps you in control. Your phone does the same when an app asks to use the camera: read the question, then say yes or no.', 'Elle te laisse le contrôle. Ton téléphone fait pareil quand une appli demande à utiliser la caméra : lis la question, puis réponds oui ou non.', 'يُبقي التحكم في يدك. هاتفك يفعل الشيء نفسه عندما يطلب تطبيق استعمال الكاميرا: اقرأ السؤال ثم أجب بنعم أو لا.'],
      function (k) {
        k.box(0.42, 1.0, 0.42, 0x3b465c, -0.8, 0.5, 0.1); k.box(0.5, 0.1, 0.5, 0xf2b01e, -0.8, 1.04, 0.1); var i; for (i = 0; i < 6; i++) k.box(0.31, 0.16, 0.12, i % 2 ? 0xffffff : 0xc2413b, -0.72 + i * 0.31, 0.82, 0.38); k.box(0.12, 0.8, 0.12, 0x5b6472, 0.92, 0.4, 0.38);
        k.cyl(0.06, 1.0, 0x5b6472, 0.12, 0.5, -0.35); k.cyl(0.62, 0.1, 0xc2413b, 0.12, 1.55, -0.35, { ax: 'z', seg: 8 }); k.cyl(0.54, 0.12, 0xd9534b, 0.12, 1.55, -0.35, { ax: 'z', seg: 8 });
        k.box(0.34, 0.32, 0.08, 0xffffff, 0.12, 1.4, -0.26); [-0.127, -0.042, 0.042, 0.127].forEach(function (x, n) { var h = [0.26, 0.33, 0.35, 0.28][n]; k.box(0.074, h, 0.07, 0xffffff, 0.12 + x, 1.53 + h / 2, -0.26); }); k.box(0.075, 0.26, 0.07, 0xffffff, 0.36, 1.48, -0.26, { rz: -0.6 });
        k.cyl(0.13, 0.08, 0xc2413b, -0.8, 0.72, 0.33, { ax: 'z' }); k.cyl(0.13, 0.08, 0x1b9f5a, -0.8, 0.38, 0.33, { ax: 'z' });
      }, null, null, { s: [45] }),
    PART(['The agent’s hands (tools)', 'Les mains de l’agent (outils)', 'يدا الوكيل (الأدوات)'],
      ['The tools are the arms of the robot. A chatbot only talks; an agent also acts: it opens files, writes in them and runs commands.', 'Les outils sont les bras du robot. Un chatbot parle seulement ; un agent agit aussi : il ouvre des fichiers, y écrit et lance des commandes.', 'الأدوات هي ذراعا الروبوت. روبوت الدردشة يتكلم فقط، أما الوكيل فيتصرف أيضًا: يفتح الملفات ويكتب فيها ويشغّل الأوامر.'],
      ['They do the work in your project, not only in the chat. The chatbot tells you how to add a button; the agent adds it in todo.html itself.', 'Ils font le travail dans ton projet, pas seulement dans la discussion. Le chatbot t’explique comment ajouter un bouton ; l’agent l’ajoute lui-même dans todo.html.', 'تنجز العمل داخل مشروعك، لا في المحادثة فقط. روبوت الدردشة يشرح لك كيف تضيف زرًا، أما الوكيل فيضيفه بنفسه في todo.html.'],
      function (k) {
        [-1, 1].forEach(function (d) {
          var c = 0xf2a02a, x = d * 0.72; k.cyl(0.3, 0.2, 0x3b465c, x, 0.1, -0.4); k.ball(0.19, 0x5b6472, x, 0.32, -0.4); k.cyl(0.1, 0.95, c, x + d * 0.08, 0.82, -0.4, { rz: -d * 0.17 }); k.ball(0.17, 0x5b6472, x + d * 0.16, 1.32, -0.4);
          var q = sub(k, x + d * 0.16, 1.32, -0.4, 0, -d * 0.75, 0); q.cyl(0.085, 0.8, c, 0, -0.02, 0.4, { ax: 'z' }); q.ball(0.13, 0x5b6472, 0, -0.02, 0.8); q.box(0.3, 0.08, 0.12, 0x5b6472, 0, -0.14, 0.82); [-0.12, 0.12].forEach(function (g) { q.box(0.06, 0.26, 0.1, 0x3b465c, g, -0.28, 0.82); });
        });
        k.box(1.25, 0.32, 0.75, 0x8a5a2c, 0, 0.16, 0.5); var p = sub(k, 0, 0.56, 0.45, -0.75); p.box(0.95, 0.72, 0.05, 0xffffff, 0, 0, 0); p.box(0.95, 0.2, 0.06, 0x4b3fbf, 0, 0.26, 0.005); p.txt('todo.html', 0.85, 0.18, 0, 0.26, 0.04, { mono: 1 }); p.box(0.5, 0.2, 0.05, 0x1b9f5a, 0, -0.1, 0.03); p.txt('+', 0.2, 0.2, 0, -0.1, 0.06);
      }, null, null, { s: [45] }),
    PART(['Diff', 'Le diff', 'الفروق (diff)'],
      ['A diff is a board that shows what changed: red lines with − were removed, green lines with + were added.', 'Un diff est un tableau qui montre ce qui a changé : les lignes rouges avec − ont été enlevées, les lignes vertes avec + ont été ajoutées.', 'الفروق (diff) لوحة تبيّن ما الذي تغيّر: الأسطر الحمراء مع − حُذفت، والأسطر الخضراء مع + أُضيفت.'],
      ['You read only the changes, not the whole project. Do it like with a contract before you sign: if you cannot explain a green line, do not accept it.', 'Tu lis seulement les changements, pas tout le projet. Fais comme avec un contrat avant de signer : si tu ne sais pas expliquer une ligne verte, ne l’accepte pas.', 'تقرأ التغييرات فقط، لا المشروع كله. افعل كما تفعل مع عقد قبل توقيعه: إذا لم تستطع شرح سطر أخضر، فلا تقبله.'],
      function (k) {
        k.box(2.1, 1.7, 0.12, 0x1d2b45, 0, 1.3, 0); [-0.75, 0.75].forEach(function (x) { k.box(0.1, 0.5, 0.1, 0x5b6472, x, 0.25, 0); k.box(0.14, 0.08, 0.7, 0x5b6472, x, 0.04, 0); });
        [['  color: black;', 0x33425f, '#cfd8e8'], ['- size: 12px;', 0xb8322c, '#ffffff'], ['+ size: 18px;', 0x178a4c, '#ffffff'], ['+ margin: 8px;', 0x178a4c, '#ffffff']].forEach(function (r, i) { k.box(1.94, 0.34, 0.04, r[1], 0, 1.89 - i * 0.39, 0.07); k.txt(r[0], 1.86, 0.32, 0, 1.89 - i * 0.39, 0.1, { fg: r[2], mono: 1, left: 1 }); });
      }, null, null, { s: [47] }),
    PART(['Test bench', 'Le banc d’essai', 'طاولة الاختبار'],
      ['The test bench is where you try the work before you use it: with a normal input, an empty one and a strange one (an edge case).', 'Le banc d’essai est l’endroit où tu essaies le travail avant de l’utiliser : avec une entrée normale, une entrée vide et une entrée bizarre (un cas limite).', 'طاولة الاختبار هي المكان الذي تجرّب فيه العمل قبل استعماله: بإدخال عادي، وإدخال فارغ، وإدخال غريب (حالة حدّية).'],
      ['It finds the faults before your users do. In an age box, try 20, then nothing, then "abc": the red light shows what still needs repair.', 'Il trouve les défauts avant tes utilisateurs. Dans une case « âge », essaie 20, puis rien, puis "abc" : la lumière rouge montre ce qu’il faut encore réparer.', 'يكشف العيوب قبل أن يجدها المستعملون. في خانة العمر جرّب 20، ثم لا شيء، ثم ‎"abc"‎: الضوء الأحمر يبيّن ما يحتاج إلى إصلاح.'],
      function (k) {
        k.box(2.1, 0.12, 0.95, 0x8a5a2c, 0, 0.72, 0); [[-0.93, 0.36], [0.93, 0.36], [-0.93, -0.36], [0.93, -0.36]].forEach(function (p) { k.box(0.12, 0.68, 0.12, 0x5b3a1c, p[0], 0.34, p[1]); });
        [['20', 1], ['', 1], ['abc', 0]].forEach(function (t, i) { var x = -0.68 + i * 0.68; k.box(0.56, 0.44, 0.4, 0x4b5a78, x, 1.0, 0.08); k.box(0.48, 0.32, 0.03, 0xffffff, x, 1.0, 0.29); if (t[0]) k.txt(t[0], 0.46, 0.28, x, 1.0, 0.315, { fg: '#1d2b45', mono: 1 }); k.cyl(0.04, 0.3, 0x5b6472, x, 1.36, 0.0); k.cyl(0.2, 0.12, t[1] ? 0x1b9f5a : 0xe23b3b, x, 1.68, 0.0, { ax: 'z' }); k.txt(t[1] ? '✓' : '✗', 0.3, 0.3, x, 1.69, 0.07); });
      }, null, null, { s: [47] }),
    PART(['Undo (git restore)', 'Annuler (git restore)', 'التراجع (git restore)'],
      ['Undo is the lever that goes back in time. git restore brings a file back to its last photo (commit).', 'Annuler est le levier qui remonte le temps. git restore ramène un fichier à sa dernière photo (commit).', 'التراجع رافعة تعود بك في الزمن. git restore تُرجع الملف إلى آخر صورة له (commit).'],
      ['You can let the agent try things without fear. It broke your page? One command and the page of before is back. That is why you commit before the agent starts.', 'Tu peux laisser l’agent essayer sans avoir peur. Il a cassé ta page ? Une commande, et la page d’avant est de retour. C’est pour ça que tu fais un commit avant que l’agent commence.', 'يمكنك أن تترك الوكيل يجرّب دون خوف. عطّل صفحتك؟ أمر واحد وتعود الصفحة السابقة. لهذا تقوم بعمل commit قبل أن يبدأ الوكيل.'],
      function (k) {
        k.box(1.5, 0.4, 0.9, 0x3b465c, 0, 0.2, 0.1); k.box(1.1, 0.05, 0.16, 0x10182b, 0, 0.41, 0.2); k.cyl(0.17, 0.5, 0x8a94a6, -0.05, 0.42, 0.2, { ax: 'z', m: 1 }); k.cyl(0.06, 1.1, 0xc5ccd8, -0.31, 0.92, 0.2, { rz: 0.5, m: 1 }); k.ball(0.17, 0xe23b3b, -0.6, 1.42, 0.2); k.txt('restore', 1.3, 0.3, 0, 0.19, 0.56, { mono: 1 });
        k.cyl(0.48, 0.1, 0xffffff, 0.42, 1.45, -0.35, { ax: 'z' }); k.box(0.05, 0.3, 0.03, 0x1d2b45, 0.42, 1.57, -0.28); k.box(0.22, 0.05, 0.03, 0x1d2b45, 0.33, 1.45, -0.28); k.box(0.1, 1.0, 0.1, 0x5b6472, 0.42, 0.6, -0.38);
        k.ring(0.6, 0.065, 0x4b3fbf, 0.42, 1.45, -0.35, { arc: PI * 1.5, rz: -PI * 0.9 }); var a = PI * 0.6; k.cyl(0.17, 0.32, 0x4b3fbf, 0.42 + Math.cos(a) * 0.6 - Math.sin(a) * 0.1, 1.45 + Math.sin(a) * 0.6 + Math.cos(a) * 0.1, -0.35, { r2: 0, rz: a });
      }, null, null, { s: [47] }),
    PART(['First version', 'La première version', 'النسخة الأولى'],
      ['The first version is a small app that already works, with only the most important features.', 'La première version est une petite application qui fonctionne déjà, avec seulement les fonctionnalités les plus importantes.', 'النسخة الأولى تطبيق صغير يعمل بالفعل، وفيه أهم الميزات فقط.'],
      ['You have something real to show and to improve, step by step. A to-do app first adds and ticks a task; colours and reminders come later.', 'Tu as quelque chose de réel à montrer et à améliorer, étape par étape. Une appli de tâches commence par ajouter et cocher une tâche ; les couleurs et les rappels viennent plus tard.', 'يصبح لديك شيء حقيقي تعرضه وتحسّنه خطوة بخطوة. تطبيق المهام يبدأ بإضافة مهمة ووضع علامة عليها، أما الألوان والتذكيرات فتأتي لاحقًا.'],
      function (k) {
        k.cyl(0.85, 0.16, 0xf2b01e, 0, 0.08, 0); k.cyl(0.65, 0.14, 0xffd76a, 0, 0.22, 0); k.box(1.05, 1.85, 0.14, 0x1d2b45, 0, 1.2, 0); k.box(0.93, 1.6, 0.03, 0xf4f6ff, 0, 1.22, 0.07); k.box(0.93, 0.32, 0.04, 0x4b3fbf, 0, 1.86, 0.075); k.txt('v1', 0.6, 0.3, 0, 1.86, 0.1); k.box(0.3, 0.04, 0.02, 0x7d879a, 0, 0.35, 0.08);
        [1.48, 1.16, 0.84].forEach(function (y, i) { k.box(0.2, 0.2, 0.03, i < 2 ? 0x1b9f5a : 0xb9c1ce, -0.29, y, 0.09); if (i < 2) k.txt('✓', 0.2, 0.2, -0.29, y, 0.11); k.box(0.46, 0.07, 0.02, 0x7d879a, 0.12, y, 0.09); }); k.cyl(0.13, 0.04, 0xc2413b, 0.26, 0.56, 0.09, { ax: 'z' }); k.txt('+', 0.2, 0.2, 0.26, 0.56, 0.12);
        k.cyl(0.03, 1.3, 0x8a94a6, 0.78, 0.85, 0.1); k.box(0.42, 0.28, 0.03, 0x1b9f5a, 0.99, 1.34, 0.1);
      }, null, null, { s: [48] })
  ]
};
})();
