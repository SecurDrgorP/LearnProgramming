window.REAL = {
 "29": [
  {
   "icon": "☕",
   "title": [
    "Three coffees",
    "Trois cafés",
    "ثلاثة أكواب قهوة"
   ],
   "story": [
    "One coffee costs 12 and you order three. How much is it?",
    "Un café coûte 12 et tu en commandes trois. Combien ça fait ?",
    "ثمن القهوة 12 وتطلب ثلاثة أكواب. كم المجموع؟"
   ],
   "lang": "JavaScript",
   "code": "const price = 12;\nconst cups = 3;\nconsole.log(\"Total:\", price * cups);",
   "out": "Total: 36",
   "see": [
    "In Python you write price = 12 and print; here you write const and console.log.",
    "En Python, tu écris price = 12 et print ; ici, tu écris const et console.log.",
    "في Python تكتب price = 12 وprint، وهنا تكتب const وconsole.log."
   ]
  },
  {
   "icon": "🔋",
   "title": [
    "Will the battery last?",
    "La batterie va-t-elle tenir ?",
    "هل ستكفي البطارية؟"
   ],
   "story": [
    "Your phone loses 15 percent every hour. After five hours outside, do you need the charger?",
    "Ton téléphone perd 15 pour cent par heure. Après cinq heures dehors, as-tu besoin du chargeur ?",
    "يفقد هاتفك 15 في المئة كل ساعة. بعد خمس ساعات في الخارج، هل تحتاج إلى الشاحن؟"
   ],
   "lang": "JavaScript",
   "code": "let battery = 100;\nfor (let hour = 1; hour <= 5; hour++) {\n  battery = battery - 15;\n}\nconsole.log(\"Battery:\", battery);\nif (battery < 30) {\n  console.log(\"Plug in your phone\");\n}",
   "out": "Battery: 25\nPlug in your phone",
   "see": [
    "battery changes at each turn, so we use let; the { } show what is inside the loop and the if.",
    "battery change à chaque tour, donc on utilise let ; les { } montrent ce qui est dans la boucle et dans le if.",
    "قيمة battery تتغير في كل دورة، لذلك نستعمل let، والأقواس { } تبيّن ما يوجد داخل الحلقة وداخل if."
   ]
  },
  {
   "icon": "🛒",
   "title": [
    "Free delivery",
    "Livraison gratuite",
    "توصيل مجاني"
   ],
   "story": [
    "An online shop delivers for free from 200. Below that, delivery costs 25 and the shop tells you how much is missing.",
    "Une boutique en ligne livre gratuitement à partir de 200. En dessous, la livraison coûte 25 et la boutique te dit combien il manque.",
    "يوصل متجر إلكتروني مجانًا ابتداءً من 200. تحت هذا المبلغ يكلف التوصيل 25، ويخبرك المتجر بالمبلغ الناقص."
   ],
   "lang": "JavaScript",
   "code": "const basket = 180;\nconst freeFrom = 200;\nlet delivery = 25;\n\nif (basket >= freeFrom) {\n  delivery = 0;\n} else {\n  const missing = freeFrom - basket;\n  console.log(\"Add\", missing, \"for free delivery\");\n}\nconsole.log(\"To pay:\", basket + delivery);",
   "out": "Add 20 for free delivery\nTo pay: 205",
   "see": [
    "The message “add 20 for free delivery” in a shop is just an if and a subtraction.",
    "Le message « ajoute 20 pour la livraison gratuite » d'une boutique, c'est juste un if et une soustraction.",
    "رسالة المتجر «أضف 20 لتحصل على توصيل مجاني» ليست سوى if وعملية طرح."
   ]
  }
 ],
 "30": [
  {
   "icon": "🎒",
   "title": [
    "Packing a bag",
    "Préparer son sac",
    "تجهيز الحقيبة"
   ],
   "story": [
    "Your bag has two things in it. You add a bottle of water.",
    "Ton sac contient deux choses. Tu ajoutes une bouteille d'eau.",
    "في حقيبتك شيئان. تضيف إليهما قنينة ماء."
   ],
   "lang": "JavaScript",
   "code": "const bag = [\"charger\", \"towel\"];\nbag.push(\"water\");\nconsole.log(bag.length);",
   "out": "3",
   "see": [
    "push adds at the end of the array, and length tells how many items it has.",
    "push ajoute à la fin du tableau, et length dit combien il a d'éléments.",
    "تضيف push عنصرًا في آخر المصفوفة، وتخبرك length بعدد عناصرها."
   ]
  },
  {
   "icon": "👟",
   "title": [
    "My walking goal",
    "Mon objectif de marche",
    "هدفي في المشي"
   ],
   "story": [
    "Your phone counts your steps. You want to know how many days you reached 8000.",
    "Ton téléphone compte tes pas. Tu veux savoir combien de jours tu as atteint 8000.",
    "يحسب هاتفك خطواتك. تريد أن تعرف كم يومًا وصلت إلى 8000."
   ],
   "lang": "JavaScript",
   "code": "function goodDays(steps, goal) {\n  let count = 0;\n  for (const s of steps) {\n    if (s >= goal) {\n      count = count + 1;\n    }\n  }\n  return count;\n}\nconst week = [9200, 4100, 8000, 10500];\nconsole.log(goodDays(week, 8000));",
   "out": "3",
   "see": [
    "for … of takes the days one by one, and the function returns one answer: 3 good days.",
    "for … of prend les jours un par un, et la fonction renvoie une seule réponse : 3 bons jours.",
    "تأخذ for … of الأيام واحدًا تلو الآخر، وتُرجع الدالة جوابًا واحدًا: 3 أيام ناجحة."
   ]
  },
  {
   "icon": "🛵",
   "title": [
    "The nearest driver",
    "Le livreur le plus proche",
    "أقرب سائق توصيل"
   ],
   "story": [
    "A delivery service has several free drivers. It looks for the shortest distance to the restaurant.",
    "Un service de livraison a plusieurs livreurs libres. Il cherche la plus courte distance jusqu'au restaurant.",
    "لدى خدمة توصيل عدة سائقين متاحين. تبحث الخدمة عن أقصر مسافة إلى المطعم."
   ],
   "lang": "JavaScript",
   "code": "function nearest(distances) {\n  let best = distances[0];\n  for (const d of distances) {\n    if (d < best) {\n      best = d;\n    }\n  }\n  return best;\n}\nconst drivers = [4.2, 1.5, 3];\ndrivers.push(0.8);\nconsole.log(\"Nearest:\", nearest(drivers), \"km\");",
   "out": "Nearest: 0.8 km",
   "see": [
    "A new driver becomes free (push), and the same function finds the new best answer.",
    "Un nouveau livreur se libère (push), et la même fonction trouve la nouvelle meilleure réponse.",
    "يصبح سائق جديد متاحًا (push)، والدالة نفسها تجد أفضل جواب جديد."
   ]
  }
 ],
 "31": [
  {
   "icon": "➕",
   "title": [
    "The Follow button",
    "Le bouton « Suivre »",
    "زر «متابعة»"
   ],
   "story": [
    "You follow a singer. You click, and the button itself changes.",
    "Tu suis un chanteur. Tu cliques, et le bouton lui-même change.",
    "تتابع مغنيًا. تنقر فيتغير الزر نفسه."
   ],
   "lang": "JavaScript",
   "code": "const btn = document.querySelector(\"#follow\");\nbtn.addEventListener(\"click\", () => {\n  btn.textContent = \"Following ✓\";\n});",
   "out": [
    "Click: “Follow” becomes “Following ✓”.",
    "Clique : « Follow » devient « Following ✓ ».",
    "انقر: تتحول «Follow» إلى «Following ✓»."
   ],
   "see": [
    "querySelector finds the button, and textContent changes its words. The page does not reload.",
    "querySelector trouve le bouton, et textContent change son texte. La page ne se recharge pas.",
    "تعثر querySelector على الزر، وتغيّر textContent نصه، دون إعادة تحميل الصفحة."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\nbutton{font-size:18px;padding:10px 18px}\n<\/style>\n<h2>Your favourite singer<\/h2>\n<button id=\"follow\">Follow<\/button>\n<script>\nconst btn = document.querySelector(\"#follow\");\nbtn.addEventListener(\"click\", () => {\n  btn.textContent = \"Following ✓\";\n});\n<\/script>"
  },
  {
   "icon": "🔎",
   "title": [
    "Bigger text, please",
    "Un texte plus grand",
    "نص أكبر من فضلك"
   ],
   "story": [
    "You read the news on the bus and the letters are too small. One button makes them bigger.",
    "Tu lis les nouvelles dans le bus et les lettres sont trop petites. Un bouton les agrandit.",
    "تقرأ الأخبار في الحافلة والحروف صغيرة جدًا. زر واحد يكبّرها."
   ],
   "lang": "JavaScript",
   "code": "const btn = document.querySelector(\"#size\");\nconst text = document.querySelector(\"#article\");\n\nbtn.addEventListener(\"click\", () => {\n  text.classList.toggle(\"big\");\n});\n\n/* CSS: .big { font-size: 28px; } */",
   "out": [
    "Click: the text is big. Click again: it is normal.",
    "Clique : le texte est grand. Clique encore : il est normal.",
    "انقر: يصبح النص كبيرًا. انقر مرة أخرى: يعود عاديًا."
   ],
   "see": [
    "CSS describes the big style; JavaScript only switches the class on and off.",
    "Le CSS décrit le style agrandi ; JavaScript ne fait qu'activer et désactiver la classe.",
    "يصف CSS شكل النص الكبير، أما JavaScript فيكتفي بإضافة الصنف وإزالته."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\nbutton{font-size:18px;padding:10px 18px}\n.big { font-size: 28px; }\n<\/style>\n<button id=\"size\">Text size<\/button>\n<p id=\"article\">The new bus line opens on Monday. It runs every ten minutes, from 6:00 to 23:00.<\/p>\n<script>\nconst btn = document.querySelector(\"#size\");\nconst text = document.querySelector(\"#article\");\n\nbtn.addEventListener(\"click\", () => {\n  text.classList.toggle(\"big\");\n});\n\n/* CSS: .big { font-size: 28px; } */\n<\/script>"
  },
  {
   "icon": "👁️",
   "title": [
    "Hide my balance",
    "Masquer mon solde",
    "إخفاء رصيدي"
   ],
   "story": [
    "You open your bank app in a queue and someone is behind you. The eye button hides the amount.",
    "Tu ouvres ton application bancaire dans une file d'attente et quelqu'un est derrière toi. Le bouton en forme d'œil masque le montant.",
    "تفتح تطبيق البنك وأنت في طابور وخلفك شخص. زر العين يخفي المبلغ."
   ],
   "lang": "JavaScript",
   "code": "const eye = document.querySelector(\"#eye\");\nconst money = document.querySelector(\"#money\");\n\neye.addEventListener(\"click\", () => {\n  if (money.textContent === \"••••\") {\n    money.textContent = \"2450\";\n  } else {\n    money.textContent = \"••••\";\n  }\n  money.classList.toggle(\"grey\");\n});",
   "out": [
    "Click the eye: 2450 becomes ••••. Click again: it comes back.",
    "Clique sur l'œil : 2450 devient ••••. Clique encore : il revient.",
    "انقر على العين: يتحول 2450 إلى ••••. انقر مرة أخرى: يعود المبلغ."
   ],
   "see": [
    "One click changes the text and the class together; the money in the account does not move.",
    "Un seul clic change à la fois le texte et la classe ; l'argent du compte ne bouge pas.",
    "نقرة واحدة تغيّر النص والصنف معًا، أما المال في الحساب فلا يتغير."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\nbutton{font-size:18px;padding:10px 18px}\n#money{font-size:44px}\n.grey { color: #888; }\n<\/style>\n<p>My balance<\/p>\n<h1 id=\"money\">2450<\/h1>\n<button id=\"eye\">👁️ Show / hide<\/button>\n<script>\nconst eye = document.querySelector(\"#eye\");\nconst money = document.querySelector(\"#money\");\n\neye.addEventListener(\"click\", () => {\n  if (money.textContent === \"••••\") {\n    money.textContent = \"2450\";\n  } else {\n    money.textContent = \"••••\";\n  }\n  money.classList.toggle(\"grey\");\n});\n<\/script>"
  }
 ],
 "32": [
  {
   "icon": "✍️",
   "title": [
    "Counting characters",
    "Compter les caractères",
    "عدّ الحروف"
   ],
   "story": [
    "You write a short message. A small number shows how long it is while you type.",
    "Tu écris un court message. Un petit nombre montre sa longueur pendant que tu tapes.",
    "تكتب رسالة قصيرة. يظهر رقم صغير يبيّن طولها أثناء الكتابة."
   ],
   "lang": "JavaScript",
   "code": "const box = document.querySelector(\"#message\");\nconst count = document.querySelector(\"#count\");\nbox.addEventListener(\"input\", () => {\n  count.textContent = box.value.length;\n});",
   "out": [
    "Type “Hello”: the number goes up to 5.",
    "Tape « Hello » : le nombre monte jusqu'à 5.",
    "اكتب «Hello»: يرتفع الرقم إلى 5."
   ],
   "see": [
    "The input event happens at each change in the box, so the number is always up to date.",
    "L'événement input se produit à chaque changement dans la case, donc le nombre est toujours à jour.",
    "يقع الحدث input مع كل تغيير في الخانة، لذلك يبقى الرقم محدثًا دائمًا."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\ninput{font-size:18px;padding:8px}button{font-size:18px;padding:10px 18px}label{display:block;margin:0 0 12px}#out{font-size:24px;font-weight:bold}\n<\/style>\n<p>Your message<\/p>\n<input id=\"message\">\n<p>Characters: <b id=\"count\">0<\/b><\/p>\n<script>\nconst box = document.querySelector(\"#message\");\nconst count = document.querySelector(\"#count\");\nbox.addEventListener(\"input\", () => {\n  count.textContent = box.value.length;\n});\n<\/script>"
  },
  {
   "icon": "🧾",
   "title": [
    "Split the bill",
    "Partager l'addition",
    "تقسيم الفاتورة"
   ],
   "story": [
    "You eat out with friends and share the bill equally. You type the total and the number of people.",
    "Tu manges au restaurant avec des amis et vous partagez l'addition à parts égales. Tu tapes le total et le nombre de personnes.",
    "تأكل في مطعم مع أصدقائك وتتقاسمون الفاتورة بالتساوي. تكتب المجموع وعدد الأشخاص."
   ],
   "lang": "JavaScript",
   "code": "const form = document.querySelector(\"form\");\nconst out = document.querySelector(\"#out\");\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const bill = Number(form.bill.value);\n  const people = Number(form.people.value);\n  if (people > 0) {\n    out.textContent = \"Each pays \" + bill / people;\n  } else {\n    out.textContent = \"How many people?\";\n  }\n});",
   "out": [
    "Type 240 and 4, press the button: “Each pays 60”.",
    "Tape 240 et 4, appuie sur le bouton : « Each pays 60 ».",
    "اكتب 240 و4 ثم اضغط على الزر: «Each pays 60»."
   ],
   "see": [
    "Number() turns the typed text into numbers, and the if stops a division by zero.",
    "Number() transforme le texte tapé en nombres, et le if empêche une division par zéro.",
    "تحوّل Number() النص المكتوب إلى أعداد، ويمنع if القسمة على صفر."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\ninput{font-size:18px;padding:8px}button{font-size:18px;padding:10px 18px}label{display:block;margin:0 0 12px}#out{font-size:24px;font-weight:bold}\n<\/style>\n<form>\n  <label>Bill <input name=\"bill\" size=\"6\"><\/label>\n  <label>People <input name=\"people\" size=\"6\"><\/label>\n  <button>Split<\/button>\n<\/form>\n<p id=\"out\"><\/p>\n<script>\nconst form = document.querySelector(\"form\");\nconst out = document.querySelector(\"#out\");\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const bill = Number(form.bill.value);\n  const people = Number(form.people.value);\n  if (people > 0) {\n    out.textContent = \"Each pays \" + bill / people;\n  } else {\n    out.textContent = \"How many people?\";\n  }\n});\n<\/script>\n<script>\ndocument.addEventListener(\"click\", function (e) {\n  if (e.target.closest(\"a\")) { e.preventDefault(); return; }\n  var b = e.target.closest(\"form button\");\n  if (!b) return;\n  e.preventDefault();\n  if (b.form.reportValidity()) b.form.dispatchEvent(new Event(\"submit\", {cancelable: true}));\n});\n<\/script>"
  },
  {
   "icon": "💸",
   "title": [
    "Sending money",
    "Envoyer de l'argent",
    "إرسال المال"
   ],
   "story": [
    "In a payment app you send money to a friend. The app checks the amount before it accepts it.",
    "Dans une application de paiement, tu envoies de l'argent à un ami. L'application vérifie le montant avant de l'accepter.",
    "في تطبيق للدفع ترسل المال إلى صديق. يتحقق التطبيق من المبلغ قبل قبوله."
   ],
   "lang": "JavaScript",
   "code": "const balance = 500;\nconst form = document.querySelector(\"form\");\nconst out = document.querySelector(\"#out\");\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const amount = Number(form.amount.value);\n  let text = \"Sent: \" + amount;\n  if (amount <= 0) { text = \"Type more than 0\"; }\n  if (amount > balance) { text = \"Not enough money\"; }\n  out.textContent = text;\n});",
   "out": [
    "Try 0, then 900, then 120: two refusals, then “Sent: 120”.",
    "Essaie 0, puis 900, puis 120 : deux refus, puis « Sent: 120 ».",
    "جرّب 0 ثم 900 ثم 120: رفضان، ثم «Sent: 120»."
   ],
   "see": [
    "This is validation: a quick check in the page helps the user, and a real bank checks again on its server.",
    "C'est la validation : une vérification rapide dans la page aide l'utilisateur, et une vraie banque vérifie encore sur son serveur.",
    "هذا هو التحقق: فحص سريع في الصفحة يساعد المستخدم، والبنك الحقيقي يتحقق مرة أخرى على خادمه."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>\ninput{font-size:18px;padding:8px}button{font-size:18px;padding:10px 18px}label{display:block;margin:0 0 12px}#out{font-size:24px;font-weight:bold}\n<\/style>\n<p>Your balance: 500<\/p>\n<form>\n  <label>Amount <input name=\"amount\" type=\"number\"><\/label>\n  <button>Send<\/button>\n<\/form>\n<p id=\"out\"><\/p>\n<script>\nconst balance = 500;\nconst form = document.querySelector(\"form\");\nconst out = document.querySelector(\"#out\");\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const amount = Number(form.amount.value);\n  let text = \"Sent: \" + amount;\n  if (amount <= 0) { text = \"Type more than 0\"; }\n  if (amount > balance) { text = \"Not enough money\"; }\n  out.textContent = text;\n});\n<\/script>\n<script>\ndocument.addEventListener(\"click\", function (e) {\n  if (e.target.closest(\"a\")) { e.preventDefault(); return; }\n  var b = e.target.closest(\"form button\");\n  if (!b) return;\n  e.preventDefault();\n  if (b.form.reportValidity()) b.form.dispatchEvent(new Event(\"submit\", {cancelable: true}));\n});\n<\/script>"
  }
 ],
 "33": [
  {
   "icon": "📝",
   "title": [
    "A list becomes text",
    "Une liste devient du texte",
    "قائمة تتحول إلى نص"
   ],
   "story": [
    "You want to keep a small shopping list. The browser drawer only accepts text.",
    "Tu veux garder une petite liste de courses. Le tiroir du navigateur n'accepte que du texte.",
    "تريد حفظ قائمة مشتريات صغيرة. درج المتصفح لا يقبل إلا النصوص."
   ],
   "lang": "JavaScript",
   "code": "const toBuy = [\"bread\", \"milk\"];\nconst text = JSON.stringify(toBuy);\nconsole.log(text);",
   "out": "[\"bread\",\"milk\"]",
   "see": [
    "JSON.stringify writes the whole list as one line of text, ready to be saved.",
    "JSON.stringify écrit toute la liste en une seule ligne de texte, prête à être enregistrée.",
    "تكتب JSON.stringify القائمة كلها في سطر نصي واحد جاهز للحفظ."
   ]
  },
  {
   "icon": "💬",
   "title": [
    "The message you did not send",
    "Le message pas encore envoyé",
    "الرسالة التي لم ترسلها بعد"
   ],
   "story": [
    "You start a message, someone calls you, and the page closes. When you come back, your words are still there.",
    "Tu commences un message, quelqu'un t'appelle et la page se ferme. Quand tu reviens, tes mots sont toujours là.",
    "تبدأ كتابة رسالة، ثم يتصل بك أحد وتُغلق الصفحة. عندما تعود تجد كلماتك في مكانها."
   ],
   "lang": "JavaScript",
   "code": "const box = document.querySelector(\"#message\");\nbox.value = localStorage.getItem(\"draft\") || \"\";\n\nbox.addEventListener(\"input\", () => {\n  localStorage.setItem(\"draft\", box.value);\n});",
   "out": [
    "Type a few words, then press “Close and reopen the page”: they are still there.",
    "Tape quelques mots, puis appuie sur « Close and reopen the page » : ils sont toujours là.",
    "اكتب بضع كلمات ثم اضغط على «Close and reopen the page»: تجدها ما زالت موجودة."
   ],
   "see": [
    "setItem saves at each change, and getItem reads the text back when the page opens.",
    "setItem enregistre à chaque changement, et getItem relit le texte à l'ouverture de la page.",
    "تحفظ setItem النص مع كل تغيير، وتقرؤه getItem من جديد عند فتح الصفحة."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>button,input{font-size:18px;padding:8px 12px}#again{margin-top:28px;background:#eee;border:1px solid #999}<\/style>\n<div id=\"app\"><\/div>\n<button id=\"again\">↻ Close and reopen the page<\/button>\n<script>\nvar data = {};\nvar store = {\n  getItem: function (k) { return k in data ? data[k] : null; },\n  setItem: function (k, v) { data[k] = String(v); }\n};\nfunction openPage(localStorage) {\n  document.querySelector(\"#app\").innerHTML = \"<p>Your message<\\/p><input id=\\\"message\\\" size=\\\"30\\\">\";\nconst box = document.querySelector(\"#message\");\nbox.value = localStorage.getItem(\"draft\") || \"\";\n\nbox.addEventListener(\"input\", () => {\n  localStorage.setItem(\"draft\", box.value);\n});\n}\ndocument.querySelector(\"#again\").addEventListener(\"click\", function () { openPage(store); });\nopenPage(store);\n<\/script>"
  },
  {
   "icon": "🎧",
   "title": [
    "The basket that remembers",
    "Le panier qui se souvient",
    "السلة التي تتذكر"
   ],
   "story": [
    "You add headphones to an online basket and decide to pay tomorrow. The next day, the basket is not empty.",
    "Tu ajoutes un casque audio à un panier en ligne et tu décides de payer demain. Le lendemain, le panier n'est pas vide.",
    "تضيف سماعات إلى سلة متجر إلكتروني وتقرر الدفع غدًا. في اليوم التالي لا تجد السلة فارغة."
   ],
   "lang": "JavaScript",
   "code": "const saved = localStorage.getItem(\"basket\");\nconst basket = JSON.parse(saved || \"[]\");\nconst badge = document.querySelector(\"#badge\");\nconst add = document.querySelector(\"#add\");\nbadge.textContent = basket.length;\n\nadd.addEventListener(\"click\", () => {\n  basket.push(\"Headphones\");\n  localStorage.setItem(\"basket\", JSON.stringify(basket));\n  badge.textContent = basket.length;\n});",
   "out": [
    "Click “Add” twice, then reopen the page: the basket still shows 2.",
    "Clique deux fois sur « Add », puis rouvre la page : le panier affiche toujours 2.",
    "انقر مرتين على «Add» ثم افتح الصفحة من جديد: ما زالت السلة تعرض 2."
   ],
   "see": [
    "Array, page, event and localStorage work together: this is your to-do list with products instead of tasks.",
    "Tableau, page, événement et localStorage travaillent ensemble : c'est ta liste de tâches, avec des produits à la place des tâches.",
    "تعمل المصفوفة والصفحة والحدث وlocalStorage معًا: إنها قائمة مهامك، لكن بمنتجات بدل المهام."
   ],
   "page": "<style>body{font-family:Arial,sans-serif;margin:16px;background:#fff;color:#222;line-height:1.35}h1{font-size:26px;margin:6px 0 10px}h2{font-size:20px;margin:10px 0 6px}p{margin:8px 0}<\/style>\n<style>button,input{font-size:18px;padding:8px 12px}#again{margin-top:28px;background:#eee;border:1px solid #999}<\/style>\n<div id=\"app\"><\/div>\n<button id=\"again\">↻ Close and reopen the page<\/button>\n<script>\nvar data = {};\nvar store = {\n  getItem: function (k) { return k in data ? data[k] : null; },\n  setItem: function (k, v) { data[k] = String(v); }\n};\nfunction openPage(localStorage) {\n  document.querySelector(\"#app\").innerHTML = \"<p>🛒 Basket: <b id=\\\"badge\\\"><\\/b><\\/p><h2>Headphones, 150<\\/h2><button id=\\\"add\\\">Add<\\/button>\";\nconst saved = localStorage.getItem(\"basket\");\nconst basket = JSON.parse(saved || \"[]\");\nconst badge = document.querySelector(\"#badge\");\nconst add = document.querySelector(\"#add\");\nbadge.textContent = basket.length;\n\nadd.addEventListener(\"click\", () => {\n  basket.push(\"Headphones\");\n  localStorage.setItem(\"basket\", JSON.stringify(basket));\n  badge.textContent = basket.length;\n});\n}\ndocument.querySelector(\"#again\").addEventListener(\"click\", function () { openPage(store); });\nopenPage(store);\n<\/script>"
  }
 ]
};
