window.BLOCK = {
 "number": 8,
 "name": "C++",
 "icon": "⚙️",
 "folder": "08-cpp",
 "color": "#3d5a80",
 "pdf": "Block-08-cpp.pdf",
 "can": "Understand compiled programs and take a first look at memory.",
 "why": "The hardest one comes last. It links back to the RAM of block 1.",
 "sessions": [
  {
   "n": 38,
   "title": "C++ basics",
   "icon": "⚙️",
   "picture": "A race car: very fast, but the driver must do more.",
   "teach": [
    "Compile first, then run",
    "int, double, string",
    "cin reads, cout writes"
   ],
   "lang": "C++",
   "example": "#include <iostream>\nusing namespace std;\n\nint main() {\n  double a, b;\n  cout << \"Two numbers: \";\n  cin >> a >> b;\n  cout << a + b << endl;\n  return 0;\n}",
   "output": "Two numbers: 2 3\n5",
   "practise": "Build a simple calculator with four operations.",
   "homework": "Write the pass or fail program in C++.",
   "ask": "What does private do?",
   "extra": "Choose the operation with switch.",
   "mistake": "Mixing up << and >>. Arrows show where the data goes.",
   "quiz": [
    [
     "Which one reads the keyboard?",
     [
      "cin",
      "cout",
      "endl"
     ]
    ],
    [
     "Before you run C++ you must…",
     [
      "compile it",
      "print it",
      "upload it"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: cin and cout",
    "make": "cppAdd",
    "inputs": [
     [
      "a",
      2,
      -999,
      999
     ],
     [
      "b",
      3,
      -999,
      999
     ]
    ]
   },
   "words": [
    {
     "word": "Compiler",
     "means": "Translates your code for the CPU",
     "img": "s38-1.png"
    },
    {
     "word": "cout",
     "means": "Send to the screen",
     "img": "s38-2.png"
    },
    {
     "word": "cin",
     "means": "Take from the keyboard",
     "img": "s38-3.png"
    },
    {
     "word": "#include",
     "means": "Bring a toolbox",
     "img": "s38-4.png"
    }
   ]
  },
  {
   "n": 39,
   "title": "Arrays, vectors, functions",
   "icon": "🧃",
   "picture": "A box with fixed places, and a bag that can grow.",
   "teach": [
    "Array: fixed size",
    "vector: can grow",
    "Functions with typed parameters"
   ],
   "lang": "C++",
   "example": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint highest(vector<int> v) {\n  int best = v[0];\n  for (int x : v) if (x > best) best = x;\n  return best;\n}\nint main() { cout << highest({12, 17, 9}); }",
   "output": "17",
   "practise": "Find the highest mark, then the average.",
   "homework": "Count how many marks are above 10.",
   "ask": "cin or cout: which one reads?",
   "extra": "Sort the vector with std::sort.",
   "mistake": "Reading past the end: C++ does not warn you.",
   "quiz": [
    [
     "Which one can grow?",
     [
      "A vector",
      "An array",
      "Neither"
     ]
    ],
    [
     "Reading past the end in C++…",
     [
      "is dangerous: often no warning",
      "is always stopped",
      "gives 0"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: find the highest",
    "make": "cppHighest",
    "inputs": [
     [
      "mark 1",
      12,
      0,
      20
     ],
     [
      "mark 2",
      17,
      0,
      20
     ],
     [
      "mark 3",
      9,
      0,
      20
     ]
    ]
   },
   "words": [
    {
     "word": "Array",
     "means": "A box with a fixed size",
     "img": "s39-1.png"
    },
    {
     "word": "vector",
     "means": "A list that can grow",
     "img": "s39-2.png"
    },
    {
     "word": "Out of range",
     "means": "Reading past the end is dangerous",
     "img": "s39-3.png"
    }
   ]
  },
  {
   "n": 40,
   "title": "Memory, pointers and test 3",
   "icon": "📍",
   "picture": "A house has a value inside and an address on the door.",
   "teach": [
    "Every variable lives at an address in RAM",
    "&x gives the address, *p goes to it",
    "45-minute test on web, Java and C++"
   ],
   "lang": "C++",
   "example": "int x = 5;\nint* p = &x;      // address of x\n\ncout << p  << endl;  // like 0x7ffe...\ncout << *p << endl;  // 5\n\n*p = 9;\ncout << x << endl;   // 9",
   "output": "0x7ffe...   (a different address each time)\n5\n9",
   "practise": "A first look at pointers (one drawing, one program), then test 3 (45 minutes).",
   "homework": "List the topics you want to revise.",
   "ask": "Remember the table in the kitchen: what is RAM?",
   "extra": "Draw memory boxes for x, p and *p.",
   "mistake": "Going too deep. A first look is enough for beginners.",
   "quiz": [
    [
     "What does &x give?",
     [
      "The address of x",
      "The value of x",
      "Two times x"
     ]
    ],
    [
     "p points at x. What does *p = 9 change?",
     [
      "x",
      "p",
      "Nothing"
     ]
    ]
   ],
   "sim": {
    "type": "memory",
    "title": "Live show: values and addresses"
   },
   "words": [
    {
     "word": "Address",
     "means": "The number on the door",
     "img": "s40-1.png"
    },
    {
     "word": "Pointer",
     "means": "A box that holds an address",
     "img": "s40-2.png"
    },
    {
     "word": "& (address of)",
     "means": "Where does x live?",
     "img": "s40-3.png"
    },
    {
     "word": "* (go there)",
     "means": "Follow the arrow to the box",
     "img": "s40-4.png"
    }
   ],
   "test": true,
   "note": "Test day: use the 45 minutes of practice for the test on web, Java and C++. The example goes inside main."
  }
 ],
 "next": {
  "n": 41,
  "title": "Git and GitHub",
  "url": "../09-frameworks/index.html"
 }
};
