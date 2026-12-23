window.REAL = {
 "41": [
  {
   "icon": "📄",
   "title": [
    "Your CV gets one new line",
    "Une ligne de plus dans ton CV",
    "سطر جديد في سيرتك الذاتية"
   ],
   "story": [
    "You add your latest job to your CV page. You keep a photo of this version.",
    "Tu ajoutes ton dernier emploi à la page de ton CV. Tu gardes une photo de cette version.",
    "تضيف آخر عمل لك إلى صفحة سيرتك الذاتية. وتحتفظ بصورة لهذه النسخة."
   ],
   "lang": "Terminal",
   "code": "git add cv.html\ngit commit -m \"Add my latest job\"",
   "see": [
    "Two commands, one photo: add chooses the file, commit takes the photo with a message.",
    "Deux commandes, une photo : add choisit le fichier, commit prend la photo avec un message.",
    "أمران وصورة واحدة: يختار add الملف، ويلتقط commit الصورة مع رسالة."
   ],
   "norun": true
  },
  {
   "icon": "🗂️",
   "title": [
    "No more “final-v2-really-final”",
    "Fini « final-v2-vraiment-final »",
    "وداعا لأسماء مثل «النسخة الأخيرة 2»"
   ],
   "story": [
    "You often change the page with your monthly budget. Instead of ten copies with strange names, you keep one file and its history.",
    "Tu modifies souvent la page de ton budget du mois. Au lieu de dix copies aux noms bizarres, tu gardes un seul fichier et son histoire.",
    "تعدّل كثيرا صفحة ميزانيتك الشهرية. بدل عشر نسخ بأسماء غريبة، تحتفظ بملف واحد وبتاريخه."
   ],
   "lang": "Terminal",
   "code": "git add budget.html\ngit commit -m \"Add the rent\"\n\ngit add budget.html\ngit commit -m \"Add the gym\"\n\ngit log --oneline",
   "out": "b7e41d2 Add the gym\n3fa90c6 Add the rent",
   "see": [
    "The last command, git log, shows the list of photos, the newest first. Each one has a code and your message.",
    "La dernière commande, git log, montre la liste des photos, la plus récente en premier. Chacune a un code et ton message.",
    "يعرض الأمر الأخير git log قائمة الصور، والأحدث في الأعلى. لكل صورة رمز ورسالتك."
   ],
   "norun": true
  },
  {
   "icon": "🔐",
   "title": [
    "The shop site and its secret file",
    "Le site du magasin et son fichier secret",
    "موقع المتجر وملفه السري"
   ],
   "story": [
    "You update the site of a shop. The folder also has a new file with a password: it must never reach GitHub.",
    "Tu mets à jour le site d'un magasin. Le dossier contient aussi un nouveau fichier avec un mot de passe : il ne doit jamais arriver sur GitHub.",
    "تحدّث موقع أحد المتاجر. وفي المجلد أيضا ملف جديد فيه كلمة مرور: يجب ألا يصل أبدا إلى GitHub."
   ],
   "lang": "Terminal",
   "code": "# The file .gitignore contains one line:\n#   secrets.txt\n\ngit add .\ngit commit -m \"New opening hours\"\ngit push",
   "out": [
    "On GitHub: index.html, .gitignore\nOnly on your computer: secrets.txt",
    "Sur GitHub : index.html, .gitignore\nSeulement sur ton ordinateur : secrets.txt",
    "على GitHub: الملفان index.html و .gitignore\nعلى حاسوبك فقط: الملف secrets.txt"
   ],
   "see": [
    "Git skips the new files named in .gitignore. The team gets the site, and the password stays with you.",
    "Git ignore les nouveaux fichiers nommés dans .gitignore. L'équipe reçoit le site, et le mot de passe reste chez toi.",
    "يتجاهل Git الملفات الجديدة المذكورة في .gitignore. يصل الموقع إلى الفريق، وتبقى كلمة المرور عندك."
   ],
   "norun": true
  }
 ],
 "42": [
  {
   "icon": "🕘",
   "title": [
    "“When are you open?”",
    "« Vous ouvrez à quelle heure ? »",
    "«متى تفتحون؟»"
   ],
   "story": [
    "Customers always ask a shop the same question. One address gives the answer.",
    "Les clients posent toujours la même question au magasin. Une adresse donne la réponse.",
    "يطرح الزبائن دائما السؤال نفسه على المحل. عنوان واحد يعطي الجواب."
   ],
   "lang": "Python",
   "code": "@app.route(\"/hours\")\ndef hours():\n    return \"Open 9:00 to 19:00\"",
   "out": "http://127.0.0.1:5000/hours  shows  Open 9:00 to 19:00",
   "see": [
    "The route links the address /hours to the function just below it.",
    "La route relie l'adresse /hours à la fonction juste en dessous.",
    "يربط المسار (route) العنوان /hours بالدالة التي تحته مباشرة."
   ],
   "norun": true
  },
  {
   "icon": "🎉",
   "title": [
    "The house-warming party",
    "La pendaison de crémaillère",
    "حفلة البيت الجديد"
   ],
   "story": [
    "You invite friends to your new flat. Everybody asks “what time?” and “what do I bring?”, so you make a mini-site.",
    "Tu invites des amis dans ton nouvel appartement. Tout le monde demande « à quelle heure ? » et « j'apporte quoi ? », alors tu fais un mini-site.",
    "تدعو أصدقاءك إلى شقتك الجديدة. الجميع يسأل «في أي ساعة؟» و«ماذا أحضر؟»، فتصنع موقعا صغيرا."
   ],
   "lang": "Python",
   "code": "from flask import Flask\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"<h1>Saturday, 20:00</h1>\"\n\n@app.route(\"/bring\")\ndef bring():\n    return \"<p>A dessert or some drinks</p>\"",
   "out": "http://127.0.0.1:5000/  shows  Saturday, 20:00\nhttp://127.0.0.1:5000/bring  shows  A dessert or some drinks",
   "see": [
    "Two questions, two addresses, two functions. Flask calls the right one, like a waiter.",
    "Deux questions, deux adresses, deux fonctions. Flask appelle la bonne, comme un serveur au restaurant.",
    "سؤالان وعنوانان ودالتان. يستدعي Flask الدالة المناسبة، مثل نادل في مطعم."
   ],
   "norun": true
  },
  {
   "icon": "🚚",
   "title": [
    "Where is my parcel?",
    "Où est mon colis ?",
    "أين طردي؟"
   ],
   "story": [
    "A delivery service has one tracking page. The design never changes, only the status of the parcel does.",
    "Un service de livraison a une page de suivi. Le design ne change jamais, seul l'état du colis change.",
    "لشركة توصيل صفحة لتتبع الطرود. التصميم لا يتغير أبدا، وحالة الطرد وحدها تتغير."
   ],
   "lang": "Python",
   "code": "from flask import Flask, render_template\napp = Flask(__name__)\n\n@app.route(\"/parcel\")\ndef parcel():\n    status = \"On its way\"\n    return render_template(\"parcel.html\", status=status)\n\n# In the file templates/parcel.html:\n#   <h1>Your parcel</h1>\n#   <p>{{ status }}</p>",
   "out": "http://127.0.0.1:5000/parcel  shows\nYour parcel\nOn its way",
   "see": [
    "The template is a page with a hole: {{ status }}. Python fills the hole, and the HTML stays in its own file.",
    "Le modèle (template) est une page avec un trou : {{ status }}. Python remplit le trou, et le HTML reste dans son propre fichier.",
    "القالب صفحة فيها فراغ: {{ status }}. تملأ Python هذا الفراغ، ويبقى HTML في ملفه الخاص."
   ],
   "norun": true
  }
 ],
 "43": [
  {
   "icon": "💸",
   "title": [
    "Note what you spent",
    "Note ta dépense",
    "سجّل ما أنفقته"
   ],
   "story": [
    "You spent 35 today. You write it in your notebook so that you do not forget it.",
    "Tu as dépensé 35 aujourd'hui. Tu l'écris dans ton carnet pour ne pas l'oublier.",
    "أنفقت 35 اليوم. تكتب ذلك في دفترك حتى لا تنساه."
   ],
   "lang": "Python",
   "code": "db.execute(\"INSERT INTO spent VALUES (?)\", (35,))\ndb.commit()",
   "see": [
    "INSERT writes the line, commit() keeps it for good. The value 35 takes the place of the question mark.",
    "INSERT écrit la ligne, commit() la garde pour de bon. La valeur 35 prend la place du point d'interrogation.",
    "تكتب INSERT السطر، وتحفظه commit() نهائيا. وتأخذ القيمة 35 مكان علامة الاستفهام."
   ],
   "norun": true
  },
  {
   "icon": "🏃",
   "title": [
    "Your running diary",
    "Ton carnet de course",
    "مفكرة الجري"
   ],
   "story": [
    "You run twice a week and want to keep the day and the distance, even after you switch off the computer.",
    "Tu cours deux fois par semaine et tu veux garder le jour et la distance, même après avoir éteint l'ordinateur.",
    "تجري مرتين في الأسبوع وتريد حفظ اليوم والمسافة، حتى بعد إطفاء الحاسوب."
   ],
   "lang": "Python",
   "code": "import sqlite3\ndb = sqlite3.connect(\"runs.db\")\ndb.execute(\n  \"CREATE TABLE IF NOT EXISTS runs(day, km)\")\nadd = \"INSERT INTO runs VALUES (?, ?)\"\ndb.execute(add, (\"Monday\", 5))\ndb.execute(add, (\"Thursday\", 8))\ndb.commit()\n\nfor day, km in db.execute(\"SELECT day, km FROM runs\"):\n    print(day, km, \"km\")",
   "out": "Monday 5 km\nThursday 8 km",
   "see": [
    "The data lives in the file runs.db. Run the program again: the old lines are still there, and two more are added.",
    "Les données vivent dans le fichier runs.db. Relance le programme : les anciennes lignes sont toujours là, et deux autres s'ajoutent.",
    "البيانات محفوظة في الملف runs.db. شغّل البرنامج مرة أخرى: الأسطر القديمة ما زالت هناك، ويضاف إليها سطران."
   ]
  },
  {
   "icon": "🩺",
   "title": [
    "Book a visit to the clinic",
    "Prendre rendez-vous à la clinique",
    "حجز موعد في العيادة"
   ],
   "story": [
    "A patient fills in a form with a name and a day, then clicks “Book”. The clinic finds the visit in its table.",
    "Un patient remplit un formulaire avec un nom et un jour, puis clique sur « Réserver ». La clinique retrouve le rendez-vous dans sa table.",
    "يملأ المريض نموذجا فيه الاسم واليوم، ثم ينقر على «احجز». وتجد العيادة الموعد في جدولها."
   ],
   "lang": "Python",
   "code": "# At the top: import sqlite3, and request from flask\n@app.route(\"/book\", methods=[\"POST\"])\ndef book():\n    name = request.form[\"name\"]\n    day = request.form[\"day\"]\n    db = sqlite3.connect(\"clinic.db\")\n    db.execute(\"INSERT INTO visits VALUES (?, ?)\",\n               (name, day))\n    db.commit()\n    db.close()\n    return \"Your visit is booked\"",
   "out": "Your visit is booked",
   "see": [
    "The full journey: form → route → database. The question marks keep the table safe, whatever people type.",
    "Le trajet complet : formulaire → route → base de données. Les points d'interrogation protègent la table, quoi que les gens écrivent.",
    "الرحلة كاملة: من النموذج إلى المسار (route) ثم إلى قاعدة البيانات. وعلامات الاستفهام تحمي الجدول مهما كتب الناس."
   ],
   "norun": true
  }
 ],
 "44": [
  {
   "icon": "🥖",
   "title": [
    "One small need",
    "Un petit besoin",
    "حاجة بسيطة"
   ],
   "story": [
    "A bakery wants a small site with the prices of the day. You already know Python.",
    "Une boulangerie veut un petit site avec les prix du jour. Tu connais déjà Python.",
    "يريد مخبز موقعا صغيرا فيه أسعار اليوم. وأنت تعرف Python."
   ],
   "lang": [
    "Which tool?",
    "Quel outil ?",
    "أي أداة؟"
   ],
   "code": [
    "Need:     a small site, 2 pages\nLanguage: Python\nChoice:   Flask",
    "Besoin :  un petit site, 2 pages\nLangage : Python\nChoix :   Flask",
    "الحاجة: موقع صغير من صفحتين\nاللغة: Python\nالاختيار: Flask"
   ],
   "see": [
    "Small need, small tool. You choose from the need, not from the fashion.",
    "Petit besoin, petit outil. On choisit selon le besoin, pas selon la mode.",
    "حاجة صغيرة تكفيها أداة صغيرة. نختار حسب الحاجة، لا حسب الموضة."
   ]
  },
  {
   "icon": "⚽",
   "title": [
    "Who plays on Sunday?",
    "Qui joue dimanche ?",
    "من سيلعب يوم الأحد؟"
   ],
   "story": [
    "Every week, your group sends 60 messages to know who comes to the match. You want one page instead. Which framework?",
    "Chaque semaine, ton groupe envoie 60 messages pour savoir qui vient au match. Tu veux une seule page à la place. Quel framework ?",
    "كل أسبوع يرسل أفراد مجموعتك 60 رسالة لمعرفة من سيحضر المباراة. تريد صفحة واحدة بدل ذلك. أي إطار عمل تختار؟"
   ],
   "lang": [
    "3 questions before you choose",
    "3 questions avant de choisir",
    "3 أسئلة قبل الاختيار"
   ],
   "code": [
    "1. Where do people use it?  On the phone, in the browser\n   -> a web tool, so not Qt\n2. How big is it?  15 players, one list\n   -> Spring Boot is too much\n3. What do I know?  Python\n   -> Flask\nLater, if the page must change live: add React",
    "1. Où l'utilise-t-on ?  Au téléphone, dans le navigateur\n   -> un outil web, donc pas Qt\n2. Quelle taille ?  15 joueurs, une liste\n   -> Spring Boot, c'est trop\n3. Qu'est-ce que je connais ?  Python\n   -> Flask\nPlus tard, si la page doit changer en direct : React",
    "1. أين نستعملها؟ على الهاتف، في المتصفح\n   إذن نحتاج أداة ويب، وليس Qt\n2. ما حجمها؟ 15 لاعبا وقائمة واحدة\n   إذن Spring Boot أكبر من الحاجة\n3. ماذا أعرف؟ أعرف Python\n   إذن أختار Flask\nلاحقا، إذا وجب أن تتغير الصفحة مباشرة: نضيف React"
   ],
   "see": [
    "Three simple questions remove the wrong tools one by one.",
    "Trois questions simples éliminent les mauvais outils un par un.",
    "ثلاثة أسئلة بسيطة تستبعد الأدوات غير المناسبة واحدة تلو الأخرى."
   ]
  },
  {
   "icon": "🍕",
   "title": [
    "Inside a meal delivery company",
    "Dans une entreprise de livraison de repas",
    "داخل شركة لتوصيل الوجبات"
   ],
   "story": [
    "You order a pizza on a site. Behind your order there can be several programs, each made with a different tool.",
    "Tu commandes une pizza sur un site. Derrière ta commande, il peut y avoir plusieurs programmes, chacun fait avec un outil différent.",
    "تطلب بيتزا من موقع. قد تعمل وراء طلبك عدة برامج، وكل برنامج مصنوع بأداة مختلفة."
   ],
   "lang": [
    "One possible choice",
    "Un choix possible",
    "اختيار ممكن"
   ],
   "code": [
    "The menu and basket in the browser   -> React\nThe orders and payments service      -> Spring Boot\nThe program on the kitchen computer  -> Qt\nA small page for the team's reports  -> Flask",
    "Le menu et le panier (navigateur)     -> React\nLe service des commandes et paiements -> Spring Boot\nLe programme sur le PC de la cuisine  -> Qt\nUne petite page de rapports (équipe)  -> Flask",
    "قائمة الوجبات والسلة في المتصفح: React\nخدمة الطلبات والأداء: Spring Boot\nالبرنامج على حاسوب المطبخ: Qt\nصفحة صغيرة لتقارير الفريق: Flask"
   ],
   "see": [
    "A real product often mixes several frameworks. Each one does the job it is good at.",
    "Un vrai produit mélange souvent plusieurs frameworks. Chacun fait le travail pour lequel il est bon.",
    "يجمع المنتج الحقيقي غالبا بين عدة أطر عمل. وكل إطار يقوم بالعمل الذي يتقنه."
   ]
  }
 ]
};
