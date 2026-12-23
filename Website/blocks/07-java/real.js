window.REAL = {
 "34": [
  {
   "icon": "🥪",
   "title": [
    "The price of a sandwich",
    "Le prix d'un sandwich",
    "ثمن شطيرة"
   ],
   "story": [
    "A sandwich costs 25. Java wants to know the type of this value: a whole number.",
    "Un sandwich coûte 25. Java veut connaître le type de cette valeur : un nombre entier.",
    "ثمن الشطيرة 25. تريد Java أن تعرف نوع هذه القيمة: عدد صحيح."
   ],
   "lang": "Java",
   "code": "public class Main {\n  public static void main(String[] args) {\n    int price = 25;\n    System.out.println(\"Sandwich: \" + price);\n  }\n}",
   "out": "Sandwich: 25",
   "see": [
    "int says “only whole numbers in this box”, and main is where Java starts.",
    "int dit « seulement des nombres entiers dans cette boîte », et main est l'endroit où Java commence.",
    "تعني int «أعداد صحيحة فقط في هذا الصندوق»، وmain هي نقطة بداية Java."
   ]
  },
  {
   "icon": "📱",
   "title": [
    "Is my phone credit enough?",
    "Mon crédit suffit-il ?",
    "هل يكفي رصيد هاتفي؟"
   ],
   "story": [
    "You have 12.5 of phone credit and an internet pack costs 10. Can you buy it, and what is left?",
    "Tu as 12.5 de crédit téléphonique et un forfait internet coûte 10. Peux-tu l'acheter, et que reste-t-il ?",
    "لديك 12.5 من رصيد الهاتف وثمن باقة الإنترنت 10. هل يمكنك شراؤها، وكم يتبقى؟"
   ],
   "lang": "Java",
   "code": "public class Main {\n  public static void main(String[] args) {\n    double credit = 12.5;\n    int pack = 10;\n    boolean enough = credit >= pack;\n    System.out.println(\"Enough: \" + enough);\n    System.out.println(\"Left: \" + (credit - pack));\n  }\n}",
   "out": "Enough: true\nLeft: 2.5",
   "see": [
    "Three values, three types: double for decimals, int for whole numbers, boolean for true or false.",
    "Trois valeurs, trois types : double pour les décimales, int pour les entiers, boolean pour vrai ou faux.",
    "ثلاث قيم وثلاثة أنواع: double للأعداد العشرية، وint للأعداد الصحيحة، وboolean لصحيح أو خطأ."
   ]
  },
  {
   "icon": "🏨",
   "title": [
    "A hotel booking",
    "Une réservation d'hôtel",
    "حجز في فندق"
   ],
   "story": [
    "A hotel program prepares the bill: the guest's name, the nights, the price per night, and breakfast or not.",
    "Le programme d'un hôtel prépare la facture : le nom du client, les nuits, le prix par nuit, et le petit-déjeuner ou non.",
    "يُعدّ برنامج فندق الفاتورة: اسم النزيل وعدد الليالي وثمن الليلة، مع الفطور أو بدونه."
   ],
   "lang": "Java",
   "code": "public class Main {\n  public static void main(String[] args) {\n    String guest = \"Adam\";\n    int nights = 3;\n    double price = 250.5;\n    boolean breakfast = true;\n    double total = nights * price;\n    if (breakfast) { total = total + 90; }\n    System.out.println(guest + \": \" + total);\n  }\n}",
   "out": "Adam: 841.5",
   "see": [
    "Each field of the booking has its own type, so a word can never land in the box for nights.",
    "Chaque champ de la réservation a son propre type, donc un mot ne peut jamais arriver dans la case des nuits.",
    "لكل خانة في الحجز نوعها الخاص، لذلك لا يمكن أن تدخل كلمة في خانة عدد الليالي."
   ]
  }
 ],
 "35": [
  {
   "icon": "🎬",
   "title": [
    "How long is the film?",
    "Combien de temps dure le film ?",
    "كم يدوم الفيلم؟"
   ],
   "story": [
    "A film lasts 2 hours. How many minutes is that?",
    "Un film dure 2 heures. Cela fait combien de minutes ?",
    "مدة الفيلم ساعتان. كم دقيقة تساوي؟"
   ],
   "lang": "Java",
   "code": "public class Main {\n  static int minutes(int hours) {\n    return hours * 60;\n  }\n  public static void main(String[] args) {\n    System.out.println(minutes(2));\n  }\n}",
   "out": "120",
   "see": [
    "The word int before the name is a promise: this method gives back a whole number.",
    "Le mot int devant le nom est une promesse : cette méthode renvoie un nombre entier.",
    "كلمة int قبل الاسم وعد: هذه الدالة تُرجع عددًا صحيحًا."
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
    "You want a phone that costs 900 and you save 200 each week. How many weeks do you wait?",
    "Tu veux un téléphone à 900 et tu économises 200 par semaine. Combien de semaines vas-tu attendre ?",
    "تريد هاتفًا ثمنه 900 وتدّخر 200 كل أسبوع. كم أسبوعًا ستنتظر؟"
   ],
   "lang": "Java",
   "code": "public class Main {\n  public static void main(String[] args) {\n    int saved = 0;\n    int weeks = 0;\n    while (saved < 900) {\n      saved = saved + 200;\n      weeks++;\n    }\n    System.out.println(\"Weeks: \" + weeks);\n  }\n}",
   "out": "Weeks: 5",
   "see": [
    "while repeats as long as the money is not enough: after 4 weeks you have 800, so you need one more.",
    "while répète tant que l'argent ne suffit pas : après 4 semaines tu as 800, il en faut donc une de plus.",
    "تكرر while ما دام المال غير كافٍ: بعد 4 أسابيع لديك 800، فتحتاج إلى أسبوع آخر."
   ]
  },
  {
   "icon": "🚕",
   "title": [
    "Taxi prices",
    "Les prix du taxi",
    "أسعار سيارة الأجرة"
   ],
   "story": [
    "A taxi app counts 8 to start and 2.5 for each kilometre. It shows the price of several trips.",
    "Une application de taxi compte 8 au départ et 2.5 par kilomètre. Elle affiche le prix de plusieurs trajets.",
    "يحسب تطبيق لسيارات الأجرة 8 عند الانطلاق و2.5 عن كل كيلومتر، ويعرض ثمن عدة رحلات."
   ],
   "lang": "Java",
   "code": "public class Main {\n  static double fare(int km) {\n    return 8 + km * 2.5;\n  }\n  public static void main(String[] args) {\n    for (int km = 2; km <= 6; km = km + 2) {\n      System.out.println(km + \" km: \" + fare(km));\n    }\n  }\n}",
   "out": "2 km: 13.0\n4 km: 18.0\n6 km: 23.0",
   "see": [
    "The rule is written once in the method; the loop uses it for every trip. If the price changes, you change one line.",
    "La règle est écrite une seule fois dans la méthode ; la boucle l'utilise pour chaque trajet. Si le prix change, tu changes une ligne.",
    "تُكتب القاعدة مرة واحدة في الدالة، وتستعملها الحلقة لكل رحلة. إذا تغير السعر تغيّر سطرًا واحدًا."
   ]
  }
 ],
 "36": [
  {
   "icon": "🔋",
   "title": [
    "One phone",
    "Un téléphone",
    "هاتف واحد"
   ],
   "story": [
    "Every new phone starts with a full battery. Yours is now at 40.",
    "Chaque téléphone neuf commence avec une batterie pleine. Le tien est maintenant à 40.",
    "كل هاتف جديد يبدأ ببطارية ممتلئة. بطارية هاتفك الآن 40."
   ],
   "lang": "Java",
   "code": "class Phone { int battery = 100; }\n\npublic class Main {\n  public static void main(String[] args) {\n    Phone mine = new Phone();\n    mine.battery = 40;\n    System.out.println(mine.battery);\n  }\n}",
   "out": "40",
   "see": [
    "Phone is the plan; new Phone() builds one real phone, and it is called mine.",
    "Phone est le plan ; new Phone() construit un vrai téléphone, qui s'appelle mine.",
    "الصنف Phone هو المخطط، وnew Phone() تبني هاتفًا حقيقيًا اسمه mine."
   ]
  },
  {
   "icon": "🚌",
   "title": [
    "Two bus cards",
    "Deux cartes de bus",
    "بطاقتا حافلة"
   ],
   "story": [
    "Sara and Omar each buy a bus card with 10 trips. Sara takes the bus once.",
    "Sara et Omar achètent chacun une carte de bus de 10 trajets. Sara prend le bus une fois.",
    "يشتري كل من سارة وعمر بطاقة حافلة فيها 10 رحلات. تركب سارة الحافلة مرة واحدة."
   ],
   "lang": "Java",
   "code": "class BusCard {\n  int trips = 10;\n  void ride() { trips = trips - 1; }\n}\npublic class Main {\n  public static void main(String[] args) {\n    BusCard sara = new BusCard();\n    BusCard omar = new BusCard();\n    sara.ride();\n    System.out.println(sara.trips + \" and \" + omar.trips);\n  }\n}",
   "out": "9 and 10",
   "see": [
    "One class, two objects: each card keeps its own number of trips.",
    "Une classe, deux objets : chaque carte garde son propre nombre de trajets.",
    "صنف واحد وكائنان: كل بطاقة تحتفظ بعدد رحلاتها الخاص."
   ]
  },
  {
   "icon": "📦",
   "title": [
    "Following parcels",
    "Suivre des colis",
    "تتبع الطرود"
   ],
   "story": [
    "A delivery company follows many parcels at once. Each one has a code and a place that changes.",
    "Une entreprise de livraison suit beaucoup de colis à la fois. Chacun a un code et un lieu qui change.",
    "تتابع شركة توصيل طرودًا كثيرة في الوقت نفسه. لكل طرد رمز ومكان يتغير."
   ],
   "lang": "Java",
   "code": "class Parcel {\n  String code;\n  String place = \"Warehouse\";\n  Parcel(String code) { this.code = code; }\n  void moveTo(String newPlace) { place = newPlace; }\n}\n// In main:\nParcel a = new Parcel(\"A17\");\nParcel b = new Parcel(\"B42\");\na.moveTo(\"Van\");\nSystem.out.println(a.code + \": \" + a.place);\nSystem.out.println(b.code + \": \" + b.place);",
   "out": "A17: Van\nB42: Warehouse",
   "see": [
    "The constructor gives each parcel its own code; the method moves only the parcel you name.",
    "Le constructeur donne à chaque colis son propre code ; la méthode déplace seulement le colis que tu nommes.",
    "يعطي المُنشئ كل طرد رمزه الخاص، والدالة تنقل فقط الطرد الذي تذكره."
   ],
   "norun": true
  }
 ],
 "37": [
  {
   "icon": "👛",
   "title": [
    "Look, do not touch",
    "Regarder sans toucher",
    "انظر ولا تلمس"
   ],
   "story": [
    "A friend may ask how much money is in your wallet, but may not put a hand in it.",
    "Un ami peut te demander combien il y a dans ton portefeuille, mais il ne peut pas y mettre la main.",
    "يمكن لصديقك أن يسأل كم في محفظتك، لكن لا يمكنه أن يمد يده إليها."
   ],
   "lang": "Java",
   "code": "class Wallet {\n  private int cash = 50;\n  int getCash() { return cash; }\n}\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(new Wallet().getCash());\n  }\n}",
   "out": "50",
   "see": [
    "cash is private: other classes cannot touch it. The getter only lets them look.",
    "cash est private : les autres classes ne peuvent pas y toucher. Le getter leur permet seulement de regarder.",
    "المتغير cash هو private: لا تستطيع الأصناف الأخرى لمسه، وgetter يسمح لها بالنظر فقط."
   ]
  },
  {
   "icon": "🔊",
   "title": [
    "The volume has a limit",
    "Le volume a une limite",
    "للصوت حد أقصى"
   ],
   "story": [
    "The volume of your speaker goes up to 100. If a program asks for 500, nothing must change.",
    "Le volume de ton enceinte va jusqu'à 100. Si un programme demande 500, rien ne doit changer.",
    "يصل مستوى الصوت في مكبرك إلى 100. إذا طلب برنامج 500 فيجب ألا يتغير شيء."
   ],
   "lang": "Java",
   "code": "class Speaker {\n  private int volume = 20;\n  int getVolume() { return volume; }\n  void setVolume(int v) { if (v <= 100) { volume = v; } }\n}\npublic class Main {\n  public static void main(String[] args) {\n    Speaker s = new Speaker();\n    s.setVolume(500);\n    System.out.println(s.getVolume());\n  }\n}",
   "out": "20",
   "see": [
    "The setter is the only door to change the volume, and it refuses a value above 100.",
    "Le setter est la seule porte pour changer le volume, et il refuse une valeur au-dessus de 100.",
    "الدالة setVolume هي الباب الوحيد لتغيير مستوى الصوت، وهي ترفض أي قيمة فوق 100."
   ]
  },
  {
   "icon": "🛵",
   "title": [
    "Paying the couriers",
    "Payer les livreurs",
    "أجور عمال التوصيل"
   ],
   "story": [
    "In a company's pay program, a courier is an employee with a salary, plus 5 for each delivery.",
    "Dans le programme de paie d'une entreprise, un livreur est un employé avec un salaire, plus 5 par livraison.",
    "في برنامج الأجور لدى شركة، عامل التوصيل موظف له راتب، يضاف إليه 5 عن كل توصيلة."
   ],
   "lang": "Java",
   "code": "class Employee {\n  private double salary;\n  Employee(double salary) { this.salary = salary; }\n  double getSalary() { return salary; }\n}\nclass Courier extends Employee {\n  Courier(double salary) { super(salary); }\n  double pay(int jobs) { return getSalary() + jobs * 5; }\n}\n// In main:\nCourier c = new Courier(3000);\nSystem.out.println(c.pay(40));",
   "out": "3200.0",
   "see": [
    "A courier is an employee, so extends reuses the salary; it stays private and is read with the getter.",
    "Un livreur est un employé, donc extends réutilise le salaire ; celui-ci reste private et on le lit avec le getter.",
    "عامل التوصيل موظف، لذلك تعيد extends استعمال الراتب، ويبقى private ويُقرأ بواسطة getter."
   ],
   "norun": true
  }
 ]
};
