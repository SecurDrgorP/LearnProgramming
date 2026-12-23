window.REAL = {
 "19": [
  {
   "icon": "📝",
   "title": [
    "Things to do today",
    "Les choses à faire aujourd'hui",
    "مهام اليوم"
   ],
   "story": [
    "You write down three things to do and start with the first one.",
    "Tu notes trois choses à faire et tu commences par la première.",
    "تكتب ثلاث مهام وتبدأ بالأولى."
   ],
   "lang": "Python",
   "code": "tasks = [\"pay rent\", \"laundry\", \"call Mum\"]\nprint(tasks[0])",
   "out": "pay rent",
   "see": [
    "The first item has index 0, not 1.",
    "Le premier élément a l'indice 0, et non 1.",
    "العنصر الأول رقمه (index) هو 0 وليس 1."
   ]
  },
  {
   "icon": "🍽️",
   "title": [
    "Booking a table",
    "Réserver une table",
    "حجز طاولة"
   ],
   "story": [
    "You organise a dinner. Two friends join, another cancels, and the restaurant asks how many are coming.",
    "Tu organises un dîner. Deux amis s'ajoutent, un autre annule, et le restaurant demande combien de personnes viennent.",
    "تنظم عشاء. ينضم صديقان ويعتذر آخر، ويسألك المطعم عن عدد القادمين."
   ],
   "lang": "Python",
   "code": "guests = [\"Me\", \"Lina\", \"Omar\"]\nguests.append(\"Yanis\")\nguests.append(\"Nora\")\nguests.remove(\"Omar\")\nprint(\"Table for\", len(guests))",
   "out": "Table for 4",
   "see": [
    "The list follows the changes, and len always gives the right number of people.",
    "La liste suit les changements, et len donne toujours le bon nombre de personnes.",
    "تتبع القائمة التغييرات، وتعطي len دائما العدد الصحيح للأشخاص."
   ]
  },
  {
   "icon": "🏦",
   "title": [
    "The bank statement",
    "Le relevé bancaire",
    "كشف الحساب البنكي"
   ],
   "story": [
    "A bank app keeps a list of movements: money that comes in, and money that goes out with a minus sign. A new payment has just arrived.",
    "Une application bancaire garde une liste d'opérations : l'argent qui entre, et l'argent qui sort avec un signe moins. Un nouveau paiement vient d'arriver.",
    "يحتفظ تطبيق بنكي بقائمة العمليات: المال الداخل، والمال الخارج بعلامة ناقص. وصلت الآن عملية دفع جديدة."
   ],
   "lang": "Python",
   "code": "moves = [3000, -1200, -85, 200]\nmoves.append(-60)\nbalance = 0\nspent = 0\nfor move in moves:\n    balance = balance + move\n    if move < 0:\n        spent = spent - move\nprint(\"Movements:\", len(moves))\nprint(\"Spent:\", spent)\nprint(\"Balance:\", balance)",
   "out": "Movements: 5\nSpent: 1345\nBalance: 1855",
   "see": [
    "One loop reads the whole list, with 5 movements or 5,000, and calculates the balance and the spending.",
    "Une seule boucle lit toute la liste, avec 5 opérations ou 5 000, et calcule le solde et les dépenses.",
    "تقرأ حلقة واحدة القائمة كلها، سواء كانت فيها 5 عمليات أو 5000، وتحسب الرصيد والمصاريف."
   ]
  }
 ],
 "20": [
  {
   "icon": "☕",
   "title": [
    "The café menu",
    "La carte du café",
    "قائمة أسعار المقهى"
   ],
   "story": [
    "You look for “tea” on the menu and you read its price.",
    "Tu cherches « tea » (thé) sur la carte et tu lis son prix.",
    "تبحث عن «tea» (شاي) في قائمة المقهى وتقرأ سعره."
   ],
   "lang": "Python",
   "code": "menu = {\"coffee\": 12, \"tea\": 8}\nprint(menu[\"tea\"])",
   "out": "8",
   "see": [
    "The key is the name of the drink, and the value is its price.",
    "La clé est le nom de la boisson, et la valeur est son prix.",
    "المفتاح هو اسم المشروب، والقيمة هي سعره."
   ]
  },
  {
   "icon": "🏖️",
   "title": [
    "Who paid what?",
    "Qui a payé quoi ?",
    "من دفع ماذا؟"
   ],
   "story": [
    "During a weekend away with friends, you note what each person has paid.",
    "Pendant un week-end entre amis, tu notes ce que chaque personne a payé.",
    "في عطلة نهاية الأسبوع مع الأصدقاء، تسجل ما دفعه كل شخص."
   ],
   "lang": "Python",
   "code": "paid = {\"Lina\": 120, \"Omar\": 80}\npaid[\"Omar\"] = paid[\"Omar\"] + 50\npaid[\"Sara\"] = 60\nprint(\"Omar:\", paid[\"Omar\"])\nprint(\"Sara:\", paid[\"Sara\"])\nprint(\"Adam:\", paid.get(\"Adam\", 0))",
   "out": "Omar: 130\nSara: 60\nAdam: 0",
   "see": [
    "With the name you find the amount at once, and get answers 0 for Adam, who has not paid anything yet.",
    "Avec le nom, tu trouves tout de suite le montant, et get répond 0 pour Adam, qui n'a encore rien payé.",
    "بالاسم تجد المبلغ فورا، وتجيب get بالقيمة 0 عن Adam الذي لم يدفع شيئا بعد."
   ]
  },
  {
   "icon": "🧴",
   "title": [
    "Is it in stock?",
    "Est-ce en stock ?",
    "هل المنتج متوفر؟"
   ],
   "story": [
    "A shop assistant types a product name. The program gives the price and says if some are left.",
    "Dans un magasin, on tape le nom d'un produit. Le programme donne le prix et dit s'il en reste.",
    "يكتب البائع في المتجر اسم منتج. يعطي البرنامج السعر ويقول هل بقي منه شيء."
   ],
   "lang": "Python",
   "code": "stock = {\"soap\": (15, 40), \"shampoo\": (35, 0)}\nname = input(\"Product? \")\nitem = stock.get(name, (0, 0))\nif item[1] > 0:\n    print(f\"Price {item[0]}, {item[1]} left\")\nelse:\n    print(\"Not available\")\n\nbrands = {\"Nova\", \"Luna\", \"Nova\"}\nprint(\"Brands:\", len(brands))",
   "out": "Product? soap\nPrice 15, 40 left\nBrands: 2",
   "in": [
    "soap"
   ],
   "see": [
    "Each tool has its job: the dictionary finds the product, the tuple keeps price and quantity together, the set counts each brand once.",
    "Chaque outil a son rôle : le dictionnaire trouve le produit, le tuple garde ensemble le prix et la quantité, l'ensemble compte chaque marque une seule fois.",
    "لكل أداة دورها: يجد القاموس المنتج، ويجمع الصف (tuple) السعر والكمية معا، وتحسب المجموعة كل علامة تجارية مرة واحدة."
   ]
  }
 ],
 "21": [
  {
   "icon": "👕",
   "title": [
    "The pile of T-shirts",
    "La pile de T-shirts",
    "كومة القمصان"
   ],
   "story": [
    "You put a clean blue T-shirt on top of the pile. In the morning, you take the one on top.",
    "Tu poses un T-shirt bleu propre en haut de la pile. Le matin, tu prends celui du dessus.",
    "تضع قميصا أزرق نظيفا فوق الكومة. في الصباح تأخذ القميص الموجود في الأعلى."
   ],
   "lang": "Python",
   "code": "shirts = [\"white\", \"black\"]\nshirts.append(\"blue\")\nprint(shirts.pop())",
   "out": "blue",
   "see": [
    "The last one in is the first one out: this is a stack.",
    "Le dernier arrivé est le premier sorti : c'est une pile.",
    "آخر ما دخل هو أول ما يخرج: هذا هو المكدس."
   ]
  },
  {
   "icon": "⬅️",
   "title": [
    "The Back button",
    "Le bouton Retour",
    "زر الرجوع"
   ],
   "story": [
    "You visit three pages on your phone, then you press Back.",
    "Tu visites trois pages sur ton téléphone, puis tu appuies sur Retour.",
    "تزور ثلاث صفحات على هاتفك، ثم تضغط على زر الرجوع."
   ],
   "lang": "Python",
   "code": "pages = []\npages.append(\"Home\")\npages.append(\"Shoes\")\npages.append(\"Size guide\")\n\nprint(\"Leave:\", pages.pop())\nlast = len(pages) - 1\nprint(\"You see:\", pages[last])",
   "out": "Leave: Size guide\nYou see: Shoes",
   "see": [
    "Each page goes on top of the stack, and Back removes only the most recent one.",
    "Chaque page se pose en haut de la pile, et Retour enlève seulement la plus récente.",
    "توضع كل صفحة أعلى المكدس، ويزيل زر الرجوع الصفحة الأحدث فقط."
   ]
  },
  {
   "icon": "🎧",
   "title": [
    "The customer service line",
    "La file du service client",
    "طابور خدمة الزبائن"
   ],
   "story": [
    "You call customer service and hear “please wait”. The program must answer people in the order they called.",
    "Tu appelles un service client et tu entends « veuillez patienter ». Le programme doit répondre aux gens dans l'ordre des appels.",
    "تتصل بخدمة الزبائن فتسمع «يرجى الانتظار». يجب أن يجيب البرنامج الناس حسب ترتيب اتصالهم."
   ],
   "lang": "Python",
   "code": "from collections import deque\n\ncalls = deque([\"Nora\", \"Sami\"])\ncalls.append(\"Lea\")\nprint(\"Waiting:\", len(calls))\n\nwhile len(calls) > 0:\n    person = calls.popleft()\n    print(\"Now speaking to\", person)\nprint(\"Nobody is waiting\")",
   "out": "Waiting: 3\nNow speaking to Nora\nNow speaking to Sami\nNow speaking to Lea\nNobody is waiting",
   "see": [
    "People join at the end with append and leave from the front with popleft: first in, first out.",
    "On entre à la fin avec append et on sort par le début avec popleft : premier arrivé, premier sorti.",
    "ينضم الناس إلى آخر الطابور بواسطة append ويخرجون من أوله بواسطة popleft: من يدخل أولا يخرج أولا."
   ]
  }
 ],
 "22": [
  {
   "icon": "🔑",
   "title": [
    "Where are my keys?",
    "Où sont mes clés ?",
    "أين مفاتيحي؟"
   ],
   "story": [
    "You look in one place after another until you find your keys.",
    "Tu regardes un endroit après l'autre jusqu'à trouver tes clés.",
    "تبحث في مكان بعد آخر حتى تجد مفاتيحك."
   ],
   "lang": "Python",
   "code": "places = [\"table\", \"bag\", \"coat\", \"car\"]\nfor place in places:\n    print(\"Look:\", place)\n    if place == \"coat\": break",
   "out": "Look: table\nLook: bag\nLook: coat",
   "see": [
    "The keys are in the coat. This is linear search: we start at the beginning and stop when we find them.",
    "Les clés sont dans le manteau (coat). C'est la recherche linéaire : on commence au début et on s'arrête quand on a trouvé.",
    "المفاتيح في المعطف (coat). هذا هو البحث الخطي: نبدأ من البداية ونتوقف عندما نجد ما نبحث عنه."
   ]
  },
  {
   "icon": "🖼️",
   "title": [
    "One photo among 1,000",
    "Une photo parmi 1 000",
    "صورة بين 1000 صورة"
   ],
   "story": [
    "Your phone keeps 1,000 photos of this year in date order. You want a photo from June without looking at them all.",
    "Ton téléphone garde 1 000 photos de l'année, rangées par date. Tu veux une photo de juin sans les regarder toutes.",
    "يحتفظ هاتفك بـ 1000 صورة من هذه السنة مرتبة حسب التاريخ. تريد صورة من شهر يونيو دون مشاهدة كل الصور."
   ],
   "lang": [
    "Steps",
    "Étapes",
    "خطوات"
   ],
   "code": [
    "Open photo 500: March, too early\n   Drop photos 1 to 500\nOpen photo 750: September, too late\n   Drop photos 750 to 1,000\nOpen photo 625: June, found!",
    "Ouvre la photo 500 : mars, trop tôt\n   Élimine les photos 1 à 500\nOuvre la photo 750 : septembre, trop tard\n   Élimine les photos 750 à 1 000\nOuvre la photo 625 : juin, trouvé !",
    "افتح الصورة 500: مارس، قبل يونيو\n   استبعد الصور من 1 إلى 500\nافتح الصورة 750: سبتمبر، بعد يونيو\n   استبعد الصور من 750 إلى 1000\nافتح الصورة 625: يونيو، وجدتها!"
   ],
   "out": "",
   "see": [
    "Each look in the middle removes about half of the photos, but only because they are sorted by date.",
    "Chaque regard au milieu élimine environ la moitié des photos, mais seulement parce qu'elles sont triées par date.",
    "كل نظرة إلى الوسط تستبعد نحو نصف الصور، وهذا ممكن فقط لأنها مرتبة حسب التاريخ."
   ]
  },
  {
   "icon": "📦",
   "title": [
    "Finding an order",
    "Retrouver une commande",
    "العثور على طلبية"
   ],
   "story": [
    "A customer calls a delivery service and gives an order number. The numbers are already sorted, so the program starts in the middle.",
    "Quelqu'un appelle un service de livraison et donne un numéro de commande. Les numéros sont déjà triés, donc le programme commence au milieu.",
    "يتصل زبون بخدمة توصيل ويعطي رقم طلبيته. الأرقام مرتبة مسبقا، لذلك يبدأ البرنامج من الوسط."
   ],
   "lang": "Python",
   "code": "orders = [104, 110, 123, 138, 151, 167, 190]\ntarget = int(input(\"Order number? \"))\nlow, high = 0, len(orders) - 1\nwhile low <= high:\n    mid = (low + high) // 2\n    print(\"Look at\", orders[mid])\n    if orders[mid] == target:\n        print(\"Found!\")\n        break\n    if orders[mid] < target: low = mid + 1\n    else: high = mid - 1",
   "out": "Order number? 151\nLook at 138\nLook at 167\nLook at 151\nFound!",
   "in": [
    "151"
   ],
   "see": [
    "Three looks are enough for 7 orders, and about 10 would be enough for 1,000: this is why it helps to keep data sorted.",
    "Trois regards suffisent pour 7 commandes, et environ 10 suffiraient pour 1 000 : voilà pourquoi il est utile de garder les données triées.",
    "تكفي ثلاث نظرات من أجل 7 طلبيات، وتكفي نحو 10 نظرات من أجل 1000: لهذا من المفيد إبقاء البيانات مرتبة."
   ]
  }
 ],
 "23": [
  {
   "icon": "🏷️",
   "title": [
    "From cheapest to dearest",
    "Du moins cher au plus cher",
    "من الأرخص إلى الأغلى"
   ],
   "story": [
    "You compare three prices for the same pair of headphones.",
    "Tu compares trois prix pour le même casque audio.",
    "تقارن بين ثلاثة أسعار لسماعة الرأس نفسها."
   ],
   "lang": "Python",
   "code": "prices = [250, 180, 210]\nprint(sorted(prices))",
   "out": "[180, 210, 250]",
   "see": [
    "One word, sorted(), puts the list in order, from small to big.",
    "Un seul mot, sorted(), met la liste en ordre, du plus petit au plus grand.",
    "كلمة واحدة، sorted()، ترتب القائمة من الأصغر إلى الأكبر."
   ]
  },
  {
   "icon": "📚",
   "title": [
    "Books on a shelf",
    "Des livres sur une étagère",
    "كتب على رف"
   ],
   "story": [
    "You arrange books by height, in cm. You compare two neighbours and swap them if the left one is taller.",
    "Tu ranges des livres par hauteur, en cm. Tu compares deux voisins et tu les échanges si celui de gauche est plus grand.",
    "ترتب كتبا حسب ارتفاعها بالسنتيمتر. تقارن بين كتابين متجاورين وتبدل مكانيهما إذا كان الأيسر أطول."
   ],
   "lang": "Python",
   "code": "books = [30, 18, 24, 21]\nfor i in range(3):\n    if books[i] > books[i + 1]:\n        books[i], books[i+1] = books[i+1], books[i]\n    print(books)",
   "out": "[18, 30, 24, 21]\n[18, 24, 30, 21]\n[18, 24, 21, 30]",
   "see": [
    "After one pass, the tallest book (30) is at the end. 24 and 21 are still in the wrong order, so bubble sort makes another pass.",
    "Après un passage, le plus grand livre (30) est à la fin. 24 et 21 sont encore mal placés, donc le tri à bulles fait un autre passage.",
    "بعد مرور واحد، يصبح أطول كتاب (30) في النهاية. ما زال 24 و21 في غير مكانهما، لذلك يقوم الترتيب الفقاعي بمرور آخر."
   ]
  },
  {
   "icon": "🏨",
   "title": [
    "“Lowest price first”",
    "« Prix les plus bas d'abord »",
    "«الأقل سعرا أولا»"
   ],
   "story": [
    "On a hotel booking site, you choose “lowest price first”. The site sorts the rooms before it shows them.",
    "Sur un site de réservation d'hôtels, tu choisis « prix les plus bas d'abord ». Le site trie les chambres avant de les afficher.",
    "في موقع لحجز الفنادق، تختار «الأقل سعرا أولا». يرتب الموقع الغرف قبل عرضها."
   ],
   "lang": "Python",
   "code": "rooms = [\n    (420, \"Sea view\"),\n    (260, \"City centre\"),\n    (310, \"Garden\"),\n]\nfor room in sorted(rooms):\n    print(room[0], \"-\", room[1])",
   "out": "260 - City centre\n310 - Garden\n420 - Sea view",
   "see": [
    "sorted() compares the first value of each tuple, here the price. On a long list, it is much faster than bubble sort.",
    "La fonction sorted() compare la première valeur de chaque tuple, ici le prix. Sur une longue liste, elle est bien plus rapide que le tri à bulles.",
    "تقارن sorted() القيمة الأولى في كل صف (tuple)، وهي هنا السعر. في قائمة طويلة، تكون أسرع بكثير من الترتيب الفقاعي."
   ]
  }
 ],
 "24": [
  {
   "icon": "🗒️",
   "title": [
    "A note for tomorrow",
    "Une note pour demain",
    "ملاحظة للغد"
   ],
   "story": [
    "You leave a note for yourself. Tomorrow, even if you switch the computer off, it is still there.",
    "Tu te laisses une note. Demain, même si tu éteins l'ordinateur, elle sera toujours là.",
    "تترك ملاحظة لنفسك. غدا، حتى لو أطفأت الحاسوب، ستجدها في مكانها."
   ],
   "lang": "Python",
   "code": "with open(\"note.txt\", \"w\") as f:\n    f.write(\"Dentist at 15:00\")\nwith open(\"note.txt\") as f:\n    print(f.read())",
   "out": "Dentist at 15:00",
   "see": [
    "The first part writes to the file, the second part reads it back.",
    "La première partie écrit dans le fichier, la deuxième le relit.",
    "يكتب الجزء الأول في الملف، ويقرأ الجزء الثاني ما كُتب فيه."
   ]
  },
  {
   "icon": "🏃",
   "title": [
    "A running diary",
    "Un carnet de course à pied",
    "دفتر الجري"
   ],
   "story": [
    "After each run, you note the distance. Here is the very first day.",
    "Après chaque sortie, tu notes la distance. Voici le tout premier jour.",
    "بعد كل حصة جري، تسجل المسافة. هذا هو اليوم الأول."
   ],
   "lang": "Python",
   "code": "km = input(\"Km today? \")\nwith open(\"runs.txt\", \"a\") as f:\n    f.write(km + \"\\n\")\n\nprint(\"My runs:\")\nwith open(\"runs.txt\") as f:\n    for line in f:\n        print(\"-\", line.strip(), \"km\")",
   "out": "Km today? 5\nMy runs:\n- 5 km",
   "in": [
    "5"
   ],
   "see": [
    "The mode \"a\" adds a line at the end: run the program again tomorrow and the 5 km will still be there.",
    "Le mode \"a\" ajoute une ligne à la fin : relance le programme demain et les 5 km seront toujours là.",
    "يضيف الوضع \"a\" سطرا في النهاية: شغّل البرنامج غدا من جديد وستجد 5 km ما زالت هناك."
   ]
  },
  {
   "icon": "🌙",
   "title": [
    "The shop's evening report",
    "Le bilan du soir d'une boutique",
    "تقرير المتجر المسائي"
   ],
   "story": [
    "The till saves each sale in a file. In the evening, another part of the program reads the file and calculates the total of the day.",
    "La caisse enregistre chaque vente dans un fichier. Le soir, une autre partie du programme lit le fichier et calcule le total du jour.",
    "يحفظ صندوق المتجر كل عملية بيع في ملف. في المساء، يقرأ جزء آخر من البرنامج الملف ويحسب مجموع اليوم."
   ],
   "lang": "Python",
   "code": "with open(\"sales.txt\", \"w\") as f:\n    f.write(\"bread,6\\n\")\n    f.write(\"coffee,45\\n\")\n    f.write(\"cheese,30\\n\")\ntotal = 0\nwith open(\"sales.txt\") as f:\n    for line in f:\n        product, price = line.strip().split(\",\")\n        print(product, price)\n        total = total + int(price)\nprint(\"Total of the day:\", total)",
   "out": "bread 6\ncoffee 45\ncheese 30\nTotal of the day: 81",
   "see": [
    "Each line of the file is one sale: split cuts it at the comma, and int turns the price into a number.",
    "Chaque ligne du fichier est une vente : split la coupe à la virgule, et int transforme le prix en nombre.",
    "كل سطر في الملف عملية بيع: تقطعه split عند الفاصلة، وتحول int السعر إلى عدد."
   ]
  }
 ]
};
