window.BLOCK = {
 "number": 3,
 "name": "Python basics",
 "icon": "🐍",
 "folder": "03-python-basics",
 "color": "#1b7f5a",
 "pdf": "Block-03-python-basics.pdf",
 "can": "Write small programs that ask, decide, repeat and answer.",
 "why": "The easiest language to read, so the ideas of block 2 come alive.",
 "sessions": [
  {
   "n": 13,
   "title": "First programs",
   "icon": "🐍",
   "picture": "Your pseudocode puts on Python clothes.",
   "teach": [
    "print and input",
    "Variables and their names",
    "Types: text, whole number, decimal number"
   ],
   "lang": "Python",
   "example": "name = input(\"Your name? \")\ncity = input(\"Your city? \")\nprint(\"Hello\", name)\nprint(\"How is\", city, \"today?\")",
   "output": "Your name? Sara\nYour city? Fes\nHello Sara\nHow is Fes today?",
   "practise": "Write a greeting program that asks three questions.",
   "homework": "Make a program that tells a mini story with the answers.",
   "ask": "Correct test 1: which question was hardest?",
   "extra": "Print the same card 3 times with new answers.",
   "mistake": "Quotes around a variable name: it prints the word, not the value.",
   "quiz": [
    [
     "What does print(\"name\") show?",
     [
      "name",
      "The value in the box name",
      "Nothing"
     ]
    ],
    [
     "What does input() give you?",
     [
      "Text",
      "A number",
      "A picture"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: the program talks",
    "code": [
     "name = input(\"Your name? \")",
     "city = input(\"Your city? \")",
     "print(\"Hello\", name)",
     "print(\"How is\", city, \"today?\")"
    ],
    "steps": [
     {
      "l": 0,
      "v": {
       "name": "'Sara'"
      },
      "o": "Your name? Sara"
     },
     {
      "l": 1,
      "v": {
       "name": "'Sara'",
       "city": "'Fes'"
      },
      "o": "Your name? Sara\nYour city? Fes"
     },
     {
      "l": 2,
      "v": {
       "name": "'Sara'",
       "city": "'Fes'"
      },
      "o": "Your name? Sara\nYour city? Fes\nHello Sara"
     },
     {
      "l": 3,
      "v": {
       "name": "'Sara'",
       "city": "'Fes'"
      },
      "o": "Your name? Sara\nYour city? Fes\nHello Sara\nHow is Fes today?"
     }
    ]
   },
   "words": [
    {
     "word": "print",
     "means": "Show something on the screen",
     "img": "s13-1.png"
    },
    {
     "word": "input",
     "means": "Ask the user and wait",
     "img": "s13-2.png"
    },
    {
     "word": "String",
     "means": "Text, always in quotes",
     "img": "s13-3.png"
    },
    {
     "word": "Integer (int)",
     "means": "A whole number",
     "img": "s13-4.png"
    },
    {
     "word": "Float",
     "means": "A number with a decimal point",
     "img": "s13-5.png"
    }
   ]
  },
  {
   "n": 14,
   "title": "Calculations and text",
   "icon": "🧮",
   "picture": "A calculator that also writes the receipt.",
   "teach": [
    "+  -  *  /  //  %",
    "int() and float() turn text into numbers",
    "f-strings put values inside text"
   ],
   "lang": "Python",
   "example": "bill = float(input(\"Bill? \"))\npeople = int(input(\"People? \"))\ntip = bill * 0.10\neach = (bill + tip) / people\nprint(f\"Each pays {each:.2f}\")",
   "output": "Bill? 100\nPeople? 4\nEach pays 27.50",
   "practise": "Build the bill and tip calculator.",
   "homework": "Convert a temperature from Celsius to Fahrenheit.",
   "ask": "What does input give: text or a number?",
   "extra": "Turn 135 minutes into 2 h 15 min with // and %.",
   "mistake": "Adding text instead of numbers: \"2\" + \"3\" gives \"23\".",
   "quiz": [
    [
     "What is \"2\" + \"3\" in Python?",
     [
      "\"23\"",
      "5",
      "An error"
     ]
    ],
    [
     "What is 17 % 5?",
     [
      "2",
      "3",
      "3.4"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: the bill",
    "code": [
     "bill = float(input(\"Bill? \"))",
     "people = int(input(\"People? \"))",
     "tip = bill * 0.10",
     "each = (bill + tip) / people",
     "print(f\"Each pays {each:.2f}\")"
    ],
    "steps": [
     {
      "l": 0,
      "v": {
       "bill": "100.0"
      },
      "o": "Bill? 100"
     },
     {
      "l": 1,
      "v": {
       "bill": "100.0",
       "people": "4"
      },
      "o": "Bill? 100\nPeople? 4"
     },
     {
      "l": 2,
      "v": {
       "bill": "100.0",
       "people": "4",
       "tip": "10.0"
      },
      "o": "Bill? 100\nPeople? 4"
     },
     {
      "l": 3,
      "v": {
       "bill": "100.0",
       "people": "4",
       "tip": "10.0",
       "each": "27.5"
      },
      "o": "Bill? 100\nPeople? 4"
     },
     {
      "l": 4,
      "v": {
       "bill": "100.0",
       "people": "4",
       "tip": "10.0",
       "each": "27.5"
      },
      "o": "Bill? 100\nPeople? 4\nEach pays 27.50"
     }
    ]
   },
   "words": [
    {
     "word": "Operator",
     "means": "A sign that calculates",
     "img": "s14-1.png"
    },
    {
     "word": "// and %",
     "means": "Whole division, and what is left",
     "img": "s14-2.png"
    },
    {
     "word": "int( )",
     "means": "Turn text into a number",
     "img": "s14-3.png"
    },
    {
     "word": "f-string",
     "means": "Text with values inside",
     "img": "s14-4.png"
    }
   ]
  },
  {
   "n": 15,
   "title": "Conditions in Python",
   "icon": "🚦",
   "picture": "The traffic light again, now with a colon and a space.",
   "teach": [
    "if, elif, else",
    "==  !=  <  >  <=  >=",
    "Indentation shows what is inside"
   ],
   "lang": "Python",
   "example": "mark = float(input(\"Mark? \"))\nif mark >= 16:\n    print(\"Excellent\")\nelif mark >= 10:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")",
   "output": "Mark? 12\nPass",
   "practise": "Build the grade calculator, with a check for impossible marks.",
   "homework": "Write a program that gives the ticket price by age.",
   "ask": "What does // do?",
   "extra": "Rock, paper, scissors for two players.",
   "mistake": "Using = in place of ==, or forgetting the colon.",
   "quiz": [
    [
     "Which one compares?",
     [
      "==",
      "=",
      "=>"
     ]
    ],
    [
     "What shows that a line is inside the if?",
     [
      "The spaces at the start",
      "A semicolon",
      "The colour"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: which message?",
    "code": [
     "mark = float(input(\"Mark? \"))",
     "if mark >= 16:",
     "    print(\"Excellent\")",
     "elif mark >= 10:",
     "    print(\"Pass\")",
     "else:",
     "    print(\"Try again\")"
    ],
    "steps": [
     {
      "l": 0,
      "v": {
       "mark": "12.0"
      },
      "o": "Mark? 12"
     },
     {
      "l": 1,
      "v": {
       "mark": "12.0"
      },
      "o": "Mark? 12"
     },
     {
      "l": 3,
      "v": {
       "mark": "12.0"
      },
      "o": "Mark? 12"
     },
     {
      "l": 4,
      "v": {
       "mark": "12.0"
      },
      "o": "Mark? 12\nPass"
     }
    ]
   },
   "words": [
    {
     "word": "if",
     "means": "Do it only when it is true",
     "img": "s15-1.png"
    },
    {
     "word": "elif",
     "means": "Another question, if the first was false",
     "img": "s15-2.png"
    },
    {
     "word": "else",
     "means": "All the other cases",
     "img": "s15-3.png"
    },
    {
     "word": "==",
     "means": "Are they equal? A question",
     "img": "s15-4.png"
    },
    {
     "word": "Indentation",
     "means": "The spaces that say “I am inside”",
     "img": "s15-5.png"
    }
   ]
  },
  {
   "n": 16,
   "title": "Loops in Python",
   "icon": "🔁",
   "picture": "A running track: you decide how many laps.",
   "teach": [
    "for with range",
    "while with a condition",
    "break leaves the loop"
   ],
   "lang": "Python",
   "example": "n = int(input(\"Table of? \"))\nfor i in range(1, 11):\n    print(n, \"x\", i, \"=\", n * i)",
   "output": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70",
   "practise": "Print multiplication tables, then sum 1 to 100.",
   "homework": "Print a triangle of stars, one more on each line.",
   "ask": "What is the difference between = and ==?",
   "extra": "Print all the tables from 1 to 10.",
   "mistake": "range(1, 10) stops at 9, not at 10.",
   "quiz": [
    [
     "Which numbers does range(1, 4) give?",
     [
      "1, 2, 3",
      "1, 2, 3, 4",
      "0, 1, 2, 3"
     ]
    ],
    [
     "What does break do?",
     [
      "It leaves the loop",
      "It stops the computer",
      "It starts again"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: the loop turns",
    "code": [
     "n = int(input(\"Table of? \"))",
     "for i in range(1, 11):",
     "    print(n, \"x\", i, \"=\", n * i)"
    ],
    "steps": [
     {
      "l": 0,
      "v": {
       "n": "7"
      },
      "o": "Table of? 7"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "1"
      },
      "o": "Table of? 7"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "1"
      },
      "o": "Table of? 7\n7 x 1 = 7"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "2"
      },
      "o": "Table of? 7\n7 x 1 = 7"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "2"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "3"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "3"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "4"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "4"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "5"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "5"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "6"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "6"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "7"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "7"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "8"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "8"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "9"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "9"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "10"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63"
     },
     {
      "l": 2,
      "v": {
       "n": "7",
       "i": "10"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
     },
     {
      "l": 1,
      "v": {
       "n": "7",
       "i": "10"
      },
      "o": "Table of? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70"
     }
    ]
   },
   "words": [
    {
     "word": "for",
     "means": "Repeat for each number or item",
     "img": "s16-1.png"
    },
    {
     "word": "range",
     "means": "Makes the numbers. The last one is not included",
     "img": "s16-2.png"
    },
    {
     "word": "while",
     "means": "Repeat as long as it is true",
     "img": "s16-3.png"
    },
    {
     "word": "break",
     "means": "Leave the loop now",
     "img": "s16-4.png"
    }
   ]
  },
  {
   "n": 17,
   "title": "Functions",
   "icon": "🧰",
   "picture": "A coffee machine: put something in, press, get something out.",
   "teach": [
    "def gives a name to some code",
    "Parameters go in",
    "return gives the result back"
   ],
   "lang": "Python",
   "example": "def area(length, width):\n    return length * width\n\nprint(area(5, 3))\nprint(area(10, 2))",
   "output": "15\n20",
   "practise": "Turn three earlier programs into functions.",
   "homework": "Write a function that returns the bigger of two numbers.",
   "ask": "How many times does range(5) repeat?",
   "extra": "Write is_prime(n).",
   "mistake": "Confusing print and return.",
   "quiz": [
    [
     "What does return do?",
     [
      "It gives the result back",
      "It shows text on the screen",
      "It deletes the function"
     ]
    ],
    [
     "def area(length, width): what is length?",
     [
      "A parameter",
      "A loop",
      "A file"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: call the function",
    "code": [
     "def area(length, width):",
     "    return length * width",
     "",
     "print(area(5, 3))",
     "print(area(10, 2))"
    ],
    "steps": [
     {
      "l": 0,
      "v": {},
      "o": "",
      "n": "Python remembers the function. Nothing runs yet."
     },
     {
      "l": 3,
      "v": {},
      "o": "",
      "n": "Python calls area(5, 3) and jumps inside the function."
     },
     {
      "l": 1,
      "v": {
       "length": "5",
       "width": "3"
      },
      "o": "",
      "n": "length is 5 and width is 3. The function returns 15."
     },
     {
      "l": 3,
      "v": {},
      "o": "15",
      "n": "We are back. The two boxes are gone, and print shows 15."
     },
     {
      "l": 4,
      "v": {},
      "o": "15",
      "n": "Python calls area(10, 2). Same machine, new numbers."
     },
     {
      "l": 1,
      "v": {
       "length": "10",
       "width": "2"
      },
      "o": "15",
      "n": "length is 10 and width is 2. The function returns 20."
     },
     {
      "l": 4,
      "v": {},
      "o": "15\n20",
      "n": "We are back, and print shows 20."
     }
    ]
   },
   "words": [
    {
     "word": "Function",
     "means": "A machine with a name",
     "img": "s17-1.png"
    },
    {
     "word": "def",
     "means": "Build the machine",
     "img": "s17-2.png"
    },
    {
     "word": "Parameter",
     "means": "What goes in",
     "img": "s17-3.png"
    },
    {
     "word": "return",
     "means": "What comes out",
     "img": "s17-4.png"
    },
    {
     "word": "Call",
     "means": "Press the button of the machine",
     "img": "s17-5.png"
    }
   ]
  },
  {
   "n": 18,
   "title": "Errors and mini project",
   "icon": "🎯",
   "picture": "An error message is a road sign, not a punishment.",
   "teach": [
    "Read the last line of the error first",
    "try / except for wrong input",
    "Mini project: guess the number"
   ],
   "lang": "Python",
   "example": "import random\nsecret = random.randint(1, 100)\nguess = 0\nwhile guess != secret:\n    guess = int(input(\"Guess? \"))\n    if guess < secret: print(\"Higher\")\n    if guess > secret: print(\"Lower\")\nprint(\"You win!\")",
   "output": "Guess? 50\nLower\nGuess? 25\nHigher\nGuess? 37\nYou win!\n\n(one possible game)",
   "practise": "Build the game, then count the tries and accept only numbers.",
   "homework": "Let someone at home play. Note one improvement.",
   "ask": "What does return do?",
   "extra": "Limit the player to 7 tries.",
   "mistake": "Putting the random line inside the loop.",
   "quiz": [
    [
     "Which line of an error do you read first?",
     [
      "The last one",
      "The first one",
      "None"
     ]
    ],
    [
     "What is try / except for?",
     [
      "To continue when something goes wrong",
      "To make code faster",
      "To repeat 10 times"
     ]
    ]
   ],
   "sim": {
    "type": "guess",
    "title": "Live show: guess the number"
   },
   "words": [
    {
     "word": "Error message",
     "means": "Python tells you where and what",
     "img": "s18-1.png"
    },
    {
     "word": "try / except",
     "means": "A plan B when something goes wrong",
     "img": "s18-2.png"
    },
    {
     "word": "Module (import)",
     "means": "A toolbox that somebody made",
     "img": "s18-3.png"
    },
    {
     "word": "Random",
     "means": "A number nobody can guess",
     "img": "s18-4.png"
    }
   ]
  }
 ],
 "next": {
  "n": 19,
  "title": "Lists",
  "url": "../04-data-structures/index.html"
 }
};
