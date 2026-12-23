window.REAL = {
 "13": [
  {
   "icon": "🚪",
   "title": [
    "A sign on the door",
    "Un panneau sur la porte",
    "لافتة على الباب"
   ],
   "story": [
    "A café wants to show one sentence on a screen at the entrance.",
    "Un café veut afficher une phrase sur un écran à l'entrée.",
    "يريد مقهى أن يعرض جملة واحدة على شاشة عند المدخل."
   ],
   "lang": "Python",
   "code": "print(\"Open until 22:00\")",
   "out": "Open until 22:00",
   "see": [
    "Look at the quotes: print shows exactly the text between them.",
    "Regarde les guillemets : print affiche exactement le texte placé entre les deux.",
    "انظر إلى علامتي الاقتباس: يعرض print النص الموجود بينهما كما هو."
   ]
  },
  {
   "icon": "💬",
   "title": [
    "“I am late”",
    "« Je suis en retard »",
    "«سأتأخر قليلا»"
   ],
   "story": [
    "You often send the same message to friends. Only the name and the minutes change.",
    "Tu envoies souvent le même message à tes amis. Seuls le nom et les minutes changent.",
    "ترسل كثيرا الرسالة نفسها إلى أصدقائك. لا يتغير إلا الاسم وعدد الدقائق."
   ],
   "lang": "Python",
   "code": "name = input(\"Who? \")\nminutes = input(\"Minutes? \")\nprint(\"Hi\", name)\nprint(\"I will be\", minutes, \"minutes late\")",
   "out": "Who? Lina\nMinutes? 10\nHi Lina\nI will be 10 minutes late",
   "in": [
    "Lina",
    "10"
   ],
   "see": [
    "The answers go into two variables, and print puts them in the right place in the message.",
    "Les réponses vont dans deux variables, et print les met au bon endroit dans le message.",
    "تُحفظ الإجابتان في متغيرين، ثم يضعهما print في المكان المناسب من الرسالة."
   ]
  },
  {
   "icon": "🛵",
   "title": [
    "The order confirmation",
    "La confirmation de commande",
    "تأكيد الطلب"
   ],
   "story": [
    "You order a meal in a delivery app. It asks a few questions, then shows a summary.",
    "Tu commandes un repas dans une application de livraison. Elle pose quelques questions, puis affiche un résumé.",
    "تطلب وجبة من تطبيق توصيل. يطرح عليك بعض الأسئلة ثم يعرض ملخصا."
   ],
   "lang": "Python",
   "code": "customer = input(\"Name? \")\ndish = input(\"Dish? \")\nprice = 62.5\nminutes = 35\nprint(\"Thank you\", customer)\nprint(\"Order:\", dish)\nprint(\"Price:\", price)\nprint(\"Arrives in\", minutes, \"minutes\")",
   "out": "Name? Omar\nDish? Pizza\nThank you Omar\nOrder: Pizza\nPrice: 62.5\nArrives in 35 minutes",
   "in": [
    "Omar",
    "Pizza"
   ],
   "see": [
    "Three types work together: text (Omar), a decimal number (62.5) and a whole number (35).",
    "Trois types travaillent ensemble : du texte (Omar), un nombre décimal (62.5) et un nombre entier (35).",
    "تعمل ثلاثة أنواع معا: نص (Omar) وعدد عشري (62.5) وعدد صحيح (35)."
   ]
  }
 ],
 "14": [
  {
   "icon": "📱",
   "title": [
    "Phone credit",
    "Le crédit du téléphone",
    "رصيد الهاتف"
   ],
   "story": [
    "You have 50 of phone credit and a call costs 12. How much is left?",
    "Tu as 50 de crédit et un appel coûte 12. Combien reste-t-il ?",
    "لديك رصيد قدره 50 وتكلفة المكالمة 12. كم يبقى؟"
   ],
   "lang": "Python",
   "code": "credit = 50\ncall = 12\nprint(credit - call)",
   "out": "38",
   "see": [
    "There are no quotes around 50 and 12: they are numbers, so Python can calculate.",
    "Il n'y a pas de guillemets autour de 50 et 12 : ce sont des nombres, donc Python peut calculer.",
    "لا توجد علامات اقتباس حول 50 و12: إنهما عددان، لذلك يستطيع Python أن يحسب."
   ]
  },
  {
   "icon": "🚌",
   "title": [
    "The bus every week",
    "Le bus chaque semaine",
    "الحافلة كل أسبوع"
   ],
   "story": [
    "You take the bus to work and want to know what it costs you each week.",
    "Tu prends le bus pour aller au travail et tu veux savoir combien cela te coûte par semaine.",
    "تركب الحافلة إلى العمل وتريد أن تعرف كم تكلفك كل أسبوع."
   ],
   "lang": "Python",
   "code": "ticket = float(input(\"Ticket price? \"))\ntrips = int(input(\"Trips a week? \"))\nweek = ticket * trips\nprint(f\"Bus: {week:.2f} a week\")",
   "out": "Ticket price? 4.5\nTrips a week? 10\nBus: 45.00 a week",
   "in": [
    "4.5",
    "10"
   ],
   "see": [
    "The typed answers are text: float() and int() turn them into numbers before the multiplication.",
    "Les réponses tapées sont du texte : float() et int() les transforment en nombres avant la multiplication.",
    "الإجابات المكتوبة نصوص: تحولها float() و int() إلى أعداد قبل عملية الضرب."
   ]
  },
  {
   "icon": "📦",
   "title": [
    "Packing an order",
    "Préparer un colis",
    "تجهيز طلبية"
   ],
   "story": [
    "An online shop sells bottles in boxes of 12. The program tells the worker what to prepare and prints the total.",
    "Une boutique en ligne range ses bouteilles par cartons de 12. Le programme dit à l'employé quoi préparer et affiche le total.",
    "يضع متجر إلكتروني القوارير في صناديق من 12. يخبر البرنامج العامل بما يجب تجهيزه ويعرض المبلغ الإجمالي."
   ],
   "lang": "Python",
   "code": "bottles = int(input(\"Bottles? \"))\nboxes = bottles // 12\nleft = bottles % 12\ntotal = bottles * 7.5\nprint(f\"Full boxes: {boxes}\")\nprint(f\"Single bottles: {left}\")\nprint(f\"To pay: {total:.2f}\")",
   "out": "Bottles? 50\nFull boxes: 4\nSingle bottles: 2\nTo pay: 375.00",
   "in": [
    "50"
   ],
   "see": [
    "// counts the full boxes, % gives what is left over, and the f-strings write the packing slip.",
    "L'opérateur // compte les cartons pleins, % donne ce qui reste, et les f-strings écrivent le bon de préparation.",
    "يحسب العامل // عدد الصناديق الممتلئة، ويعطي % ما تبقى، وتكتب f-strings ورقة التجهيز."
   ]
  }
 ],
 "15": [
  {
   "icon": "🔋",
   "title": [
    "Low battery",
    "Batterie faible",
    "البطارية ضعيفة"
   ],
   "story": [
    "Your phone warns you when the battery goes below 20.",
    "Ton téléphone te prévient quand la batterie passe sous 20.",
    "ينبهك هاتفك عندما تنزل البطارية تحت 20."
   ],
   "lang": "Python",
   "code": "battery = 15\nif battery < 20:\n    print(\"Low battery\")",
   "out": "Low battery",
   "see": [
    "15 is less than 20, so the condition is true and the indented line runs.",
    "15 est plus petit que 20, donc la condition est vraie et la ligne décalée s'exécute.",
    "العدد 15 أصغر من 20، إذن الشرط صحيح ويُنفَّذ السطر المُزاح."
   ]
  },
  {
   "icon": "⏰",
   "title": [
    "Walk, bus or taxi?",
    "À pied, en bus ou en taxi ?",
    "مشيا أم بالحافلة أم بسيارة أجرة؟"
   ],
   "story": [
    "You have an appointment. You choose how to go there from the minutes you have left.",
    "Tu as un rendez-vous. Tu choisis comment y aller selon les minutes qui te restent.",
    "لديك موعد. تختار وسيلة الذهاب حسب الدقائق المتبقية."
   ],
   "lang": "Python",
   "code": "minutes = int(input(\"Minutes left? \"))\nif minutes >= 30:\n    print(\"Walk\")\nelif minutes >= 15:\n    print(\"Take the bus\")\nelse:\n    print(\"Take a taxi\")",
   "out": "Minutes left? 20\nTake the bus",
   "in": [
    "20"
   ],
   "see": [
    "Python asks the questions from top to bottom and stops at the first true answer.",
    "Python pose les questions de haut en bas et s'arrête à la première réponse vraie.",
    "يطرح Python الأسئلة من الأعلى إلى الأسفل ويتوقف عند أول شرط صحيح."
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
    "You ask a cash machine for money. Before it gives anything, it checks the amount and your balance.",
    "Tu demandes de l'argent à un distributeur. Avant de donner les billets, il vérifie le montant et ton solde.",
    "تطلب مالا من الصراف الآلي. قبل أن يعطيك شيئا، يتحقق من المبلغ ومن رصيدك."
   ],
   "lang": "Python",
   "code": "balance = 800\namount = int(input(\"Amount? \"))\nif amount <= 0:\n    print(\"Impossible amount\")\nelif amount > balance:\n    print(\"Not enough money\")\nelse:\n    balance = balance - amount\n    print(\"Take your money\")\n    print(f\"New balance: {balance}\")",
   "out": "Amount? 300\nTake your money\nNew balance: 500",
   "in": [
    "300"
   ],
   "see": [
    "The refusals come first: the money goes out only in else, when no problem was found.",
    "Les refus viennent d'abord : l'argent sort seulement dans le else, quand aucun problème n'a été trouvé.",
    "تأتي حالات الرفض أولا: لا يخرج المال إلا في else، عندما لا توجد أي مشكلة."
   ]
  }
 ],
 "16": [
  {
   "icon": "🔔",
   "title": [
    "The alarm",
    "Le réveil",
    "المنبه"
   ],
   "story": [
    "Your alarm rings three times, but you write the instruction only once.",
    "Ton réveil sonne trois fois, mais tu écris l'instruction une seule fois.",
    "يرن منبهك ثلاث مرات، لكنك تكتب التعليمة مرة واحدة فقط."
   ],
   "lang": "Python",
   "code": "for i in range(3):\n    print(\"Beep!\")",
   "out": "Beep!\nBeep!\nBeep!",
   "see": [
    "range(3) makes the loop turn three times: change 3 and the alarm rings more or less.",
    "Avec range(3), la boucle tourne trois fois : change le 3 et le réveil sonne plus ou moins.",
    "تجعل range(3) الحلقة تدور ثلاث مرات: غيّر العدد 3 فيرن المنبه أكثر أو أقل."
   ]
  },
  {
   "icon": "💰",
   "title": [
    "Saving for a phone",
    "Économiser pour un téléphone",
    "الادخار لشراء هاتف"
   ],
   "story": [
    "You want a phone that costs 500 and you save 120 each week. How many weeks do you need?",
    "Tu veux un téléphone à 500 et tu mets 120 de côté chaque semaine. Combien de semaines te faut-il ?",
    "تريد هاتفا ثمنه 500 وتدخر 120 كل أسبوع. كم أسبوعا تحتاج؟"
   ],
   "lang": "Python",
   "code": "saved = 0\nweek = 0\nwhile saved < 500:\n    week = week + 1\n    saved = saved + 120\n    print(\"Week\", week, \"-\", saved)\nprint(\"You can buy it!\")",
   "out": "Week 1 - 120\nWeek 2 - 240\nWeek 3 - 360\nWeek 4 - 480\nWeek 5 - 600\nYou can buy it!",
   "see": [
    "We do not know the number of turns in advance, so while repeats as long as the money is not enough.",
    "On ne connaît pas le nombre de tours à l'avance, donc while répète tant que l'argent ne suffit pas.",
    "لا نعرف عدد الدورات مسبقا، لذلك تكرر while ما دام المال غير كاف."
   ]
  },
  {
   "icon": "🧾",
   "title": [
    "The supermarket checkout",
    "La caisse du supermarché",
    "صندوق الأداء في المتجر"
   ],
   "story": [
    "The cashier enters the prices one by one. Nobody knows how many items there are, so 0 means “finished”.",
    "La personne à la caisse entre les prix un par un. On ne sait pas combien il y a d'articles, alors 0 veut dire « terminé ».",
    "يُدخل أمين الصندوق الأسعار واحدا تلو الآخر. لا أحد يعرف عدد المشتريات، لذلك يعني 0 «انتهى»."
   ],
   "lang": "Python",
   "code": "total = 0\ncount = 0\nwhile True:\n    price = float(input(\"Price? \"))\n    if price == 0:\n        break\n    total = total + price\n    count = count + 1\nprint(f\"{count} items\")\nprint(f\"Total: {total:.2f}\")",
   "out": "Price? 12.5\nPrice? 30\nPrice? 8\nPrice? 0\n3 items\nTotal: 50.50",
   "in": [
    "12.5",
    "30",
    "8",
    "0"
   ],
   "see": [
    "while True never stops by itself: break is the exit door, and it opens when the price is 0.",
    "La boucle while True ne s'arrête jamais seule : break est la porte de sortie, et elle s'ouvre quand le prix est 0.",
    "الحلقة while True لا تتوقف وحدها أبدا: التعليمة break هي باب الخروج، ويُفتح عندما يكون السعر 0."
   ]
  }
 ],
 "17": [
  {
   "icon": "🎟️",
   "title": [
    "Tickets for two",
    "Des billets pour deux",
    "تذكرتان لشخصين"
   ],
   "story": [
    "You always go to the cinema with a friend. You want the price for two.",
    "Tu ne vas jamais au cinéma sans un ami. Tu veux le prix pour deux.",
    "تذهب دائما إلى السينما مع صديق. تريد ثمن تذكرتين."
   ],
   "lang": "Python",
   "code": "def for_two(price):\n    return price * 2\n\nprint(for_two(45))",
   "out": "90",
   "see": [
    "45 goes into the function, and 90 comes out with return.",
    "45 entre dans la fonction, et 90 en sort avec return.",
    "يدخل العدد 45 إلى الدالة، ويخرج منها 90 بواسطة return."
   ]
  },
  {
   "icon": "🍝",
   "title": [
    "Cooking for friends",
    "Cuisiner pour des amis",
    "الطبخ للأصدقاء"
   ],
   "story": [
    "Friends come to eat. The calculation is the same for each ingredient: grams per person, times the number of people.",
    "Des amis viennent manger. Le calcul est le même pour chaque ingrédient : les grammes par personne, fois le nombre de personnes.",
    "سيأتي أصدقاؤك لتناول الطعام. الحساب نفسه لكل مكوّن: عدد الغرامات للشخص مضروبا في عدد الأشخاص."
   ],
   "lang": "Python",
   "code": "def grams(per_person, people):\n    return per_person * people\n\nprint(\"Pasta:\", grams(100, 6), \"g\")\nprint(\"Tomato:\", grams(80, 6), \"g\")\nprint(\"Cheese:\", grams(20, 6), \"g\")",
   "out": "Pasta: 600 g\nTomato: 480 g\nCheese: 120 g",
   "see": [
    "The calculation is written once and called three times with different values.",
    "Le calcul est écrit une seule fois et appelé trois fois avec des valeurs différentes.",
    "كُتب الحساب مرة واحدة واستُدعي ثلاث مرات بقيم مختلفة."
   ]
  },
  {
   "icon": "🚚",
   "title": [
    "Free delivery from 200",
    "Livraison gratuite dès 200",
    "توصيل مجاني ابتداء من 200"
   ],
   "story": [
    "In an online shop, delivery costs 25, but it is free from 200. The cart page and the payment page need the same rule.",
    "Dans une boutique en ligne, la livraison coûte 25, mais elle est gratuite dès 200. La page du panier et la page de paiement ont besoin de la même règle.",
    "في متجر إلكتروني، تكلفة التوصيل 25، لكنه مجاني ابتداء من 200. تحتاج صفحة السلة وصفحة الدفع إلى القاعدة نفسها."
   ],
   "lang": "Python",
   "code": "def delivery(cart):\n    if cart >= 200:\n        return 0\n    return 25\n\ndef to_pay(cart):\n    return cart + delivery(cart)\n\nprint(\"Cart 120, you pay\", to_pay(120))\nprint(\"Cart 260, you pay\", to_pay(260))",
   "out": "Cart 120, you pay 145\nCart 260, you pay 260",
   "see": [
    "One function uses the other: if the shop changes its rule, you correct only one place.",
    "Une fonction utilise l'autre : si la boutique change sa règle, tu corriges à un seul endroit.",
    "تستعمل دالةٌ الدالةَ الأخرى: إذا غيّر المتجر قاعدته، تصحح في مكان واحد فقط."
   ]
  }
 ],
 "18": [
  {
   "icon": "🪧",
   "title": [
    "Read the last line",
    "Lis la dernière ligne",
    "اقرأ السطر الأخير"
   ],
   "story": [
    "You want to add 10 for delivery to a price, but the price was written in quotes. Python stops and explains why.",
    "Tu veux ajouter 10 de livraison à un prix, mais le prix est écrit entre guillemets. Python s'arrête et explique pourquoi.",
    "تريد إضافة 10 للتوصيل إلى السعر، لكن السعر مكتوب بين علامتي اقتباس. يتوقف Python ويشرح السبب."
   ],
   "lang": "Python",
   "code": "price = \"50\"\nprint(price + 10)",
   "out": "Traceback (most recent call last):\n  File \"main.py\", line 2, in <module>\n    print(price + 10)\n          ~~~~~~^~~~\nTypeError: can only concatenate str (not \"int\") to str",
   "see": [
    "The last line says what is wrong: Python cannot join text (str) and a whole number (int). Without the quotes, it works.",
    "La dernière ligne dit ce qui ne va pas : Python ne peut pas coller du texte (str) et un entier (int). Sans les guillemets, ça marche.",
    "يقول السطر الأخير ما المشكلة: لا يستطيع Python جمع نص (str) مع عدد صحيح (int). من دون علامتي الاقتباس، يعمل البرنامج."
   ],
   "norun": true
  },
  {
   "icon": "😴",
   "title": [
    "Setting the alarm, half asleep",
    "Régler le réveil, à moitié endormi",
    "ضبط المنبه وأنت نعسان"
   ],
   "story": [
    "Late at night, you type “seven” instead of 7. The program must not crash.",
    "Tard le soir, tu tapes « seven » (sept) au lieu de 7. Le programme ne doit pas planter.",
    "في وقت متأخر من الليل، تكتب «seven» (سبعة) بدلا من 7. يجب ألا يتعطل البرنامج."
   ],
   "lang": "Python",
   "code": "try:\n    hour = int(input(\"Wake up at? \"))\n    print(\"Alarm set for\", hour)\nexcept ValueError:\n    print(\"Use digits, for example 7\")",
   "out": "Wake up at? seven\nUse digits, for example 7",
   "in": [
    "seven"
   ],
   "see": [
    "int() cannot read “seven”, so Python jumps to except: plan B, a clear message.",
    "La fonction int() ne sait pas lire « seven », donc Python saute à except : le plan B, un message clair.",
    "لا تستطيع int() قراءة «seven»، لذلك ينتقل Python إلى except: الخطة البديلة، وهي رسالة واضحة."
   ]
  },
  {
   "icon": "🎫",
   "title": [
    "Booking concert tickets",
    "Réserver des places de concert",
    "حجز تذاكر حفل"
   ],
   "story": [
    "A booking site asks how many tickets you want. If the answer is not a number, it asks again.",
    "Un site de réservation te demande combien de places tu veux. Si la réponse n'est pas un nombre, il repose la question.",
    "يسألك موقع حجز عن عدد التذاكر التي تريدها. إذا لم يكن الجواب عددا، يعيد السؤال."
   ],
   "lang": "Python",
   "code": "while True:\n    try:\n        tickets = int(input(\"Tickets? \"))\n        break\n    except ValueError:\n        print(\"Numbers only, please\")\n\nprint(f\"{tickets} tickets\")\nprint(f\"To pay: {tickets * 80}\")",
   "out": "Tickets? two\nNumbers only, please\nTickets? 2\n2 tickets\nTo pay: 160",
   "in": [
    "two",
    "2"
   ],
   "see": [
    "The loop and try work together: break is reached only when int() succeeds.",
    "La boucle et try travaillent ensemble : on arrive à break seulement quand int() réussit.",
    "تعمل الحلقة مع try: لا نصل إلى break إلا عندما تنجح int()."
   ]
  }
 ]
};
