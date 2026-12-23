window.REAL = {
 "38": [
  {
   "icon": "🪧",
   "title": [
    "A sign in the window",
    "Une pancarte en vitrine",
    "لافتة على باب المحل"
   ],
   "story": [
    "A shop puts up a sign for its customers: one sentence, always the same.",
    "Un magasin affiche une pancarte pour ses clients : une seule phrase, toujours la même.",
    "يعلّق محل لافتة لزبائنه: جملة واحدة لا تتغير."
   ],
   "lang": "C++",
   "code": "#include <iostream>\nusing namespace std;\nint main() { cout << \"Open until 20:00\"; }",
   "out": "Open until 20:00",
   "see": [
    "Look at cout and its arrows: the sentence goes towards the screen.",
    "Regarde cout et ses flèches : la phrase part vers l'écran.",
    "انظر إلى cout وإلى السهمين: الجملة تتجه نحو الشاشة."
   ]
  },
  {
   "icon": "⛽",
   "title": [
    "At the petrol station",
    "À la station-service",
    "في محطة الوقود"
   ],
   "story": [
    "You put 20 litres in the car. How much will you pay?",
    "Tu mets 20 litres dans la voiture. Combien vas-tu payer ?",
    "تضع 20 لترا من الوقود في السيارة. كم ستدفع؟"
   ],
   "lang": "C++",
   "code": "#include <iostream>\nusing namespace std;\nint main() {\n  double litres, price;\n  cout << \"Litres: \";\n  cin >> litres;\n  cout << \"Price of one litre: \";\n  cin >> price;\n  cout << \"To pay: \" << litres * price << endl;\n}",
   "out": "Litres: 20\nPrice of one litre: 12.5\nTo pay: 250",
   "see": [
    "cin takes the two numbers from the keyboard, cout shows the result. The type double accepts 12.5.",
    "cin prend les deux nombres au clavier, cout affiche le résultat. Le type double accepte 12.5.",
    "يأخذ cin العددين من لوحة المفاتيح، ويعرض cout النتيجة. والنوع double يقبل العدد 12.5."
   ],
   "in": [
    "20",
    "12.5"
   ]
  },
  {
   "icon": "🏧",
   "title": [
    "The cash machine",
    "Le distributeur de billets",
    "الصراف الآلي"
   ],
   "story": [
    "You ask a cash machine for money. Before it gives the notes, its program compares the amount with your balance.",
    "Tu demandes de l'argent à un distributeur. Avant de donner les billets, son programme compare le montant avec ton solde.",
    "تطلب مبلغا من الصراف الآلي. قبل أن يعطيك الأوراق النقدية، يقارن برنامجه المبلغ برصيدك."
   ],
   "lang": "C++",
   "code": "#include <iostream>\nusing namespace std;\nint main() {\n  int balance = 500, amount;\n  cout << \"Amount: \";\n  cin >> amount;\n  if (amount > balance) {\n    cout << \"Not enough money\" << endl;\n  } else {\n    cout << \"Balance: \" << balance - amount << endl;\n  }\n}",
   "out": "Amount: 120\nBalance: 380",
   "see": [
    "Read with cin, decide with if, answer with cout: many machines around you work in these three steps.",
    "Lire avec cin, décider avec if, répondre avec cout : beaucoup de machines autour de toi suivent ces trois étapes.",
    "القراءة بواسطة cin، ثم القرار بواسطة if، ثم الجواب بواسطة cout: كثير من الأجهزة حولك تتبع هذه الخطوات الثلاث."
   ],
   "in": [
    "120"
   ]
  }
 ],
 "39": [
  {
   "icon": "🚌",
   "title": [
    "The next three buses",
    "Les trois prochains bus",
    "الحافلات الثلاث القادمة"
   ],
   "story": [
    "The board at the bus stop has exactly three lines: the next buses come in 8, 12 and 20 minutes.",
    "Le panneau de l'arrêt a exactement trois lignes : les prochains bus passent dans 8, 12 et 20 minutes.",
    "في لوحة الموقف ثلاثة أسطر فقط: تصل الحافلات القادمة بعد 8 و12 و20 دقيقة."
   ],
   "lang": "C++",
   "code": "#include <iostream>\nusing namespace std;\nint main() { int bus[3] = {8, 12, 20}; cout << bus[0]; }",
   "out": "8",
   "see": [
    "An array has a fixed size, here 3. The first place is number 0.",
    "Un tableau a une taille fixe, ici 3. La première case porte le numéro 0.",
    "للمصفوفة حجم ثابت، وهو هنا 3. والخانة الأولى رقمها 0."
   ]
  },
  {
   "icon": "🛒",
   "title": [
    "A basket that grows",
    "Un panier qui se remplit",
    "سلة تمتلئ شيئا فشيئا"
   ],
   "story": [
    "You have two things in your basket. Near the till, you add a third one.",
    "Tu as deux articles dans ton panier. Près de la caisse, tu en ajoutes un troisième.",
    "في سلتك سلعتان. وقرب صندوق الأداء تضيف سلعة ثالثة."
   ],
   "lang": "C++",
   "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n  vector<int> basket = {25, 40};\n  basket.push_back(15);\n  int total = 0;\n  for (int price : basket) total = total + price;\n  cout << basket.size() << \" items\" << endl;\n  cout << \"Total: \" << total << endl;\n}",
   "out": "3 items\nTotal: 80",
   "see": [
    "You never know how many things you will buy, so we use a vector: push_back adds one more at the end.",
    "On ne sait jamais combien d'articles on va prendre, donc on utilise un vector : push_back en ajoute un à la fin.",
    "لا تعرف مسبقا كم سلعة ستشتري، لذلك نستعمل vector: تضيف push_back عنصرا جديدا في النهاية."
   ]
  },
  {
   "icon": "💊",
   "title": [
    "The pharmacy fridge",
    "Le frigo de la pharmacie",
    "ثلاجة الصيدلية"
   ],
   "story": [
    "Many vaccines must stay between 2 and 8 degrees. A small program reads the temperatures of the day and warns the pharmacy.",
    "Beaucoup de vaccins doivent rester entre 2 et 8 degrés. Un petit programme lit les températures du jour et prévient la pharmacie.",
    "يجب أن تبقى لقاحات كثيرة بين 2 و8 درجات. يقرأ برنامج صغير درجات حرارة اليوم وينبّه الصيدلية."
   ],
   "lang": "C++",
   "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nbool isSafe(vector<double> temps) {\n  for (double t : temps) if (t < 2 || t > 8) return false;\n  return true;\n}\nint main() {\n  vector<double> today = {4.5, 5.0, 9.2};\n  if (isSafe(today)) cout << \"OK\";\n  else cout << \"ALERT: check the fridge\";\n}",
   "out": "ALERT: check the fridge",
   "see": [
    "The function receives the whole vector and gives one answer. A single bad value, 9.2, is enough for the alert.",
    "La fonction reçoit tout le vector et donne une seule réponse. Une seule mauvaise valeur, 9.2, suffit pour l'alerte.",
    "تستقبل الدالة كل قيم vector وتعطي جوابا واحدا. قيمة سيئة واحدة، 9.2، تكفي لإطلاق التنبيه."
   ]
  }
 ],
 "40": [
  {
   "icon": "📦",
   "title": [
    "The parcel locker",
    "La consigne à colis",
    "خزانة الطرود"
   ],
   "story": [
    "Your parcels are in a locker. You get a note that says where the locker is.",
    "Tes colis sont dans un casier. Tu reçois un papier qui dit où se trouve le casier.",
    "طرودك داخل خزانة. وتصلك ورقة تخبرك بمكان الخزانة."
   ],
   "lang": "C++",
   "code": "#include <iostream>\nusing namespace std;\nint main() { int parcels = 3; int* note = &parcels;\n  cout << *note; }",
   "out": "3",
   "see": [
    "The variable note does not hold the parcels, only the address. *note goes to that address and finds 3.",
    "La variable note ne contient pas les colis, seulement l'adresse. *note va à cette adresse et trouve 3.",
    "لا يحتوي المؤشر note على الطرود، بل على العنوان فقط. أما *note فيذهب إلى ذلك العنوان ويجد 3."
   ]
  },
  {
   "icon": "📝",
   "title": [
    "A photo or a link?",
    "Une photo ou un lien ?",
    "صورة أم رابط؟"
   ],
   "story": [
    "There are 3 things on a shared shopping list. One friend takes a photo of it, another keeps the link. Then the list grows to 5.",
    "Une liste de courses partagée contient 3 articles. Un ami la prend en photo, un autre garde le lien. Puis la liste passe à 5.",
    "في قائمة تسوق مشتركة 3 سلع. يلتقط صديق صورة لها، ويحتفظ صديق آخر بالرابط. ثم يصبح في القائمة 5 سلع."
   ],
   "lang": "C++",
   "code": "#include <iostream>\nusing namespace std;\nint main() {\n  int list = 3;\n  int photo = list;    // a copy\n  int* link = &list;   // the address\n  list = 5;\n  cout << \"Photo: \" << photo << endl;\n  cout << \"Link: \" << *link << endl;\n}",
   "out": "Photo: 3\nLink: 5",
   "see": [
    "The copy stays old. The pointer goes to the real box, so it sees the new value.",
    "La copie reste ancienne. Le pointeur va à la vraie boîte, donc il voit la nouvelle valeur.",
    "تبقى النسخة قديمة. أما المؤشر فيذهب إلى الخانة الحقيقية، فيرى القيمة الجديدة."
   ]
  },
  {
   "icon": "🏦",
   "title": [
    "Money between two accounts",
    "De l'argent entre deux comptes",
    "تحويل بين حسابين"
   ],
   "story": [
    "In a bank app, you move 100 from your current account to your savings. The two real balances must change, not copies.",
    "Dans une application bancaire, tu passes 100 de ton compte courant à ton épargne. Les deux vrais soldes doivent changer, pas des copies.",
    "في تطبيق بنكي، تنقل 100 من حسابك الجاري إلى حساب التوفير. يجب أن يتغير الرصيدان الحقيقيان، لا نسختان منهما."
   ],
   "lang": "C++",
   "code": "#include <iostream>\nusing namespace std;\nvoid transfer(int* from, int* to, int amount) {\n  *from = *from - amount;\n  *to = *to + amount;\n}\nint main() {\n  int current = 900, savings = 200;\n  transfer(&current, &savings, 100);\n  cout << \"Current: \" << current << endl;\n  cout << \"Savings: \" << savings << endl;\n}",
   "out": "Current: 800\nSavings: 300",
   "see": [
    "We give the function two addresses with &. With *, it changes the real accounts in main.",
    "On donne deux adresses à la fonction avec &. Avec *, elle modifie les vrais comptes de main.",
    "نعطي الدالة عنوانين بواسطة &. وبواسطة * تغيّر الحسابين الحقيقيين الموجودين في main."
   ]
  }
 ]
};
