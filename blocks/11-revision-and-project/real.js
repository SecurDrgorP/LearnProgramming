window.REAL = {
 "49": [
  {
   "icon": "👣",
   "title": [
    "Did you walk enough?",
    "As-tu assez marché ?",
    "هل مشيت بما يكفي؟"
   ],
   "story": [
    "Your phone counted your steps for two days. Your goal is more than 5000.",
    "Ton téléphone a compté tes pas pendant deux jours. Ton objectif : plus de 5000.",
    "عدّ هاتفك خطواتك خلال يومين. هدفك أكثر من 5000 خطوة."
   ],
   "lang": "Python",
   "code": "steps = [4000, 9000]\nfor s in steps:\n    print(s > 5000)",
   "out": "False\nTrue",
   "see": [
    "Predict first: how many lines, and which words? The loop runs once for each day.",
    "Devine d'abord : combien de lignes, et quels mots ? La boucle tourne une fois pour chaque jour.",
    "توقّع أولا: كم سطرا سيظهر، وأي كلمات؟ تدور الحلقة مرة واحدة لكل يوم."
   ]
  },
  {
   "icon": "🎧",
   "title": [
    "Songs for a short trip",
    "Des chansons pour un petit trajet",
    "أغان لرحلة قصيرة"
   ],
   "story": [
    "Your bus trip takes 10 minutes. Which songs of your playlist can you hear to the end?",
    "Ton trajet en bus dure 10 minutes. Quelles chansons de ta liste peux-tu écouter jusqu'au bout ?",
    "تستغرق رحلتك بالحافلة 10 دقائق. أي أغان من قائمتك يمكنك سماعها حتى النهاية؟"
   ],
   "lang": "Python",
   "code": "songs = [3, 5, 4, 6]\nleft = 10\n\nfor minutes in songs:\n    if minutes <= left:\n        left = left - minutes\n        print(\"Play\", minutes, \"min, left:\", left)\n    else:\n        print(\"Skip\", minutes, \"min\")",
   "out": "Play 3 min, left: 7\nPlay 5 min, left: 2\nSkip 4 min\nSkip 6 min",
   "see": [
    "Follow the variable left on paper: 10, 7, 2. List, loop and condition work together.",
    "Suis la variable left sur papier : 10, 7, 2. La liste, la boucle et la condition travaillent ensemble.",
    "تتبّع المتغير left على الورق: 10 ثم 7 ثم 2. القائمة والحلقة والشرط تعمل معا."
   ]
  },
  {
   "icon": "🛵",
   "title": [
    "Free delivery from 300",
    "Livraison gratuite à partir de 300",
    "توصيل مجاني ابتداء من 300"
   ],
   "story": [
    "An online shop charges 25 for delivery, but it is free from 300. Its program calculates what each customer pays.",
    "Une boutique en ligne prend 25 pour la livraison, mais c'est gratuit à partir de 300. Son programme calcule ce que paie chaque client.",
    "يأخذ متجر إلكتروني 25 مقابل التوصيل، لكنه مجاني ابتداء من 300. يحسب برنامجه ما يدفعه كل زبون."
   ],
   "lang": "Python",
   "code": "def delivery(total):\n    if total >= 300:\n        return 0\n    return 25\n\norders = [120, 340, 300]\nfor order in orders:\n    fee = delivery(order)\n    print(order, \"+\", fee, \"=\", order + fee)",
   "out": "120 + 25 = 145\n340 + 0 = 340\n300 + 0 = 300",
   "see": [
    "Look at the order of exactly 300. With > in place of >=, this customer would pay 25 too much.",
    "Regarde la commande de 300 exactement. Avec > à la place de >=, ce client paierait 25 de trop.",
    "انظر إلى الطلب الذي قيمته 300 بالضبط. لو كتبنا > بدل >= لدفع هذا الزبون 25 زيادة."
   ]
  }
 ],
 "50": [
  {
   "icon": "🚏",
   "title": [
    "One message, four languages",
    "Un message, quatre langages",
    "رسالة واحدة وأربع لغات"
   ],
   "story": [
    "A screen at the bus stop shows one message. Here it is in the four languages you know.",
    "Un écran à l'arrêt de bus affiche un message. Le voici dans les quatre langages que tu connais.",
    "تعرض شاشة في موقف الحافلة رسالة واحدة. ها هي باللغات الأربع التي تعرفها."
   ],
   "lang": [
    "Four languages",
    "Quatre langages",
    "أربع لغات"
   ],
   "code": "Python  print(\"Bus in 5 min\")\nJS      console.log(\"Bus in 5 min\");\nJava    System.out.println(\"Bus in 5 min\");\nC++     cout << \"Bus in 5 min\";",
   "out": "Bus in 5 min",
   "see": [
    "The idea is the same: send a text to the screen. Only the spelling changes.",
    "L'idée est la même : envoyer un texte à l'écran. Seule l'écriture change.",
    "الفكرة نفسها: إرسال نص إلى الشاشة. طريقة الكتابة وحدها تتغير."
   ],
   "norun": true
  },
  {
   "icon": "💧",
   "title": [
    "Count your glasses of water",
    "Compte tes verres d'eau",
    "عدّ أكواب الماء"
   ],
   "story": [
    "You want to drink more water. One click for each glass, and the page counts for you.",
    "Tu veux boire plus d'eau. Un clic pour chaque verre, et la page compte pour toi.",
    "تريد أن تشرب ماء أكثر. نقرة واحدة لكل كوب، والصفحة تعدّ بدلا منك."
   ],
   "lang": "HTML",
   "code": "<style> b { color: green; font-size: 32px; } </style>\n\n<p>Glasses of water: <b id=\"count\">0</b></p>\n<button onclick=\"drink()\">I drank one</button>\n\n<script>\nlet n = 0;\nfunction drink() {\n  n = n + 1;\n  document.getElementById(\"count\").textContent = n;\n}\n</script>",
   "see": [
    "Find the three jobs: HTML puts the text and the button, CSS makes the number green, JavaScript counts.",
    "Trouve les trois rôles : HTML pose le texte et le bouton, CSS met le nombre en vert, JavaScript compte.",
    "ابحث عن الأدوار الثلاثة: يضع HTML النص والزر، ويلوّن CSS العدد بالأخضر، ويقوم JavaScript بالعد."
   ],
   "page": "<style> b { color: green; font-size: 32px; } </style>\n\n<p>Glasses of water: <b id=\"count\">0</b></p>\n<button onclick=\"drink()\">I drank one</button>\n\n<script>\nlet n = 0;\nfunction drink() {\n  n = n + 1;\n  document.getElementById(\"count\").textContent = n;\n}\n</script>"
  },
  {
   "icon": "🏬",
   "title": [
    "Repair the stock program",
    "Répare le programme du stock",
    "أصلح برنامج المخزون"
   ],
   "story": [
    "Every night, a shop's program lists the products to order again. It crashed after the last product: somebody had written <= in the loop.",
    "Chaque nuit, le programme d'un magasin liste les produits à recommander. Il plantait après le dernier produit : quelqu'un avait écrit <= dans la boucle.",
    "كل ليلة يعرض برنامج أحد المتاجر المنتجات التي يجب طلبها من جديد. كان يتوقف بعد آخر منتج: كتب أحدهم <= في الحلقة."
   ],
   "lang": "Java",
   "code": "public class Main {\n  public static void main(String[] args) {\n    int[] stock = {12, 0, 5};\n    // The bug was: i <= stock.length\n    for (int i = 0; i < stock.length; i++) {\n      if (stock[i] == 0) {\n        System.out.println(\"Order product \" + i);\n      }\n    }\n  }\n}",
   "out": "Order product 1",
   "see": [
    "Three products have the numbers 0, 1 and 2. With <=, the loop also asks for number 3, which does not exist.",
    "Trois produits portent les numéros 0, 1 et 2. Avec <=, la boucle demande aussi le numéro 3, qui n'existe pas.",
    "للمنتجات الثلاثة الأرقام 0 و1 و2. مع <= تطلب الحلقة أيضا الرقم 3، وهو غير موجود."
   ]
  }
 ],
 "51": [
  {
   "icon": "🔁",
   "title": [
    "Close it, open it again",
    "Ferme, puis rouvre",
    "أغلقه ثم افتحه من جديد"
   ],
   "story": [
    "Before you leave home, you check that the door is locked. Do the same with your app: one quick check.",
    "Avant de partir de chez toi, tu vérifies que la porte est fermée. Fais pareil avec ton application : une vérification rapide.",
    "قبل أن تغادر البيت، تتأكد من أن الباب مغلق. افعل الشيء نفسه مع تطبيقك: تحقق سريع."
   ],
   "lang": [
    "Quick check",
    "Vérification rapide",
    "تحقق سريع"
   ],
   "code": [
    "1. Close the app completely\n2. Open it again: does it start without errors?",
    "1. Ferme complètement l'application\n2. Rouvre-la : démarre-t-elle sans erreur ?",
    "1. أغلق التطبيق تماما\n2. افتحه من جديد: هل يبدأ بدون أخطاء؟"
   ],
   "see": [
    "It takes one minute, and it finds the worst problem: an app that does not start.",
    "Cela prend une minute et trouve le pire problème : une application qui ne démarre pas.",
    "يستغرق ذلك دقيقة واحدة، ويكشف أسوأ مشكلة: تطبيق لا يبدأ."
   ]
  },
  {
   "icon": "📱",
   "title": [
    "Give your phone to a friend",
    "Donne ton téléphone à un ami",
    "أعط هاتفك لصديق"
   ],
   "story": [
    "In a café, a friend tries your app for shared costs. You say nothing: you watch and take notes.",
    "Au café, un ami essaie ton application de dépenses partagées. Tu ne dis rien : tu regardes et tu notes.",
    "في المقهى يجرب صديق تطبيقك للمصاريف المشتركة. لا تقل شيئا: راقب وسجّل ملاحظاتك."
   ],
   "lang": [
    "Your notes",
    "Tes notes",
    "ملاحظاتك"
   ],
   "code": [
    "1. Types \"fifty\", not 50. The app stops.\n   -> repair today\n2. Does not see the Save button.\n   -> make it bigger today\n3. \"Can you add a dark mode?\"\n   -> new feature: not now",
    "1. Il écrit « cinquante », pas 50. L'application s'arrête.\n   -> à réparer aujourd'hui\n2. Il ne voit pas le bouton Enregistrer.\n   -> à agrandir aujourd'hui\n3. « Tu peux ajouter un mode sombre ? »\n   -> nouvelle fonctionnalité : pas maintenant",
    "1. يكتب «خمسون» بدل 50. يتوقف التطبيق.\n   الإصلاح اليوم\n2. لا يرى زر الحفظ.\n   نجعله أكبر اليوم\n3. «هل يمكنك إضافة الوضع الداكن؟»\n   ميزة جديدة: ليس الآن"
   ],
   "see": [
    "Your friend does things you never thought of. Sort the notes: repair now, or leave for later.",
    "Ton ami fait des choses auxquelles tu n'avais pas pensé. Trie tes notes : réparer maintenant, ou laisser pour plus tard.",
    "يفعل صديقك أشياء لم تفكر فيها. رتّب ملاحظاتك: إصلاح الآن، أو تأجيل."
   ]
  },
  {
   "icon": "🏷️",
   "title": [
    "Three days before the big sale",
    "Trois jours avant les soldes",
    "ثلاثة أيام قبل موسم التخفيضات"
   ],
   "story": [
    "An online shop prepares for its busiest day. The team stops adding new things and only makes the site solid.",
    "Une boutique en ligne prépare sa plus grosse journée. L'équipe n'ajoute plus rien de nouveau : elle rend le site solide.",
    "يستعد متجر إلكتروني لأكثر أيامه ازدحاما. يتوقف الفريق عن إضافة أي جديد، ويهتم فقط بجعل الموقع متينا."
   ],
   "lang": [
    "Team plan",
    "Plan de l'équipe",
    "خطة الفريق"
   ],
   "code": [
    "3 days before: no new features, only repairs\n2 days before: five people place a test order\n   Bug found: quantity 0 is accepted\n   Repair -> test again -> commit\n1 day before:  backup of the site and the orders\n   Rehearse: who does what if the site stops?\nThe day:       open, and watch the first orders",
    "3 jours avant : rien de nouveau, que des réparations\n2 jours avant : cinq personnes font une commande test\n   Bug trouvé : la quantité 0 est acceptée\n   Réparer -> tester encore -> commit\n1 jour avant :  sauvegarde du site et des commandes\n   Répéter : qui fait quoi si le site s'arrête ?\nLe jour J :     ouvrir, suivre les premières commandes",
    "قبل 3 أيام: لا ميزات جديدة، إصلاحات فقط\nقبل يومين: خمسة أشخاص يجربون تقديم طلب\n   خطأ مكتشف: الكمية 0 مقبولة\n   إصلاح، ثم اختبار جديد، ثم حفظة (commit)\nقبل يوم: نسخة احتياطية من الموقع والطلبات\n   تدريب: من يفعل ماذا إذا توقف الموقع؟\nيوم التخفيضات: نفتح ونراقب الطلبات الأولى"
   ],
   "see": [
    "Repair, test with people, make a backup, rehearse: exactly what you do for your own project.",
    "Réparer, tester avec des gens, sauvegarder, répéter : exactement ce que tu fais pour ton projet.",
    "إصلاح، واختبار مع الناس، ونسخة احتياطية، وتدريب: هذا بالضبط ما تفعله في مشروعك."
   ]
  }
 ],
 "52": [
  {
   "icon": "💬",
   "title": [
    "Your app in one sentence",
    "Ton application en une phrase",
    "تطبيقك في جملة واحدة"
   ],
   "story": [
    "Somebody in the lift asks: “What did you make?” You have ten seconds.",
    "Dans l'ascenseur, quelqu'un te demande : « Tu as fait quoi ? » Tu as dix secondes.",
    "يسألك أحدهم في المصعد: «ماذا صنعت؟» لديك عشر ثوان."
   ],
   "lang": [
    "Your sentence",
    "Ta phrase",
    "جملتك"
   ],
   "code": [
    "My app helps (who?) to (do what?).\nMy app helps flatmates to share their costs.",
    "Mon application aide (qui ?) à (faire quoi ?).\nMon appli aide des colocataires à partager les frais.",
    "تطبيقي يساعد (من؟) على (ماذا؟).\nتطبيقي يساعد شركاء السكن على تقاسم المصاريف."
   ],
   "see": [
    "Who it is for, and which problem it solves. Start your talk with this sentence.",
    "Pour qui, et quel problème elle règle. Commence ta présentation par cette phrase.",
    "لمن هذا التطبيق، وأي مشكلة يحل. ابدأ عرضك بهذه الجملة."
   ]
  },
  {
   "icon": "☕",
   "title": [
    "You recommend an app to a friend",
    "Tu conseilles une application à un ami",
    "تنصح صديقا بتطبيق"
   ],
   "story": [
    "At the café, you talk about an app you like. Without knowing it, you already make a good presentation.",
    "Au café, tu parles d'une application que tu aimes. Sans le savoir, tu fais déjà une bonne présentation.",
    "في المقهى تتحدث عن تطبيق يعجبك. ودون أن تدري، تقدم عرضا جيدا."
   ],
   "lang": [
    "What you say",
    "Ce que tu dis",
    "ما تقوله"
   ],
   "code": [
    "Problem: \"I always forgot my appointments.\"\nDemo:    \"Look: I type it here, and it reminds me.\"\nHard:    \"The first setup took me a while.\"\nNext:    \"Now I want to share it with my family.\"",
    "Problème :  « J'oubliais toujours mes rendez-vous. »\nDémo :      « Regarde : j'écris ici, et ça me prévient. »\nDifficile : « Au début, le réglage m'a pris du temps. »\nEnsuite :   « Je veux le partager avec ma famille. »",
    "المشكلة: «كنت أنسى مواعيدي دائما.»\nالعرض: «انظر: أكتب هنا، فيذكّرني.»\nالصعوبة: «في البداية أخذ مني الإعداد بعض الوقت.»\nالخطوة التالية: «أريد أن أشاركه مع عائلتي.»"
   ],
   "see": [
    "Problem, demo, what was hard, what is next: the same order as your 5 minutes.",
    "Problème, démo, ce qui était difficile, la suite : le même ordre que tes 5 minutes.",
    "المشكلة، ثم العرض، ثم ما كان صعبا، ثم الخطوة التالية: الترتيب نفسه في دقائقك الخمس."
   ]
  },
  {
   "icon": "🏋️",
   "title": [
    "Five minutes with a gym owner",
    "Cinq minutes avec le gérant d'une salle de sport",
    "خمس دقائق مع صاحب ناد رياضي"
   ],
   "story": [
    "You made a booking app for a gym. The owner has five minutes, and will then decide whether to try it.",
    "Tu as créé une application de réservation pour une salle de sport. Le gérant a cinq minutes, puis il décidera de l'essayer ou non.",
    "صنعت تطبيق حجز لناد رياضي. لدى صاحب النادي خمس دقائق، ثم يقرر هل يجربه أم لا."
   ],
   "lang": [
    "Plan of the talk",
    "Plan de la présentation",
    "خطة العرض"
   ],
   "code": [
    "0:00  \"On Mondays your phone never stops ringing.\"\n1:00  Live demo: a member books the 18:00 class\n3:00  One piece of code: a full class is refused\n4:00  What was hard: two bookings at the same time\n4:30  What is next: cancel from the phone\nPlan B: a short video, if there is no internet\nLast question: \"What would help you most?\"",
    "0:00  « Le lundi, votre téléphone sonne sans arrêt. »\n1:00  Démo : un membre réserve le cours de 18:00\n3:00  Un bout de code : un cours complet est refusé\n4:00  Difficile : deux réservations en même temps\n4:30  La suite : annuler depuis le téléphone\nPlan B : une courte vidéo, s'il n'y a pas d'internet\nDernière question : « Qu'est-ce qui vous aiderait ? »",
    "الدقيقة 0:00 «يوم الاثنين لا يتوقف هاتفكم عن الرنين.»\nالدقيقة 1:00 عرض حي: مشترك يحجز حصة 18:00\nالدقيقة 3:00 جزء من الشفرة: رفض الحجز في حصة ممتلئة\nالدقيقة 4:00 ما كان صعبا: حجزان في الوقت نفسه\nالدقيقة 4:30 الخطوة التالية: الإلغاء من الهاتف\nالخطة البديلة: فيديو قصير إذا انقطع الإنترنت\nالسؤال الأخير: «ما أكثر شيء قد يساعدكم؟»"
   ],
   "see": [
    "Start with the listener's problem, not with your code. Then show, and be honest.",
    "Commence par le problème de la personne qui écoute, pas par ton code. Ensuite, montre et reste honnête.",
    "ابدأ بمشكلة من يستمع إليك، لا بشفرتك. ثم اعرض عملك وكن صريحا."
   ]
  }
 ]
};
