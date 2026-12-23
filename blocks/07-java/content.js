window.BLOCK = {
 "number": 7,
 "name": "Java",
 "icon": "☕",
 "folder": "07-java",
 "color": "#b23a48",
 "pdf": "Block-07-java.pdf",
 "can": "Understand types, classes and objects.",
 "why": "Stricter than Python. Students are ready for rules now.",
 "sessions": [
  {
   "n": 34,
   "title": "Java basics",
   "icon": "☕",
   "picture": "Python is a friendly chat. Java is an official form: every field has a type.",
   "teach": [
    "Install the JDK, compile and run",
    "class and main",
    "Declared types: int, double, String, boolean"
   ],
   "lang": "Java",
   "example": "public class Main {\n  public static void main(String[] args) {\n    int mark = 14;\n    if (mark >= 10) {\n      System.out.println(\"Pass\");\n    } else {\n      System.out.println(\"Try again\");\n    }\n  }\n}",
   "output": "Pass",
   "practise": "Write the grade calculator again, now in Java.",
   "homework": "Print your name, age and city with the right types.",
   "ask": "Show one thing your to-do list can do.",
   "extra": "Read the mark with Scanner.",
   "mistake": "File name and class name are different, or ; is missing.",
   "quiz": [
    [
     "What type is 3.5?",
     [
      "double",
      "int",
      "String"
     ]
    ],
    [
     "What ends a Java instruction?",
     [
      "A semicolon",
      "A colon",
      "A space"
     ]
    ]
   ],
   "sim": {
    "type": "sort",
    "title": "Live show: which type?",
    "bins": [
     "int",
     "double",
     "String",
     "boolean"
    ],
    "items": [
     [
      "14",
      0
     ],
     [
      "3.5",
      1
     ],
     [
      "\"Sara\"",
      2
     ],
     [
      "true",
      3
     ],
     [
      "-7",
      0
     ],
     [
      "\"14\"",
      2
     ],
     [
      "0.0",
      1
     ],
     [
      "false",
      3
     ],
     [
      "2026",
      0
     ]
    ]
   },
   "words": [
    {
     "word": "Class and main",
     "means": "The place where Java starts",
     "img": "s34-1.png"
    },
    {
     "word": "Type",
     "means": "What kind of value fits in the box",
     "img": "s34-2.png"
    },
    {
     "word": "Boolean",
     "means": "Only true or false",
     "img": "s34-3.png"
    },
    {
     "word": "Compile",
     "means": "Translate before you run",
     "img": "s34-4.png"
    },
    {
     "word": "Semicolon",
     "means": "The full stop of Java",
     "img": "s34-5.png"
    }
   ]
  },
  {
   "n": 35,
   "title": "Loops and methods",
   "icon": "🔂",
   "picture": "You meet an old friend in a suit: the same loop.",
   "teach": [
    "for and while",
    "A method says its return type",
    "The same code in three languages"
   ],
   "lang": "Java",
   "example": "static int square(int n) {\n  return n * n;\n}\n\npublic static void main(String[] args) {\n  for (int i = 1; i <= 10; i++) {\n    System.out.println(square(i));\n  }\n}",
   "output": "1\n4\n9\n16\n25\n36\n49\n64\n81\n100",
   "practise": "Multiplication tables with a method. Then compare it with Python and JavaScript.",
   "homework": "Write a method that returns the larger of two numbers.",
   "ask": "Which type holds 3.5?",
   "extra": "Is a number prime?",
   "mistake": "Forgetting the return type, or int / int cutting the decimals.",
   "quiz": [
    [
     "What is 7 / 2 with two int in Java?",
     [
      "3",
      "3.5",
      "4"
     ]
    ],
    [
     "static int square(int n): what comes back?",
     [
      "A whole number",
      "Text",
      "Nothing"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: main calls a method",
    "make": "javaSquares"
   },
   "words": [
    {
     "word": "Method",
     "means": "A function that lives in a class",
     "img": "s35-1.png"
    },
    {
     "word": "Return type",
     "means": "What kind of value comes back",
     "img": "s35-2.png"
    },
    {
     "word": "void",
     "means": "Nothing comes back",
     "img": "s35-3.png"
    },
    {
     "word": "i++",
     "means": "Add 1",
     "img": "s35-4.png"
    }
   ]
  },
  {
   "n": 36,
   "title": "Classes and objects",
   "icon": "🏠",
   "picture": "A class is the plan. An object is a house built from the plan.",
   "teach": [
    "Fields: what it has",
    "Methods: what it does",
    "new and the constructor"
   ],
   "lang": "Java",
   "example": "class Student {\n  String name;\n  int mark;\n  Student(String name, int mark) {\n    this.name = name;\n    this.mark = mark;\n  }\n  boolean passed() { return mark >= 10; }\n}\n// new Student(\"Sara\", 14).passed()",
   "output": "new Student(\"Sara\", 14).passed()  gives  true",
   "practise": "Build the Student class and create three students.",
   "homework": "Design a class Car on paper: fields and methods.",
   "ask": "What is a method?",
   "extra": "A list of students and their average.",
   "mistake": "Mixing up the plan (class) and the house (object).",
   "quiz": [
    [
     "What is a class?",
     [
      "The plan",
      "The house",
      "The street"
     ]
    ],
    [
     "What does new do?",
     [
      "It builds an object",
      "It deletes a class",
      "It prints"
     ]
    ]
   ],
   "sim": {
    "type": "objects",
    "title": "Live show: build objects from a plan"
   },
   "words": [
    {
     "word": "Class",
     "means": "The plan",
     "img": "s36-1.png"
    },
    {
     "word": "Object",
     "means": "A thing built from the plan",
     "img": "s36-2.png"
    },
    {
     "word": "Field",
     "means": "What it has",
     "img": "s36-3.png"
    },
    {
     "word": "Method",
     "means": "What it can do",
     "img": "s36-4.png"
    },
    {
     "word": "Constructor (new)",
     "means": "Build a new object",
     "img": "s36-5.png"
    }
   ]
  },
  {
   "n": 37,
   "title": "Encapsulation and inheritance",
   "icon": "🧬",
   "picture": "A cash machine: you use the buttons, you never touch the money box.",
   "teach": [
    "private protects data",
    "Getters and setters check values",
    "extends reuses a class"
   ],
   "lang": "Java",
   "example": "class Person {\n  private String name;\n  Person(String name) { this.name = name; }\n  String getName() { return name; }\n}\nclass Teacher extends Person {\n  Teacher(String name) { super(name); }\n  void teach() {\n    System.out.println(getName());\n  }\n}",
   "output": "new Teacher(\"Sara\").teach()  shows  Sara",
   "practise": "Person, then Student and Teacher that reuse it.",
   "homework": "Add a setter that refuses an empty name.",
   "ask": "Class or object: “my red car”?",
   "extra": "Add a School that holds many persons.",
   "mistake": "Using extends when “is a” is not true.",
   "quiz": [
    [
     "private means…",
     [
      "only the class can touch it",
      "nobody can use the class",
      "it is secret on the internet"
     ]
    ],
    [
     "class Dog extends Animal means…",
     [
      "a dog is an animal",
      "an animal is a dog",
      "a dog has an animal"
     ]
    ]
   ],
   "sim": {
    "type": "bank",
    "title": "Live show: the protected money box"
   },
   "words": [
    {
     "word": "Encapsulation",
     "means": "Protect the data behind buttons",
     "img": "s37-1.png"
    },
    {
     "word": "private",
     "means": "Only the class can touch it",
     "img": "s37-2.png"
    },
    {
     "word": "Getter",
     "means": "A safe way to look",
     "img": "s37-3.png"
    },
    {
     "word": "Inheritance",
     "means": "A child class gets what the parent has",
     "img": "s37-4.png"
    },
    {
     "word": "extends",
     "means": "Means “is a”",
     "img": "s37-5.png"
    }
   ]
  }
 ],
 "next": {
  "n": 38,
  "title": "C++ basics",
  "url": "../08-cpp/index.html"
 }
};
