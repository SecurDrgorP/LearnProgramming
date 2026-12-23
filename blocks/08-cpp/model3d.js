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
  title: ['C++: the street of memory', 'C++ : la rue de la mémoire', '‎C++‎: شارع الذاكرة'],
  intro: ['The memory (RAM) is like a long street of houses. Each house has an address on the door and a value inside. Click the houses, the garages, the train and the machines to discover the words of C++.', 'La mémoire (RAM) ressemble à une longue rue de maisons. Chaque maison a une adresse sur la porte et une valeur à l’intérieur. Clique sur les maisons, les garages, le train et les machines pour découvrir les mots de C++.', 'الذاكرة (RAM) تشبه شارعًا طويلًا من البيوت. لكل بيت عنوان على الباب وقيمة في الداخل. انقر على البيوت والمرائب والقطار والآلات لتكتشف كلمات ‎C++‎.'],
  color: '#3d5a80', view: { t: 0.14, p: 1.0, r: 15.5, at: [0, 0.6, 0] }, names: true,
  parts: [
    PART(['#include', '#include', '‎#include‎'],
      ['#include brings a toolbox into your program. The tools were already made by other people.', '#include apporte une boîte à outils dans ton programme. Les outils ont déjà été fabriqués par d’autres personnes.', '‎#include‎ يُحضر صندوق أدوات إلى برنامجك. الأدوات صنعها أشخاص آخرون من قبل.'],
      ['You do not build everything yourself. With #include <iostream>, your program gets cin and cout, so it can read the keyboard and write on the screen.', 'Tu ne fabriques pas tout toi-même. Avec #include <iostream>, ton programme reçoit cin et cout : il peut lire le clavier et écrire à l’écran.', 'لا تصنع كل شيء بنفسك. مع ‎#include <iostream>‎ يحصل برنامجك على cin وcout، فيستطيع القراءة من لوحة المفاتيح والكتابة على الشاشة.'],
      function (k) {
        k.box(1.8, 0.75, 0.9, 0xc2413b, 0, 0.38, 0); k.box(1.86, 0.1, 0.96, 0x8e2b27, 0, 0.78, 0); k.box(1.6, 0.04, 0.72, 0x3a1513, 0, 0.83, 0);
        [-0.8, 0.8].forEach(function (x) { k.box(0.1, 0.75, 0.12, 0x8a94a6, x, 1.15, 0); }); k.cyl(0.08, 1.75, 0x5b6472, 0, 1.52, 0, { ax: 'x' });
        k.cyl(0.05, 0.75, 0xc08a50, -0.42, 1.1, 0.16, { rz: 0.12 }); k.box(0.46, 0.2, 0.2, 0x5b6472, -0.47, 1.5, 0.2, { rz: 0.12 }); k.cyl(0.03, 0.4, 0xc5ccd8, 0.1, 1.2, 0.2, { m: 1 }); k.cyl(0.09, 0.4, 0xf2c230, 0.1, 1.45, 0.2); 
        k.box(0.12, 0.62, 0.07, 0xc5ccd8, 0.5, 1.1, 0.16, { rz: -0.15, m: 1 }); k.ring(0.14, 0.055, 0xc5ccd8, 0.57, 1.52, 0.16, { arc: PI * 1.45, rz: 2.25, m: 1 });
        k.box(1.5, 0.42, 0.04, 0xffffff, 0, 0.38, 0.46); k.txt('<iostream>', 1.45, 0.38, 0, 0.38, 0.49, { fg: '#8e2b27', mono: 1 });
      }, null, null, { s: [38] }),
    PART(['Compiler', 'Compilateur', 'المترجم'],
      ['The compiler is a translating machine. Your C++ text goes in at the top, and a program made of 0 and 1 comes out.', 'Le compilateur est une machine à traduire. Ton texte C++ entre par le haut, et un programme fait de 0 et de 1 en sort.', 'المترجم (compiler) آلة للترجمة. يدخل نص ‎C++‎ من الأعلى، ويخرج برنامج مكوّن من 0 و1.'],
      ['The processor (CPU) understands only 0 and 1, so you compile first, then you run. Many big video games are written in C++, because the translated program is very fast.', 'Le processeur ne comprend que les 0 et les 1 : tu compiles d’abord, tu exécutes ensuite. Beaucoup de grands jeux vidéo sont écrits en C++, car le programme traduit est très rapide.', 'المعالج لا يفهم إلا 0 و1، لذلك تترجم أولًا ثم تشغّل. كثير من ألعاب الفيديو الكبيرة مكتوبة بلغة ‎C++‎ لأن البرنامج المترجَم سريع جدًا.'],
      function (k) {
        k.box(1.25, 1.0, 0.95, 0x3d6fb0, -0.25, 0.62, -0.1); k.box(1.35, 0.14, 1.05, 0x27405f, -0.25, 0.08, -0.1); k.cyl(0.26, 0.36, 0x9aa5b8, -0.25, 1.3, -0.1, { r2: 0.5, m: 1 });
        k.box(0.66, 0.72, 0.03, 0xffe9a8, -0.25, 1.78, -0.1); k.txt('C++', 0.62, 0.4, -0.25, 1.88, -0.08, { fg: '#3d5a80' });
        k.gear(0.25, 0xf2c230, -0.5, 0.72, 0.42); k.gear(0.18, 0xe8edf5, -0.02, 0.88, 0.42); k.box(0.3, 0.16, 0.05, 0x35d07f, 0.0, 0.42, 0.39);
        k.box(1.1, 0.12, 0.6, 0x2b3448, 0.52, 0.42, 0.05); [0.3, 0.6, 0.9].forEach(function (x) { k.cyl(0.05, 0.62, 0x9aa5b8, x, 0.42, 0.05, { ax: 'z' }); }); k.cyl(0.05, 0.4, 0x5b6472, 0.92, 0.2, 0.05);
        k.box(0.5, 0.42, 0.44, 0x1b9f5a, 0.72, 0.7, 0.05); k.txt('01\n10', 0.46, 0.4, 0.72, 0.7, 0.28, { mono: 1 });
      }, null, null, { s: [38] }),
    PART(['cin', 'cin', 'cin'],
      ['cin is the entrance door of the program. It takes what you type on the keyboard and puts it in a variable.', 'cin est la porte d’entrée du programme. Il prend ce que tu tapes au clavier et le met dans une variable.', 'cin هو باب الدخول إلى البرنامج. يأخذ ما تكتبه على لوحة المفاتيح ويضعه في متغير.'],
      ['It lets the program listen to you. In a calculator, cin >> a waits for your number and keeps it in a. The arrows >> show the way: from the keyboard to the box.', 'Il permet au programme de t’écouter. Dans une calculatrice, cin >> a attend ton nombre et le garde dans a. Les flèches >> montrent le chemin : du clavier vers la boîte.', 'يسمح للبرنامج بأن يستمع إليك. في آلة حاسبة، ‎cin >> a‎ ينتظر العدد الذي تكتبه ويحفظه في a. الأسهم ‎>>‎ تبيّن الطريق: من لوحة المفاتيح إلى الصندوق.'],
      function (k) {
        var q = sub(k, 0, 0.32, 0.4, 0.28), r, c; q.box(2.1, 0.16, 0.95, 0x2b3448, 0, 0, 0); for (r = 0; r < 3; r++) for (c = 0; c < 8; c++) q.box(0.2, 0.1, 0.2, r === 1 && c === 3 ? 0xf2a93b : 0xf1f4f9, -0.86 + c * 0.245, 0.12, -0.3 + r * 0.245); q.box(1.1, 0.1, 0.12, 0xf1f4f9, 0, 0.12, 0.38);
        k.box(0.12, 0.3, 0.12, 0x5b6472, 0, 0.15, -0.05); k.box(1.05, 0.7, 0.7, 0xc08a50, 0.35, 0.95, -0.6); k.box(0.9, 0.04, 0.56, 0x4a2f14, 0.35, 1.31, -0.6); k.box(1.0, 0.6, 0.6, 0x8a5a2c, 0.35, 0.3, -0.6); k.txt('a', 0.5, 0.5, 0.35, 1.08, -0.24, { mono: 1 }); k.box(0.96, 0.27, 0.03, 0x0f6b3c, 0.35, 0.77, -0.24); k.txt('cin >>', 0.94, 0.26, 0.35, 0.77, -0.22, { mono: 1 });
        k.tube([[-0.75, 0.5, 0.2], [-0.8, 1.3, -0.1], [-0.4, 1.95, -0.5], [0.15, 1.95, -0.6], [0.35, 1.7, -0.6]], 0.055, 0x1b9f5a); k.cyl(0.15, 0.28, 0x1b9f5a, 0.38, 1.58, -0.6, { r2: 0, rz: PI });      }, null, null, { s: [38] }),
    PART(['cout', 'cout', 'cout'],
      ['cout is the exit door of the program. It sends a text or a value to the screen.', 'cout est la porte de sortie du programme. Il envoie un texte ou une valeur vers l’écran.', 'cout هو باب الخروج من البرنامج. يرسل نصًا أو قيمة إلى الشاشة.'],
      ['Without it, the program works in silence. After an addition, cout << 5 shows the answer, like the small screen of the cash desk that shows how much you pay.', 'Sans lui, le programme travaille en silence. Après une addition, cout << 5 affiche la réponse, comme le petit écran de la caisse qui montre combien tu paies.', 'بدونه يعمل البرنامج في صمت. بعد عملية جمع، ‎cout << 5‎ يعرض الجواب، مثل الشاشة الصغيرة عند صندوق الدفع التي تبيّن كم ستدفع.'],
      function (k) { k.screen('cout << 5\n\n> 5'); }, null, null, { s: [38] }),
    PART(['Variable', 'La variable', 'المتغير'],
      ['A variable is a house in the memory. It has a name on the roof (x), a type, and a value inside (5).', 'Une variable est une maison dans la mémoire. Elle a un nom sur le toit (x), un type et une valeur à l’intérieur (5).', 'المتغير بيت في الذاكرة. له اسم على السطح (x) ونوع وقيمة في الداخل (5).'],
      ['It keeps a value while the program runs. In a game, the variable lives holds 5, then 4 when you lose once. In C++ you give its type first: int x = 5;', 'Elle garde une valeur pendant que le programme tourne. Dans un jeu, la variable vies contient 5, puis 4 quand tu perds une fois. En C++, tu donnes d’abord son type : int x = 5;', 'يحتفظ بقيمة أثناء عمل البرنامج. في لعبة، متغير عدد الأرواح يحمل 5 ثم 4 عندما تخسر مرة. في ‎C++‎ تكتب النوع أولًا: ‎int x = 5;‎'],
      function (k) {
        k.box(1.5, 1.05, 1.1, 0xf6e3c5, 0, 0.55, -0.1); k.cyl(1.25, 0.6, 0x3d5a80, 0, 1.38, -0.1, { r2: 0, seg: 4, ry: PI / 4 }); k.box(1.6, 0.06, 1.2, 0xa7afbd, 0, 0.03, -0.1);
        k.box(0.98, 0.76, 0.05, 0x7a4a24, 0.0, 0.58, 0.45); k.box(0.86, 0.64, 0.04, 0xfff1a8, 0, 0.58, 0.47); k.txt('5', 0.7, 0.62, 0, 0.58, 0.5, { fg: '#c2413b' });
        k.box(0.7, 0.46, 0.08, 0xffffff, 0, 1.42, 0.5); k.txt('int x', 0.66, 0.4, 0, 1.42, 0.55, { fg: '#1d2b45', mono: 1 }); k.cyl(0.03, 0.35, 0x5b6472, 0, 1.13, 0.48);
      }, null, null, { s: [38, 40] }),
    PART(['Address (&)', 'L’adresse (&)', 'العنوان (&)'],
      ['The address is the number on the door, here on the letter box. It says where the variable lives in the memory, not what is inside.', 'L’adresse est le numéro sur la porte, ici sur la boîte aux lettres. Elle dit où habite la variable dans la mémoire, pas ce qu’il y a dedans.', 'العنوان هو الرقم المكتوب على الباب، وهنا على صندوق البريد. يقول أين يسكن المتغير في الذاكرة، لا ماذا يوجد بداخله.'],
      ['&x asks: where does x live? The computer finds a value by its address, like a delivery driver who finds your home with the street and the number.', '&x demande : où habite x ? L’ordinateur retrouve une valeur grâce à son adresse, comme un livreur trouve ta maison avec la rue et le numéro.', '‎&x‎ تسأل: أين يسكن x؟ يجد الحاسوب القيمة بفضل عنوانها، كما يجد عامل التوصيل بيتك بالشارع والرقم.'],
      function (k) {
        k.cyl(0.6, 0.08, 0x7fbf6a, 0, 0.04, 0); k.box(0.16, 1.1, 0.16, 0x8a5a2c, 0, 0.55, -0.05); k.box(1.5, 0.55, 0.8, 0x2f6fd0, 0, 1.3, 0); k.cyl(0.4, 1.5, 0x2f6fd0, 0, 1.57, 0, { ax: 'x' });
        k.box(1.3, 0.42, 0.04, 0xffffff, 0, 1.36, 0.42); k.txt('0x7ffe', 1.26, 0.38, 0, 1.36, 0.45, { fg: '#1d2b45', mono: 1 }); k.box(0.7, 0.05, 0.03, 0x14305c, 0, 1.68, 0.4);
        k.box(0.05, 0.55, 0.05, 0xc2413b, 0.8, 1.75, 0.1); k.box(0.05, 0.2, 0.34, 0xc2413b, 0.8, 1.95, 0.25); k.box(0.46, 0.3, 0.02, 0xfff1c9, -0.25, 2.06, 0.05, { rz: 0.15 }); k.box(0.62, 0.4, 0.06, 0xf2a93b, 0, 0.62, 0.08); k.txt('&x', 0.6, 0.38, 0, 0.62, 0.12, { fg: '#1d2b45', mono: 1 });
      }, null, null, { s: [40] }),
    PART(['Pointer', 'Le pointeur', 'المؤشر'],
      ['A pointer is a variable that holds an address. It is like a signpost: it does not hold the value, it shows where the value lives.', 'Un pointeur est une variable qui contient une adresse. C’est comme un panneau : il ne contient pas la valeur, il montre où elle habite.', 'المؤشر متغير يحتوي على عنوان. إنه مثل لافتة طريق: لا يحمل القيمة، بل يدل على مكانها.'],
      ['It avoids copying big things. You do not send the whole film to a friend, you send the link: in the same way, a program can pass only the address.', 'Il évite de copier de grosses choses. Tu n’envoies pas tout le film à un ami, tu envoies le lien : de la même façon, un programme peut transmettre seulement l’adresse.', 'يجنّبك نسخ الأشياء الكبيرة. لا ترسل الفيلم كله إلى صديقك بل ترسل الرابط: وبنفس الطريقة يستطيع البرنامج أن يمرّر العنوان فقط.'],
      function (k) {
        k.cyl(0.32, 0.12, 0x8a94a6, -0.45, 0.06, 0); k.cyl(0.07, 2.2, 0x8a5a2c, -0.45, 1.1, 0); k.ball(0.11, 0xf2c230, -0.45, 2.24, 0);
        k.box(1.25, 0.5, 0.1, 0xf2a93b, 0.02, 1.72, 0.1); k.cyl(0.42, 0.1, 0xf2a93b, 0.75, 1.72, 0.1, { seg: 3, ax: 'z' }).rotation.set(PI / 2, PI / 2, 0); k.txt('p = &x', 1.15, 0.42, 0.02, 1.72, 0.16, { fg: '#1d2b45', mono: 1 });
        house(k, 0.55, 0, 0.1, 0.72, 0xf6e3c5, 0x3d5a80); [0, 1, 2].forEach(function (i) { k.box(0.16, 0.03, 0.1, 0xf2a93b, -0.4 + i * 0.27, 0.02, 0.72); });
      }, null, null, { s: [40] }),
    PART(['*p (go there)', '*p (va là-bas)', '‎*p‎ (اذهب إلى هناك)'],
      ['The star means: follow the pointer to the house and open the door. *p is the value that you find there.', 'L’étoile veut dire : suis le pointeur jusqu’à la maison et ouvre la porte. *p est la valeur que tu y trouves.', 'النجمة تعني: اتبع المؤشر إلى البيت وافتح الباب. ‎*p‎ هي القيمة التي تجدها هناك.'],
      ['With it you can read or change the value from far away. After *p = 9; the house x holds 9, like a friend with your address who comes and changes the picture on your wall.', 'Avec elle, tu peux lire ou changer la valeur à distance. Après *p = 9; la maison x contient 9, comme un ami qui a ton adresse et vient changer le tableau sur ton mur.', 'بها يمكنك قراءة القيمة أو تغييرها من بعيد. بعد ‎*p = 9;‎ يصبح في البيت x العدد 9، مثل صديق يعرف عنوانك فيأتي ويغيّر الصورة على جدارك.'],
      function (k) {
        k.box(1.15, 1.15, 0.9, 0xf6e3c5, 0.42, 0.58, -0.4); k.cyl(0.98, 0.5, 0x3d5a80, 0.42, 1.4, -0.4, { r2: 0, seg: 4, ry: PI / 4 }); k.box(0.62, 0.92, 0.04, 0xfff1a8, 0.42, 0.48, 0.06); k.txt('9', 0.56, 0.7, 0.42, 0.55, 0.09, { fg: '#c2413b' }); k.box(0.06, 0.92, 0.55, 0x7a4a24, 0.78, 0.48, 0.33); k.ball(0.05, 0xf2c230, 0.73, 0.48, 0.5);
        k.person(0x1b9f5a, -0.65, 0.3, 0.85); k.tube([[-0.5, 0.68, 0.35], [-0.3, 0.72, 0.42], [-0.12, 0.82, 0.42]], 0.06, 0x1b9f5a); k.box(0.36, 0.36, 0.08, 0xffffff, -0.05, 1.02, 0.42); k.txt('*p', 0.34, 0.32, -0.05, 1.02, 0.47, { fg: '#c2413b', mono: 1 });
        [[-0.35, 0.8], [-0.05, 0.72], [0.22, 0.52]].forEach(function (s) { k.cyl(0.11, 0.03, 0xf2a93b, s[0], 0.02, s[1]); });
      }, null, null, { s: [40] }),
    PART(['Array', 'Le tableau (array)', 'المصفوفة'],
      ['An array is a row of garages with a fixed number of places. Each place has a number, and counting starts at 0.', 'Un tableau est une rangée de garages avec un nombre fixe de places. Chaque place a un numéro, et on compte à partir de 0.', 'المصفوفة صف من المرائب بعدد ثابت من الأماكن. لكل مكان رقم، والعدّ يبدأ من 0.'],
      ['It keeps values of the same type side by side. A week always has 7 days: an array of 7 places is perfect for the temperature of each day.', 'Il garde côte à côte des valeurs du même type. Une semaine a toujours 7 jours : un tableau de 7 places est parfait pour la température de chaque jour.', 'تحفظ قيمًا من نفس النوع جنبًا إلى جنب. الأسبوع فيه دائمًا 7 أيام: مصفوفة من 7 أماكن مثالية لدرجة حرارة كل يوم.'],
      function (k) {
        k.box(2.2, 1.1, 0.9, 0xd9dfe8, 0, 0.55, -0.2); k.box(2.32, 0.16, 1.05, 0x3d5a80, 0, 1.17, -0.17);
        [12, 17, 9].forEach(function (v, i) { var x = -0.71 + i * 0.71, j; k.box(0.6, 0.8, 0.05, 0x2b3448, x, 0.42, 0.26); for (j = 0; j < 2; j++) k.box(0.56, 0.1, 0.05, 0x9aa5b8, x, 0.75 - j * 0.12, 0.29); k.box(0.46, 0.3, 0.3, [0xe0584f, 0x2fa36b, 0x3f7fe8][i], x, 0.22, 0.42); k.txt(String(v), 0.42, 0.28, x, 0.23, 0.58); k.cyl(0.17, 0.06, 0xf2c230, x, 1.45, 0.1, { ax: 'z' }); k.txt(String(i), 0.26, 0.26, x, 1.45, 0.14, { fg: '#1d2b45' }); k.cyl(0.02, 0.1, 0x5b6472, x, 1.28, 0.1); });
      }, null, null, { s: [39] }),
    PART(['vector', 'vector', 'vector'],
      ['A vector is a list that can grow. It is like a train: you can always add one more wagon at the end.', 'Un vector est une liste qui peut grandir. C’est comme un train : tu peux toujours ajouter un wagon à la fin.', 'الـ vector قائمة يمكن أن تكبر. إنه مثل قطار: يمكنك دائمًا إضافة عربة أخرى في النهاية.'],
      ['It is useful when you do not know how many values will come. In a shopping app, the basket can hold 2 products now and 10 products later.', 'Il est utile quand tu ne sais pas combien de valeurs vont arriver. Dans une appli d’achat, le panier peut contenir 2 produits maintenant et 10 plus tard.', 'يفيدك عندما لا تعرف كم قيمة ستأتي. في تطبيق تسوّق، قد تحتوي السلة على منتجين الآن وعلى 10 منتجات لاحقًا.'],
      function (k) {
        [-0.16, 0.16].forEach(function (z) { k.box(2.3, 0.05, 0.05, 0x7b8596, 0, 0.09, z); }); var i; for (i = 0; i < 8; i++) k.box(0.1, 0.05, 0.56, 0x7a4a24, -1.05 + i * 0.3, 0.04, 0);
        function wheels(x, w) { [-w, w].forEach(function (d) { [-0.2, 0.2].forEach(function (z) { k.cyl(0.1, 0.06, 0x1d2b45, x + d, 0.21, z, { ax: 'z' }); }); }); }
        k.cyl(0.2, 0.5, 0xc2413b, -1.0, 0.52, 0, { ax: 'x' }); k.box(0.3, 0.68, 0.48, 0xc2413b, -0.68, 0.6, 0); k.box(0.38, 0.07, 0.56, 0x1d2b45, -0.68, 0.97, 0); k.cyl(0.06, 0.28, 0x1d2b45, -1.12, 0.8, 0, { r2: 0.1 }); k.ball(0.1, 0xffffff, -1.05, 1.1, 0); k.ball(0.14, 0xffffff, -0.92, 1.28, 0); wheels(-0.88, 0.18);
        [[12, 0x3f7fe8], [17, 0x2fa36b], [9, 0xf2a93b]].forEach(function (v, n) { var x = -0.24 + n * 0.5; k.box(0.42, 0.42, 0.46, v[1], x, 0.52, 0); k.txt(String(v[0]), 0.4, 0.34, x, 0.52, 0.24); wheels(x, 0.12); k.box(0.12, 0.05, 0.08, 0x1d2b45, x - 0.25, 0.32, 0); });
        k.cyl(0.24, 0.06, 0x1b9f5a, 1.05, 1.25, 0, { ax: 'z' }); k.txt('+', 0.42, 0.42, 1.05, 1.26, 0.04); arrow(k, 0x1b9f5a, 1.05, 0.88, 0, 0.16, -PI / 2, 0.04);
      }, null, null, { s: [39] }),
    PART(['Out of range', 'Hors limites', 'خارج الحدود'],
      ['Out of range means that you ask for a place that does not exist: place 3 when the last one is 2. It is the broken fence at the end of the street.', 'Hors limites veut dire que tu demandes une place qui n’existe pas : la place 3 alors que la dernière est la 2. C’est la barrière cassée au bout de la rue.', 'خارج الحدود يعني أنك تطلب مكانًا غير موجود: المكان 3 بينما آخر مكان هو 2. إنه السياج المكسور في آخر الشارع.'],
      ['Know this danger to avoid it: C++ often gives no warning and reads any value at all. In a list of marks, a student could get a false mark. Check the size first.', 'Connais ce danger pour l’éviter : souvent, C++ ne prévient pas et lit n’importe quelle valeur. Dans une liste de notes, un élève pourrait recevoir une fausse note. Vérifie d’abord la taille.', 'اعرف هذا الخطر لتتجنبه: غالبًا لا يحذّرك ‎C++‎ ويقرأ أي قيمة كانت. في قائمة نقط، قد يحصل تلميذ على نقطة خاطئة. تحقق من الحجم أولًا.'],
      function (k) {
        k.box(1.1, 0.24, 1.5, 0x7fbf6a, -0.55, 0.12, 0); k.box(1.1, 0.05, 0.6, 0x5b6472, -0.55, 0.25, 0.3); k.box(0.16, 0.05, 0.05, 0xffffff, -0.8, 0.28, 0.3); k.box(0.16, 0.05, 0.05, 0xffffff, -0.35, 0.28, 0.3);
        k.cyl(0.62, 0.04, 0x141a28, 0.52, 0.02, 0.1); [-0.95, -0.5, -0.05].forEach(function (x) { k.box(0.1, 0.8, 0.1, 0xc08a50, x, 0.6, -0.4); }); k.box(1.0, 0.12, 0.06, 0xd9a566, -0.5, 0.82, -0.34); k.box(1.0, 0.12, 0.06, 0xd9a566, -0.5, 0.52, -0.34);
        k.box(0.6, 0.12, 0.06, 0xd9a566, 0.24, 0.68, -0.34, { rz: -0.6 }); k.box(0.4, 0.12, 0.06, 0xd9a566, 0.14, 0.42, -0.34, { rz: -0.9 }); k.box(0.1, 0.6, 0.1, 0xc08a50, 0.75, 0.1, -0.1, { rz: 1.3 });
        k.cyl(0.05, 1.1, 0x5b6472, 0.62, 0.55, 0.62); k.cyl(0.42, 0.08, 0xc2413b, 0.62, 1.25, 0.62, { seg: 3, ax: 'z' }).rotation.set(PI / 2, PI, 0); k.cyl(0.3, 0.1, 0xffffff, 0.62, 1.25, 0.62, { seg: 3, ax: 'z' }).rotation.set(PI / 2, PI, 0); k.txt('!', 0.34, 0.36, 0.62, 1.22, 0.68, { fg: '#1d2b45' });
        k.box(0.8, 0.34, 0.06, 0xffffff, 0.62, 0.7, 0.66); k.txt('v[3] ?', 0.78, 0.32, 0.62, 0.7, 0.7, { fg: '#c2413b', mono: 1 });
      }, null, null, { s: [39] })
  ]
};
})();
