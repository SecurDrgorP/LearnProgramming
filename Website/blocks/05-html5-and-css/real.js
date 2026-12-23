window.REAL = {
 "25": [
  {
   "icon": "🚪",
   "title": [
    "A note on the door",
    "Un mot sur la porte",
    "ورقة على الباب"
   ],
   "story": [
    "You leave the shop for one hour and stick a note on the door: one big line, one small line.",
    "Tu quittes la boutique pendant une heure et tu colles un mot sur la porte : une grande ligne, une petite ligne.",
    "تغادر المحل لمدة ساعة وتلصق ورقة على الباب: سطر كبير وسطر صغير."
   ],
   "lang": "HTML",
   "code": "<h1>Back at 14:00<\/h1>\n<p>Please call if it is urgent.<\/p>",
   "out": "",
   "see": [
    "The tag says what each line is: h1 for the big title, p for the sentence.",
    "La balise dit ce qu'est chaque ligne : h1 pour le grand titre, p pour la phrase.",
    "الوسم يحدد دور كل سطر: h1 للعنوان الكبير وp للجملة."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<h1>Back at 14:00<\/h1>\n<p>Please call if it is urgent.<\/p>"
  },
  {
   "icon": "🍽️",
   "title": [
    "A dinner invitation",
    "Une invitation à dîner",
    "دعوة إلى العشاء"
   ],
   "story": [
    "You invite friends to your new flat. They need the time, the place and a link to the map.",
    "Tu invites des amis dans ton nouvel appartement. Ils ont besoin de l'heure, du lieu et d'un lien vers le plan.",
    "تدعو أصدقاءك إلى شقتك الجديدة. يحتاجون إلى الوقت والمكان ورابط الخريطة."
   ],
   "lang": "HTML",
   "code": "<h1>Dinner on Friday<\/h1>\n<p>Come at 20:00. Bring a dessert!<\/p>\n<h2>Where?<\/h2>\n<p>My new flat, third floor.<\/p>\n<a href=\"map.html\">See the map<\/a>",
   "out": "",
   "see": [
    "A big heading, a smaller heading, paragraphs and one link: your friends find everything at a glance.",
    "Un grand titre, un titre plus petit, des paragraphes et un lien : tes amis trouvent tout d'un coup d'œil.",
    "عنوان كبير وعنوان أصغر وفقرات ورابط واحد: يجد أصدقاؤك كل شيء بنظرة واحدة."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<h1>Dinner on Friday<\/h1>\n<p>Come at 20:00. Bring a dessert!<\/p>\n<h2>Where?<\/h2>\n<p>My new flat, third floor.<\/p>\n<a href=\"map.html\">See the map<\/a>\n<script>\ndocument.addEventListener(\"click\", function (e) {\n  if (e.target.closest(\"a\")) { e.preventDefault(); return; }\n  var b = e.target.closest(\"form button\");\n  if (!b) return;\n  e.preventDefault();\n  if (b.form.reportValidity()) b.form.dispatchEvent(new Event(\"submit\", {cancelable: true}));\n});\n<\/script>"
  },
  {
   "icon": "🏠",
   "title": [
    "A room to rent",
    "Une chambre à louer",
    "غرفة للإيجار"
   ],
   "story": [
    "A housing website shows one page for each room: a title, a photo, the price and a link to book a visit.",
    "Un site de logement affiche une page par chambre : un titre, une photo, le prix et un lien pour réserver une visite.",
    "يعرض موقع للسكن صفحة لكل غرفة: عنوان وصورة والسعر ورابط لحجز زيارة."
   ],
   "lang": "HTML",
   "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>Room to rent<\/title><\/head>\n<body>\n  <h1>Bright room near the station<\/h1>\n  <img src=\"room.jpg\" alt=\"Room with a window\">\n  <p>18 square metres, two flatmates.<\/p>\n  <h2>Price<\/h2>\n  <p>900 per month, water included.<\/p>\n  <a href=\"visit.html\">Book a visit<\/a>\n<\/body>\n<\/html>",
   "out": "",
   "see": [
    "The head holds the name of the browser tab; everything the visitor sees in the page is in the body.",
    "Le head contient le nom de l'onglet du navigateur ; tout ce que le visiteur voit dans la page est dans le body.",
    "يحتوي head على الاسم الظاهر في لسان المتصفح، وكل ما يراه الزائر في الصفحة موجود في body."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n  <h1>Bright room near the station<\/h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='95'%3E%3Crect width='220' height='95' fill='%23f3e3cf'/%3E%3Crect y='78' width='220' height='17' fill='%23b98a5e'/%3E%3Crect x='20' y='12' width='56' height='44' fill='%239ed3f5' stroke='white' stroke-width='5'/%3E%3Crect x='100' y='56' width='105' height='26' rx='5' fill='%232f6fdb'/%3E%3Crect x='105' y='47' width='30' height='14' rx='4' fill='white'/%3E%3C/svg%3E\" alt=\"Room with a window\">\n  <p>18 square metres, two flatmates.<\/p>\n  <h2>Price<\/h2>\n  <p>900 per month, water included.<\/p>\n  <a href=\"visit.html\">Book a visit<\/a>\n<script>\ndocument.addEventListener(\"click\", function (e) {\n  if (e.target.closest(\"a\")) { e.preventDefault(); return; }\n  var b = e.target.closest(\"form button\");\n  if (!b) return;\n  e.preventDefault();\n  if (b.form.reportValidity()) b.form.dispatchEvent(new Event(\"submit\", {cancelable: true}));\n});\n<\/script>"
  }
 ],
 "26": [
  {
   "icon": "🔑",
   "title": [
    "Before you go out",
    "Avant de sortir",
    "قبل الخروج"
   ],
   "story": [
    "Two things you must not forget when you leave home.",
    "Deux choses à ne pas oublier quand tu sors de chez toi.",
    "شيئان يجب ألا تنساهما عند مغادرة البيت."
   ],
   "lang": "HTML",
   "code": "<ul>\n  <li>Keys<\/li>\n  <li>Phone<\/li>\n<\/ul>",
   "out": "",
   "see": [
    "ul is the whole list, and each li is one point.",
    "ul est la liste entière, et chaque li est un point.",
    "الوسم ul هو القائمة كلها، وكل li نقطة واحدة فيها."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\nul{font-size:22px}\n<\/style>\n<ul>\n  <li>Keys<\/li>\n  <li>Phone<\/li>\n<\/ul>"
  },
  {
   "icon": "🚌",
   "title": [
    "The bus timetable",
    "Les horaires du bus",
    "مواعيد الحافلة"
   ],
   "story": [
    "You check which bus to take to arrive before 9:00.",
    "Tu regardes quel bus prendre pour arriver avant 9:00.",
    "تتحقق من الحافلة المناسبة لتصل قبل 9:00."
   ],
   "lang": "HTML",
   "code": "<table>\n  <tr><th>Bus<\/th><th>Leaves<\/th><th>Arrives<\/th><\/tr>\n  <tr><td>12<\/td><td>07:40<\/td><td>08:05<\/td><\/tr>\n  <tr><td>12<\/td><td>08:10<\/td><td>08:35<\/td><\/tr>\n  <tr><td>7<\/td><td>08:15<\/td><td>08:50<\/td><\/tr>\n<\/table>",
   "out": "",
   "see": [
    "Each tr is one row; th is a column title and td is one cell of information.",
    "Chaque tr est une ligne ; th est un titre de colonne et td une case d'information.",
    "كل tr صف واحد، وth عنوان عمود، وtd خانة تحمل معلومة."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\ntd,th{padding:8px 22px 8px 0;text-align:left;font-size:18px}\n<\/style>\n<table>\n  <tr><th>Bus<\/th><th>Leaves<\/th><th>Arrives<\/th><\/tr>\n  <tr><td>12<\/td><td>07:40<\/td><td>08:05<\/td><\/tr>\n  <tr><td>12<\/td><td>08:10<\/td><td>08:35<\/td><\/tr>\n  <tr><td>7<\/td><td>08:15<\/td><td>08:50<\/td><\/tr>\n<\/table>"
  },
  {
   "icon": "🩺",
   "title": [
    "An appointment at the clinic",
    "Un rendez-vous à la clinique",
    "موعد في العيادة"
   ],
   "story": [
    "A clinic lets patients ask for an appointment online. The page needs a name, a phone number and a day.",
    "Une clinique permet aux patients de demander un rendez-vous en ligne. La page a besoin d'un nom, d'un numéro de téléphone et d'un jour.",
    "تتيح عيادة للمرضى طلب موعد عبر الإنترنت. تحتاج الصفحة إلى الاسم ورقم الهاتف واليوم."
   ],
   "lang": "HTML",
   "code": "<form>\n  <label>Full name\n    <input name=\"name\" required>\n  <\/label>\n  <label>Phone\n    <input type=\"tel\" name=\"phone\" required>\n  <\/label>\n  <label>Day\n    <input type=\"date\" name=\"day\" required>\n  <\/label>\n  <button>Ask for an appointment<\/button>\n<\/form>",
   "out": [
    "Press the button with an empty box: the browser asks you to fill it.",
    "Appuie sur le bouton avec une case vide : le navigateur te demande de la remplir.",
    "اضغط على الزر مع ترك خانة فارغة: يطلب منك المتصفح ملأها."
   ],
   "see": [
    "Each input has a label and the right type; the form collects the answers, but a server must save them later.",
    "Chaque input a un label et le bon type ; le formulaire recueille les réponses, mais un serveur devra ensuite les enregistrer.",
    "لكل input تسمية ونوع مناسب. النموذج يجمع الإجابات، لكن الخادم هو الذي يحفظها لاحقًا."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\nlabel{display:block;margin:0 0 14px}input{display:block;font-size:16px;padding:6px;width:240px;margin-top:4px}button{font-size:16px;padding:8px 14px}\n<\/style>\n<form>\n  <label>Full name\n    <input name=\"name\" required>\n  <\/label>\n  <label>Phone\n    <input type=\"tel\" name=\"phone\" required>\n  <\/label>\n  <label>Day\n    <input type=\"date\" name=\"day\" required>\n  <\/label>\n  <button>Ask for an appointment<\/button>\n<\/form>\n<script>\ndocument.addEventListener(\"click\", function (e) {\n  if (e.target.closest(\"a\")) { e.preventDefault(); return; }\n  var b = e.target.closest(\"form button\");\n  if (!b) return;\n  e.preventDefault();\n  if (b.form.reportValidity()) b.form.dispatchEvent(new Event(\"submit\", {cancelable: true}));\n});\n<\/script>"
  }
 ],
 "27": [
  {
   "icon": "🏷️",
   "title": [
    "The sale price",
    "Le prix en solde",
    "سعر التخفيض"
   ],
   "story": [
    "In a shop window, the sale price is red so that people notice it.",
    "Dans une vitrine, le prix en solde est en rouge pour qu'on le remarque.",
    "في واجهة المحل، يُكتب سعر التخفيض بالأحمر ليلاحظه الناس."
   ],
   "lang": "CSS",
   "code": ".price {\n  color: red;\n}",
   "out": "",
   "see": [
    "The selector .price says who, the property color says what, and the value red says how.",
    "Le sélecteur .price dit qui, la propriété color dit quoi, et la valeur red dit comment.",
    "المُحدِّد .price يحدد العنصر، والخاصية color تحدد ما يتغير، والقيمة red تحدد كيف يتغير."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\np{font-size:22px}\n.price {\n  color: red;\n}\n<\/style>\n<h1>Winter jacket<\/h1>\n<p>Before: 300<\/p>\n<p class=\"price\">Now: 220<\/p>"
  },
  {
   "icon": "💬",
   "title": [
    "A chat with a friend",
    "Une discussion avec un ami",
    "محادثة مع صديق"
   ],
   "story": [
    "In a chat, one colour is your friend and the other colour is you. You know who speaks without reading the names.",
    "Dans une discussion, une couleur est pour ton ami et l'autre est pour toi. Tu sais qui parle sans lire les noms.",
    "في المحادثة لون لصديقك ولون لك، فتعرف من يتكلم دون قراءة الأسماء."
   ],
   "lang": "CSS",
   "code": ".friend {\n  background: #eeeeee;\n  padding: 12px;\n  margin: 10px;\n}\n.me {\n  background: #cdeccd;\n  padding: 12px;\n  margin: 10px;\n}",
   "out": "",
   "see": [
    "padding gives air inside each bubble, and margin keeps the bubbles apart.",
    "padding donne de l'air à l'intérieur de chaque bulle, et margin sépare les bulles.",
    "الخاصية padding تترك فراغًا داخل كل فقاعة، وmargin تُبعد الفقاعات بعضها عن بعض."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\n.friend {\n  background: #eeeeee;\n  padding: 12px;\n  margin: 10px;\n}\n.me {\n  background: #cdeccd;\n  padding: 12px;\n  margin: 10px;\n}\n<\/style>\n<div class=\"friend\">Are you on your way?<\/div>\n<div class=\"me\">Yes, ten minutes!<\/div>\n<div class=\"friend\">Great, I will order the coffee.<\/div>"
  },
  {
   "icon": "📦",
   "title": [
    "Follow a parcel",
    "Suivre un colis",
    "تتبع طرد"
   ],
   "story": [
    "In a delivery app, the client opens the order and wants to see one thing first: where is my parcel?",
    "Dans une application de livraison, le client ouvre sa commande et veut voir une chose en premier : où est mon colis ?",
    "في تطبيق للتوصيل، يفتح الزبون طلبه ويريد أن يرى شيئًا واحدًا أولًا: أين طردي؟"
   ],
   "lang": "CSS",
   "code": ".order {\n  background: white;\n  padding: 24px;\n  border-radius: 12px;\n}\n.status {\n  color: #1b5e20;\n  background: #d8f3dc;\n  padding: 10px;\n}\nbutton { background: #1b5e20; color: white; }",
   "out": "",
   "see": [
    "The HTML gives the words; a few CSS rules make a white card, a green status and a clear button.",
    "Le HTML donne les mots ; quelques règles CSS créent une carte blanche, un statut vert et un bouton bien visible.",
    "يقدم HTML الكلمات، وبضع قواعد CSS تصنع بطاقة بيضاء وحالة خضراء وزرًا واضحًا."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\nbody{background:#e9edf2}button{font-size:16px;padding:10px 16px;border:0}\n.order {\n  background: white;\n  padding: 24px;\n  border-radius: 12px;\n}\n.status {\n  color: #1b5e20;\n  background: #d8f3dc;\n  padding: 10px;\n}\nbutton { background: #1b5e20; color: white; }\n<\/style>\n<div class=\"order\">\n  <h1>Order 58<\/h1>\n  <p>Two books and a lamp<\/p>\n  <p class=\"status\">On the way, here today before 18:00<\/p>\n  <button>Call the driver<\/button>\n<\/div>"
  }
 ],
 "28": [
  {
   "icon": "↔️",
   "title": [
    "Two buttons in a row",
    "Deux boutons côte à côte",
    "زران جنبًا إلى جنب"
   ],
   "story": [
    "Your phone asks “Delete this photo?” and shows two buttons next to each other.",
    "Ton téléphone demande « Supprimer cette photo ? » et affiche deux boutons côte à côte.",
    "يسألك هاتفك «هل تريد حذف هذه الصورة؟» ويعرض زرين جنبًا إلى جنب."
   ],
   "lang": "CSS",
   "code": ".buttons {\n  display: flex;\n  gap: 12px;\n}",
   "out": "",
   "see": [
    "display: flex is on the parent, so its two children stand side by side with a small gap.",
    "display: flex est sur le parent, donc ses deux enfants se placent côte à côte avec un petit espace.",
    "نكتب display: flex على العنصر الأب، فيقف العنصران الابنان جنبًا إلى جنب وبينهما فراغ صغير."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\nbutton{font-size:18px;padding:10px 20px}\n.buttons {\n  display: flex;\n  gap: 12px;\n}\n<\/style>\n<h2>Delete this photo?<\/h2>\n<div class=\"buttons\">\n  <button>Cancel<\/button>\n  <button>Delete<\/button>\n<\/div>"
  },
  {
   "icon": "🖼️",
   "title": [
    "Your photo gallery",
    "Ta galerie de photos",
    "معرض صورك"
   ],
   "story": [
    "You open your holiday photos. They fill the row, then continue on the next one.",
    "Tu ouvres tes photos de vacances. Elles remplissent la ligne, puis continuent sur la suivante.",
    "تفتح صور عطلتك. تملأ الصور السطر الأول ثم تتابع في السطر التالي."
   ],
   "lang": "CSS",
   "code": ".photos {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.photo {\n  flex: 1 1 140px;\n  height: 100px;\n}",
   "out": "",
   "see": [
    "With flex-wrap: wrap, a photo that has no more room goes down to the next row.",
    "Avec flex-wrap: wrap, une photo qui n'a plus de place passe à la ligne suivante.",
    "بفضل flex-wrap: wrap تنتقل الصورة التي لا تجد مكانًا إلى السطر التالي."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\n.photo{font-size:44px;text-align:center;line-height:100px}\n.photos {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.photo {\n  flex: 1 1 140px;\n  height: 100px;\n}\n<\/style>\n<div class=\"photos\">\n  <div class=\"photo\" style=\"background:#bfe3f7\">🏖️<\/div>\n  <div class=\"photo\" style=\"background:#cfe8cf\">⛰️<\/div>\n  <div class=\"photo\" style=\"background:#ffd9b3\">🌅<\/div>\n  <div class=\"photo\" style=\"background:#d9d3ee\">🏙️<\/div>\n  <div class=\"photo\" style=\"background:#d5ebc0\">🌳<\/div>\n  <div class=\"photo\" style=\"background:#c5dcf5\">⛵<\/div>\n<\/div>"
  },
  {
   "icon": "🍕",
   "title": [
    "Ordering food on any screen",
    "Commander un repas sur tout écran",
    "طلب الطعام على أي شاشة"
   ],
   "story": [
    "A restaurant takes orders online. On a computer, the basket is next to the menu; on a phone, it goes under the menu.",
    "Un restaurant prend des commandes en ligne. Sur ordinateur, le panier est à côté du menu ; sur téléphone, il passe sous le menu.",
    "يستقبل مطعم الطلبات عبر الإنترنت. على الحاسوب تظهر السلة بجانب قائمة الطعام، وعلى الهاتف تنتقل إلى أسفلها."
   ],
   "lang": "CSS",
   "code": ".shop {\n  display: flex;\n  gap: 16px;\n}\n.menu { flex: 2; }\n.basket { flex: 1; }\n\n@media (max-width: 480px) {\n  .shop { display: block; }\n}",
   "out": [
    "Press “Phone / computer”: the basket moves under the menu, then comes back.",
    "Appuie sur « Phone / computer » : le panier passe sous le menu, puis revient.",
    "اضغط على «Phone / computer»: تنتقل السلة إلى أسفل قائمة الطعام ثم تعود."
   ],
   "see": [
    "One page, two layouts: the media query changes the rule when the screen is 480px wide or less.",
    "Une seule page, deux mises en page : la media query change la règle quand l'écran fait 480px de large ou moins.",
    "صفحة واحدة بترتيبين: تغيّر media query القاعدة عندما يكون عرض الشاشة 480px أو أقل."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<button id=\"size\" style=\"font-size:16px;padding:6px 12px\">Phone / computer<\/button>\n<iframe id=\"screen\" title=\"The shop page\" style=\"display:block;width:100%;height:240px;margin-top:8px;border:2px solid #555;border-radius:10px;box-sizing:border-box\"><\/iframe>\n<script>\nvar screenBox = document.querySelector(\"#screen\");\nscreenBox.srcdoc = \"<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\\/style>\\n<style>.menu,.basket{padding:4px 12px;margin-bottom:8px;border-radius:10px}.menu{background:#fff1dc}.basket{background:#dcefe0}p{margin:4px 0}\\n.shop {\\n  display: flex;\\n  gap: 16px;\\n}\\n.menu { flex: 2; }\\n.basket { flex: 1; }\\n\\n@media (max-width: 480px) {\\n  .shop { display: block; }\\n}<\\/style><div class=\\\"shop\\\"><div class=\\\"menu\\\"><h2>Menu<\\/h2><p>Pizza: 60<\\/p><p>Salad: 35<\\/p><\\/div><div class=\\\"basket\\\"><h2>Basket<\\/h2><p>1 pizza<\\/p><p><b>Total: 60<\\/b><\\/p><\\/div><\\/div>\";\ndocument.querySelector(\"#size\").addEventListener(\"click\", function () {\n  screenBox.style.width = screenBox.style.width === \"100%\" ? \"280px\" : \"100%\";\n});\n<\/script>"
  }
 ]
};
