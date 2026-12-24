window.BLOCK = {
 "number": 2,
 "name": "Algorithms",
 "icon": "🧭",
 "folder": "02-algorithms",
 "color": "#7a4fd0",
 "pdf": "Block-02-algorithms.pdf",
 "can": "Solve a problem in clear steps, on paper, before touching code.",
 "why": "Thinking first. Every language uses these same ideas.",
 "sessions": [
  {
   "n": 7,
   "title": "What is an algorithm?",
   "icon": "🍵",
   "picture": "A recipe: clear steps, in the right order, with an end.",
   "teach": [
    "An algorithm is a list of exact steps",
    "Order matters",
    "A computer never guesses what you meant"
   ],
   "lang": "Make tea",
   "example": "1. Fill the kettle with water\n2. Switch it on\n3. Wait until it boils\n4. Put the tea in the cup\n5. Pour the water\n6. Wait 3 minutes",
   "output": "",
   "practise": "Write exact orders for a robot that makes a sandwich. Then obey your own words literally: where does it go wrong?",
   "more": "Write the steps to brush your teeth for a robot.",
   "ask": "Which program did you write last? What did each line do?",
   "extra": "Write the steps to fold a paper plane, then follow only your own words.",
   "mistake": "Steps that are too vague, such as “prepare the tea”.",
   "quiz": [
    [
     "What is an algorithm?",
     [
      "Exact steps in the right order",
      "A fast computer",
      "A programming language"
     ]
    ],
    [
     "A step is missing. What does a computer do?",
     [
      "It does not guess: the result is wrong or it stops",
      "It adds the step for you",
      "It asks a friend"
     ]
    ]
   ],
   "sim": {
    "type": "order",
    "title": "Live show: the robot makes tea",
    "start": "The robot does exactly what you say, nothing more.",
    "steps": [
     "Fill the kettle with water",
     "Switch the kettle on",
     "Wait until it boils",
     "Put the tea in the cup",
     "Pour the water into the cup",
     "Wait 3 minutes"
    ],
    "fail": [
     "The kettle was needed earlier.",
     "An empty kettle is dangerous, or it is already late to switch it on.",
     "It waits for a kettle that is not ready for this step.",
     "It is not the moment for the tea yet.",
     "The water or the cup is not ready. What a mess!",
     "It waits, but there is no tea to wait for."
    ],
    "win": "Perfect! The tea is ready. Clear steps, right order, and an end."
   },
   "words": [
    {
     "word": "Algorithm",
     "means": "Exact steps in the right order",
     "img": "s07-1.png"
    },
    {
     "word": "Step",
     "means": "One small, clear order",
     "img": "s07-2.png"
    },
    {
     "word": "Order",
     "means": "What comes first, what comes next",
     "img": "s07-3.png"
    }
   ]
  },
  {
   "n": 8,
   "title": "Flowcharts and pseudocode",
   "icon": "🔀",
   "picture": "A road map: follow the arrows, and choose at each crossroads.",
   "teach": [
    "Oval = start or end",
    "Rectangle = action, diamond = question",
    "Pseudocode = simple words in lines"
   ],
   "lang": "Pseudocode",
   "example": "START\n  look at the sky\n  IF it rains\n    take an umbrella\n  ELSE\n    take sunglasses\n  go out\nEND",
   "output": "",
   "practise": "Draw your morning routine with at least two questions.",
   "more": "Draw how you decide what to eat.",
   "ask": "What must every algorithm have?",
   "extra": "Draw the flowchart of a cash machine.",
   "mistake": "A diamond with only one exit.",
   "quiz": [
    [
     "Which shape is a question?",
     [
      "A diamond",
      "An oval",
      "A rectangle"
     ]
    ],
    [
     "How many exits does a yes or no question have?",
     [
      "Two",
      "One",
      "None"
     ]
    ]
   ],
   "sim": {
    "type": "flowchart",
    "title": "Live show: walk through the chart"
   },
   "words": [
    {
     "word": "Flowchart",
     "means": "A drawing of the steps",
     "img": "s08-1.png"
    },
    {
     "word": "Start and end",
     "means": "An oval",
     "img": "s08-2.png"
    },
    {
     "word": "Action",
     "means": "A rectangle: do something",
     "img": "s08-3.png"
    },
    {
     "word": "Decision",
     "means": "A diamond: a question with two exits",
     "img": "s08-4.png"
    },
    {
     "word": "Pseudocode",
     "means": "The steps in simple words",
     "img": "s08-5.png"
    }
   ]
  },
  {
   "n": 9,
   "title": "Variables, input and output",
   "icon": "📦",
   "picture": "A labelled box: the label stays, the thing inside can change.",
   "teach": [
    "A variable has a name and a value",
    "A new value replaces the old one",
    "Input fills the box, output shows it"
   ],
   "lang": "Area of a rectangle",
   "example": "READ length\nREAD width\narea = length * width\nSHOW area\n\nlength 5, width 3 -> 15",
   "output": "15",
   "practise": "Do it with real boxes and paper, then write the area and the perimeter.",
   "more": "Write pseudocode: how many days have you lived?",
   "ask": "Which shape means “question”?",
   "extra": "Swap the content of two boxes. You need a third box.",
   "mistake": "Reading = as “is equal to”. Here it means “put into”.",
   "quiz": [
    [
     "x = 5, then x = 8. What is in x?",
     [
      "8",
      "5",
      "13"
     ]
    ],
    [
     "What does = mean here: area = 5 * 3?",
     [
      "Put the result into area",
      "Ask if they are equal",
      "Show the area"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: boxes in memory",
    "make": "area",
    "inputs": [
     [
      "length",
      5,
      0,
      1000
     ],
     [
      "width",
      3,
      0,
      1000
     ]
    ]
   },
   "words": [
    {
     "word": "Variable",
     "means": "A box with a name and a value",
     "img": "s09-1.png"
    },
    {
     "word": "Value",
     "means": "The thing inside the box",
     "img": "s09-2.png"
    },
    {
     "word": "Assign ( = )",
     "means": "Put a value into the box",
     "img": "s09-3.png"
    },
    {
     "word": "Input and output",
     "means": "Fill the box, then show it",
     "img": "s09-4.png"
    }
   ]
  },
  {
   "n": 10,
   "title": "Conditions",
   "icon": "🚦",
   "picture": "A traffic light: what you do depends on what you see.",
   "teach": [
    "IF, ELSE IF, ELSE",
    "Compare: greater, smaller, equal",
    "Join with AND and OR"
   ],
   "lang": "Largest of three",
   "example": "READ a, b, c\nlargest = a\nIF b > largest\n  largest = b\nIF c > largest\n  largest = c\nSHOW largest",
   "output": "With 7, 12, 9 the screen shows 12.",
   "practise": "Pass or fail from a mark, then the largest of three numbers.",
   "more": "Write the rules for the price of a bus ticket.",
   "ask": "What is a variable?",
   "extra": "Is this year a leap year?",
   "mistake": "Forgetting the case “equal”: is 10 a pass?",
   "quiz": [
    [
     "The rule is mark >= 10. Is 10 a pass?",
     [
      "Yes",
      "No",
      "Only on Mondays"
     ]
    ],
    [
     "A AND B is true when…",
     [
      "both are true",
      "one is true",
      "both are false"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: which way?",
    "make": "largest",
    "inputs": [
     [
      "a",
      7,
      -999,
      999
     ],
     [
      "b",
      12,
      -999,
      999
     ],
     [
      "c",
      9,
      -999,
      999
     ]
    ]
   },
   "words": [
    {
     "word": "Condition",
     "means": "A question: true or false",
     "img": "s10-1.png"
    },
    {
     "word": "IF",
     "means": "Do this only when it is true",
     "img": "s10-2.png"
    },
    {
     "word": "ELSE",
     "means": "Do this when it is not true",
     "img": "s10-3.png"
    },
    {
     "word": "AND",
     "means": "Both must be true",
     "img": "s10-4.png"
    },
    {
     "word": "OR",
     "means": "One is enough",
     "img": "s10-5.png"
    }
   ]
  },
  {
   "n": 11,
   "title": "Loops",
   "icon": "🔁",
   "picture": "Climbing stairs: repeat “one step” until you are at the top.",
   "teach": [
    "Repeat a known number of times",
    "Repeat until something happens",
    "Every loop needs a way to stop"
   ],
   "lang": "Sum from 1 to 100",
   "example": "total = 0\nFOR n FROM 1 TO 100\n  total = total + n\nSHOW total\n\nresult: 5050",
   "output": "5050",
   "practise": "Trace the loop on paper for 1 to 5, then play guess-the-number.",
   "more": "Write pseudocode for the 7 times table.",
   "ask": "When do we use ELSE?",
   "extra": "Find 5050 without a loop: 100 x 101 / 2.",
   "mistake": "An endless loop: nothing changes inside it.",
   "quiz": [
    [
     "What makes a loop endless?",
     [
      "Nothing changes to stop it",
      "It counts to 100",
      "It has two lines"
     ]
    ],
    [
     "1 + 2 + 3 + 4 = ?",
     [
      "10",
      "4",
      "1234"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: the loop turns",
    "make": "sum",
    "inputs": [
     [
      "Stop at n =",
      5,
      1,
      20
     ]
    ]
   },
   "words": [
    {
     "word": "Loop",
     "means": "Do it again and again",
     "img": "s11-1.png"
    },
    {
     "word": "Counter",
     "means": "The number that goes up",
     "img": "s11-2.png"
    },
    {
     "word": "Total",
     "means": "A box that grows",
     "img": "s11-3.png"
    },
    {
     "word": "Stop condition",
     "means": "What ends the loop",
     "img": "s11-4.png"
    },
    {
     "word": "Endless loop",
     "means": "A loop that never stops",
     "img": "s11-5.png"
    }
   ]
  },
  {
   "n": 12,
   "title": "Problem solving and checkpoint 1",
   "icon": "🧩",
   "picture": "You eat a big pizza one slice at a time.",
   "teach": [
    "Read, find input and output, cut into small steps",
    "Test your steps with an easy example",
    "Checkpoint 1: look back at sessions 7 to 11"
   ],
   "lang": "The method",
   "example": "1. What do I have?\n2. What do I want?\n3. What are the small steps?\n4. Try it with real numbers\n5. Repair and try again",
   "output": "",
   "practise": "Solve one problem with the method. Then answer the quizzes of sessions 7 to 11 again, from memory.",
   "more": "Rest. Check that Python still runs on your computer.",
   "ask": "Name one loop from your daily life.",
   "extra": "Bonus question: find the second largest of three numbers.",
   "mistake": "Starting to write before understanding the question.",
   "quiz": [
    [
     "What do you do first?",
     [
      "Read and understand the question",
      "Write code",
      "Ask for the answer"
     ]
    ],
    [
     "How do you test your steps?",
     [
      "With a small, easy example",
      "With luck",
      "You do not"
     ]
    ]
   ],
   "sim": {
    "type": "order",
    "title": "Live show: solve a problem in order",
    "start": "Problem: find the average of 3 marks. Put the method in order.",
    "steps": [
     "Read the question twice",
     "Write what I have: 3 marks",
     "Write what I want: the average",
     "Write the small steps: add, then divide by 3",
     "Test with 10, 12, 14: the answer must be 12",
     "Repair and test again"
    ],
    "fail": [
     "Always read first.",
     "First read, then note what you have.",
     "What you have comes before what you want.",
     "You cannot write steps before you know the goal.",
     "There is nothing to test yet.",
     "Test before you repair."
    ],
    "win": "Well done. This method works for every problem in this course."
   },
   "words": [
    {
     "word": "Problem",
     "means": "What do I have? What do I want?",
     "img": "s12-1.png"
    },
    {
     "word": "Break it down",
     "means": "Cut a big problem into small ones",
     "img": "s12-2.png"
    },
    {
     "word": "Test case",
     "means": "An easy example to check the steps",
     "img": "s12-3.png"
    }
   ]
  }
 ],
 "next": {
  "n": 13,
  "title": "First programs",
  "url": "../03-python-basics/index.html"
 }
};
