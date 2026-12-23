window.BLOCK = {
 "number": 11,
 "name": "Revision and final project",
 "icon": "🎓",
 "folder": "11-revision-and-project",
 "color": "#925312",
 "pdf": "Block-11-revision-and-project.pdf",
 "can": "Present a project that they can explain line by line.",
 "why": "Time to repair, finish and be proud.",
 "sessions": [
  {
   "n": 49,
   "title": "Revision 1: thinking and Python",
   "icon": "🔄",
   "picture": "Tie your shoes again before the race.",
   "teach": [
    "Algorithms, conditions, loops",
    "Functions and lists",
    "Students choose the hard topics"
   ],
   "lang": "Python",
   "example": "words = [\"sun\", \"sea\", \"sand\"]\n\nfor w in words:\n    if len(w) == 3:\n        print(w.upper())\n\n# What does it print? Why?",
   "output": "SUN\nSEA",
   "practise": "Stations: each table repairs one topic. Change table every 15 minutes.",
   "homework": "Redo one exercise that was hard.",
   "ask": "Which session was the hardest for you?",
   "extra": "Strong students lead a table.",
   "mistake": "Repeating the lecture. Let students practise.",
   "quiz": [
    [
     "What does \"sun\".upper() give?",
     [
      "\"SUN\"",
      "\"Sun\"",
      "3"
     ]
    ],
    [
     "len(\"sand\") is…",
     [
      "4",
      "3",
      "5"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: predict, then check",
    "code": [
     "words = [\"sun\", \"sea\", \"sand\"]",
     "",
     "for w in words:",
     "    if len(w) == 3:",
     "        print(w.upper())",
     "",
     "# What does it print? Why?"
    ],
    "steps": [
     {
      "l": 0,
      "v": {
       "words": "['sun', 'sea', 'sand']"
      },
      "o": ""
     },
     {
      "l": 2,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sun'"
      },
      "o": ""
     },
     {
      "l": 3,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sun'"
      },
      "o": ""
     },
     {
      "l": 4,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sun'"
      },
      "o": "SUN"
     },
     {
      "l": 2,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sea'"
      },
      "o": "SUN"
     },
     {
      "l": 3,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sea'"
      },
      "o": "SUN"
     },
     {
      "l": 4,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sea'"
      },
      "o": "SUN\nSEA"
     },
     {
      "l": 2,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sand'"
      },
      "o": "SUN\nSEA"
     },
     {
      "l": 3,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sand'"
      },
      "o": "SUN\nSEA"
     },
     {
      "l": 2,
      "v": {
       "words": "['sun', 'sea', 'sand']",
       "w": "'sand'"
      },
      "o": "SUN\nSEA"
     }
    ]
   },
   "words": [
    {
     "word": "Trace",
     "means": "Follow the code line by line",
     "img": "s49-1.png"
    },
    {
     "word": "Predict",
     "means": "Say the result before you run",
     "img": "s49-2.png"
    }
   ]
  },
  {
   "n": 50,
   "title": "Revision 2: web, Java, C++",
   "icon": "🔄",
   "picture": "The same song played on four instruments.",
   "teach": [
    "One loop in four languages",
    "HTML, CSS and JavaScript: who does what",
    "Repair broken programs"
   ],
   "lang": "The same loop",
   "example": "Python  for i in range(3):\n            print(i)\nJS      for (let i=0; i<3; i++)\n            console.log(i);\nJava    for (int i=0; i<3; i++)\n            System.out.println(i);\nC++     for (int i=0; i<3; i++)\n            cout << i << endl;",
   "output": "",
   "practise": "Bug hunt in teams: one broken program in each language.",
   "homework": "Prepare a list of what is missing in your project.",
   "ask": "What does upper() do?",
   "extra": "Translate a small Python program into Java.",
   "mistake": "Asking for perfect memory. Reading and looking up is fine.",
   "quiz": [
    [
     "Who styles the page?",
     [
      "CSS",
      "HTML",
      "Java"
     ]
    ],
    [
     "Which languages here use { } for blocks?",
     [
      "JavaScript, Java and C++",
      "Python",
      "All four"
     ]
    ]
   ],
   "sim": {
    "type": "compare",
    "title": "Live show: one loop, four languages"
   },
   "words": [
    {
     "word": "HTML, CSS, JavaScript",
     "means": "Three jobs in one page",
     "img": "s50-1.png"
    },
    {
     "word": "Syntax",
     "means": "The spelling rules of a language",
     "img": "s50-2.png"
    }
   ]
  },
  {
   "n": 51,
   "title": "Finish the final projects",
   "icon": "🛠️",
   "picture": "Check the car before the long trip.",
   "teach": [
    "Repair first, no new features",
    "Test with a friend",
    "Prepare 5 minutes of talk"
   ],
   "lang": "Final check",
   "example": "[ ] It starts without errors\n[ ] Another person can use it\n[ ] Wrong input does not break it\n[ ] It is saved (Git or USB)\n[ ] I can explain every part",
   "output": "",
   "practise": "Work on your project, then rehearse with a partner.",
   "homework": "Rehearse at home with a watch: 5 minutes.",
   "ask": "What is still missing in your project?",
   "extra": "Record a short demo video as a backup.",
   "mistake": "Adding a big feature on the last day.",
   "quiz": [
    [
     "On the last day you…",
     [
      "repair and test",
      "add a big feature",
      "change language"
     ]
    ],
    [
     "Who should test your app?",
     [
      "Another person",
      "Only you",
      "Nobody"
     ]
    ]
   ],
   "sim": {
    "type": "board",
    "title": "Live show: your project board",
    "cards": [
     "It starts without errors",
     "A friend can use it",
     "Wrong input is safe",
     "I can explain the code"
    ]
   },
   "words": [
    {
     "word": "Debug",
     "means": "Find and repair the mistake",
     "img": "s51-1.png"
    },
    {
     "word": "User test",
     "means": "Another person tries your app",
     "img": "s51-2.png"
    },
    {
     "word": "Backup",
     "means": "A second copy in another place",
     "img": "s51-3.png"
    }
   ]
  },
  {
   "n": 52,
   "title": "Final presentations",
   "icon": "🎓",
   "picture": "Opening night: show what you built.",
   "teach": [
    "5 minutes for each student",
    "Show, explain one piece of code, say what was hard",
    "Certificates and next steps"
   ],
   "lang": "Your 5 minutes",
   "example": "1 min  the problem and who it is for\n2 min  live demonstration\n1 min  one piece of code, explained\n1 min  what was hard, what is next",
   "output": "",
   "practise": "Present, answer one question, and applaud everyone.",
   "homework": "Choose one thing to build next month.",
   "ask": "Who wants to start?",
   "extra": "Ask a good question to another student.",
   "mistake": "Letting the first speakers use too much time.",
   "quiz": [
    [
     "How long is your talk?",
     [
      "5 minutes",
      "30 minutes",
      "1 hour"
     ]
    ],
    [
     "What do you show first?",
     [
      "The problem and who it is for",
      "All the code",
      "The bugs"
     ]
    ]
   ],
   "sim": {
    "type": "talk",
    "title": "Live show: 5 minutes on stage"
   },
   "words": [
    {
     "word": "Demo",
     "means": "Show it working",
     "img": "s52-1.png"
    },
    {
     "word": "Audience",
     "means": "The people who listen",
     "img": "s52-2.png"
    },
    {
     "word": "Feedback",
     "means": "What was good, what can be better",
     "img": "s52-3.png"
    }
   ],
   "note": "With 5 minutes each, 2 hours is enough for about 18 students. With more, use session 51 too."
  }
 ]
};
