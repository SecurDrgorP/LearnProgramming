window.BLOCK = {
 "number": 4,
 "name": "Data structures",
 "icon": "🗂️",
 "folder": "04-data-structures",
 "color": "#0b7a8a",
 "pdf": "Block-04-data-structures.pdf",
 "can": "Organise, search and sort data, and save it in a file.",
 "why": "Programs become useful when they remember many things.",
 "sessions": [
  {
   "n": 19,
   "title": "Lists",
   "icon": "🛒",
   "picture": "A shopping list: things in order, and you can add or cross out.",
   "teach": [
    "Create a list, the first index is 0",
    "append, remove, len",
    "Loop over a list"
   ],
   "lang": "Python",
   "example": "shop = [\"bread\", \"milk\"]\nshop.append(\"eggs\")\nshop.remove(\"milk\")\nprint(shop[0], len(shop))\nfor item in shop:\n    print(\"-\", item)",
   "output": "bread 2\n- bread\n- eggs",
   "practise": "Build a shopping list with a menu: add, remove, show.",
   "homework": "Compute the average of a list of marks.",
   "ask": "How do we repeat something in Python?",
   "extra": "Show the longest word in a list.",
   "mistake": "Thinking that the first item has index 1.",
   "quiz": [
    [
     "a = [\"x\", \"y\", \"z\"]. What is a[0]?",
     [
      "\"x\"",
      "\"y\"",
      "An error"
     ]
    ],
    [
     "What does append do?",
     [
      "It adds at the end",
      "It removes the first",
      "It sorts"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: the list changes",
    "code": [
     "shop = [\"bread\", \"milk\"]",
     "shop.append(\"eggs\")",
     "shop.remove(\"milk\")",
     "print(shop[0], len(shop))",
     "for item in shop:",
     "    print(\"-\", item)"
    ],
    "steps": [
     {
      "l": 0,
      "v": {
       "shop": "['bread', 'milk']"
      },
      "o": ""
     },
     {
      "l": 1,
      "v": {
       "shop": "['bread', 'milk', 'eggs']"
      },
      "o": ""
     },
     {
      "l": 2,
      "v": {
       "shop": "['bread', 'eggs']"
      },
      "o": ""
     },
     {
      "l": 3,
      "v": {
       "shop": "['bread', 'eggs']"
      },
      "o": "bread 2"
     },
     {
      "l": 4,
      "v": {
       "shop": "['bread', 'eggs']",
       "item": "'bread'"
      },
      "o": "bread 2"
     },
     {
      "l": 5,
      "v": {
       "shop": "['bread', 'eggs']",
       "item": "'bread'"
      },
      "o": "bread 2\n- bread"
     },
     {
      "l": 4,
      "v": {
       "shop": "['bread', 'eggs']",
       "item": "'eggs'"
      },
      "o": "bread 2\n- bread"
     },
     {
      "l": 5,
      "v": {
       "shop": "['bread', 'eggs']",
       "item": "'eggs'"
      },
      "o": "bread 2\n- bread\n- eggs"
     },
     {
      "l": 4,
      "v": {
       "shop": "['bread', 'eggs']",
       "item": "'eggs'"
      },
      "o": "bread 2\n- bread\n- eggs"
     }
    ]
   },
   "words": [
    {
     "word": "List",
     "means": "Many values in one line, in order",
     "img": "s19-1.png"
    },
    {
     "word": "Index",
     "means": "The place number. It starts at 0",
     "img": "s19-2.png"
    },
    {
     "word": "append",
     "means": "Add at the end",
     "img": "s19-3.png"
    },
    {
     "word": "remove",
     "means": "Take one out",
     "img": "s19-4.png"
    },
    {
     "word": "len",
     "means": "How many items",
     "img": "s19-5.png"
    }
   ]
  },
  {
   "n": 20,
   "title": "Dictionaries, tuples, sets",
   "icon": "📒",
   "picture": "A phone book: you look up a name and find a number.",
   "teach": [
    "Dictionary: key and value",
    "Tuple: a group that does not change",
    "Set: no duplicates"
   ],
   "lang": "Python",
   "example": "phones = {\"Sara\": \"0611\"}\nphones[\"Adam\"] = \"0622\"\nprint(phones[\"Sara\"])\nprint(phones.get(\"Zoe\", \"unknown\"))\n\nprint(len({\"red\", \"blue\", \"red\"}))",
   "output": "0611\nunknown\n2",
   "practise": "Build a phone book: add, find, delete.",
   "homework": "Count how many times each letter is in a word.",
   "ask": "What is the index of the first item?",
   "extra": "Make a small French–English translator.",
   "mistake": "Asking for a key that is not there. Use get.",
   "quiz": [
    [
     "How do you find a value in a dictionary?",
     [
      "With its key",
      "With its colour",
      "With its age"
     ]
    ],
    [
     "How many items are in {1, 1, 2}?",
     [
      "2",
      "3",
      "4"
     ]
    ]
   ],
   "sim": {
    "type": "trace",
    "title": "Live show: look up a name",
    "code": [
     "phones = {\"Sara\": \"0611\"}",
     "phones[\"Adam\"] = \"0622\"",
     "print(phones[\"Sara\"])",
     "print(phones.get(\"Zoe\", \"unknown\"))",
     "",
     "print(len({\"red\", \"blue\", \"red\"}))"
    ],
    "steps": [
     {
      "l": 0,
      "v": {
       "phones": "{'Sara': '0611'}"
      },
      "o": ""
     },
     {
      "l": 1,
      "v": {
       "phones": "{'Sara': '0611', 'Adam': '0622'}"
      },
      "o": ""
     },
     {
      "l": 2,
      "v": {
       "phones": "{'Sara': '0611', 'Adam': '0622'}"
      },
      "o": "0611"
     },
     {
      "l": 3,
      "v": {
       "phones": "{'Sara': '0611', 'Adam': '0622'}"
      },
      "o": "0611\nunknown"
     },
     {
      "l": 5,
      "v": {
       "phones": "{'Sara': '0611', 'Adam': '0622'}"
      },
      "o": "0611\nunknown\n2"
     }
    ]
   },
   "words": [
    {
     "word": "Dictionary",
     "means": "Look up a key, find a value",
     "img": "s20-1.png"
    },
    {
     "word": "Key",
     "means": "The word you look for",
     "img": "s20-2.png"
    },
    {
     "word": "Tuple",
     "means": "A group that does not change",
     "img": "s20-3.png"
    },
    {
     "word": "Set",
     "means": "No duplicates",
     "img": "s20-4.png"
    }
   ]
  },
  {
   "n": 21,
   "title": "Stacks and queues",
   "icon": "🍽️",
   "picture": "A pile of plates, and a line of people at a shop.",
   "teach": [
    "Stack: last in, first out",
    "Queue: first in, first out",
    "Where we meet them: undo button, printer line"
   ],
   "lang": "Python",
   "example": "stack = [\"a\", \"b\", \"c\"]\nprint(stack.pop())       # c\n\nfrom collections import deque\nline = deque([\"Ali\", \"Mia\"])\nline.append(\"Tom\")\nprint(line.popleft())    # Ali",
   "output": "c\nAli",
   "practise": "Act both out with books and people, then code undo and a ticket line.",
   "homework": "Reverse a word with a stack.",
   "ask": "When do we use a dictionary?",
   "extra": "Check that the brackets in (a + (b)) are balanced.",
   "mistake": "Taking from the wrong end.",
   "quiz": [
    [
     "The undo button is a…",
     [
      "stack",
      "queue",
      "set"
     ]
    ],
    [
     "Who leaves a queue first?",
     [
      "The first who came",
      "The last who came",
      "Nobody knows"
     ]
    ]
   ],
   "sim": {
    "type": "stackqueue",
    "title": "Live show: plates and a waiting line"
   },
   "words": [
    {
     "word": "Stack",
     "means": "Last in, first out",
     "img": "s21-1.png"
    },
    {
     "word": "Queue",
     "means": "First in, first out",
     "img": "s21-2.png"
    },
    {
     "word": "push and pop",
     "means": "Put on top, take from the top",
     "img": "s21-3.png"
    }
   ]
  },
  {
   "n": 22,
   "title": "Searching",
   "icon": "🔍",
   "picture": "A dictionary book: open the middle, then throw away half.",
   "teach": [
    "Linear search: look at each one",
    "Binary search: only in sorted data",
    "1,000 items: up to 1,000 looks, or about 10"
   ],
   "lang": "Python",
   "example": "def find(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target: return mid\n        if items[mid] < target: low = mid + 1\n        else: high = mid - 1\n    return -1",
   "output": "find([1, 3, 5, 7, 9, 11], 7)  gives  3\nfind([1, 3, 5, 7, 9, 11], 4)  gives  -1  (not there)",
   "practise": "Find a number with 16 sorted cards, count the looks, then code it.",
   "homework": "Play “guess 1 to 100” in at most 7 tries.",
   "ask": "Stack or queue: a line at the bank?",
   "extra": "Count the steps of both searches and compare.",
   "mistake": "Using binary search on data that is not sorted.",
   "quiz": [
    [
     "Binary search needs…",
     [
      "sorted data",
      "a fast computer",
      "exactly 10 items"
     ]
    ],
    [
     "About how many looks for 1,000 sorted items?",
     [
      "10",
      "500",
      "1,000"
     ]
    ]
   ],
   "sim": {
    "type": "search",
    "title": "Live show: open the right card"
   },
   "words": [
    {
     "word": "Linear search",
     "means": "Look at each one, from the start",
     "img": "s22-1.png"
    },
    {
     "word": "Binary search",
     "means": "Open the middle, drop one half",
     "img": "s22-2.png"
    },
    {
     "word": "Sorted",
     "means": "In order, small to big",
     "img": "s22-3.png"
    }
   ]
  },
  {
   "n": 23,
   "title": "Sorting and speed",
   "icon": "📊",
   "picture": "Students line up by height, swapping two neighbours at a time.",
   "teach": [
    "Bubble sort: compare two neighbours, swap",
    "Why some methods are slower",
    "In real life: sorted()"
   ],
   "lang": "Python",
   "example": "def bubble(a):\n    for end in range(len(a) - 1, 0, -1):\n        for i in range(end):\n            if a[i] > a[i + 1]:\n                a[i], a[i+1] = a[i+1], a[i]\n    return a\nprint(bubble([5, 2, 9, 1]))",
   "output": "[1, 2, 5, 9]",
   "practise": "Sort yourselves by height, count the swaps, then code bubble sort.",
   "homework": "Sort 6 cards by hand and write each step.",
   "ask": "What does binary search need?",
   "extra": "Time bubble sort and sorted() with 5,000 numbers.",
   "mistake": "Going past the end of the list.",
   "quiz": [
    [
     "What does bubble sort compare?",
     [
      "Two neighbours",
      "First and last",
      "Random cards"
     ]
    ],
    [
     "In real Python programs, how do you sort?",
     [
      "With sorted()",
      "Always by hand",
      "You cannot"
     ]
    ]
   ],
   "sim": {
    "type": "bubble",
    "title": "Live show: bubble sort"
   },
   "words": [
    {
     "word": "Sorting",
     "means": "Put things in order",
     "img": "s23-1.png"
    },
    {
     "word": "Swap",
     "means": "Two neighbours change places",
     "img": "s23-2.png"
    },
    {
     "word": "Speed",
     "means": "Some methods need fewer steps",
     "img": "s23-3.png"
    }
   ]
  },
  {
   "n": 24,
   "title": "Files, mini project, test 2",
   "icon": "💾",
   "picture": "A notebook: what you write is still there tomorrow.",
   "teach": [
    "Write to a file and read it back",
    "with closes the file for you",
    "45-minute test; one picture each of a tree and a graph"
   ],
   "lang": "Python",
   "example": "with open(\"contacts.txt\", \"a\") as f:\n    f.write(\"Sara,0611\\n\")\n\nwith open(\"contacts.txt\") as f:\n    for line in f:\n        name, phone = line.strip().split(\",\")\n        print(name, \"->\", phone)",
   "output": "Sara -> 0611   (one more line each time you run it)",
   "practise": "Test 2 (45 minutes), then start the contact manager that saves its data.",
   "homework": "Finish the contact manager.",
   "ask": "Which sort did we act out?",
   "extra": "Add a search by the first letter.",
   "mistake": "Opening with \"w\" erases the old file. \"a\" adds.",
   "quiz": [
    [
     "Which mode keeps the old text?",
     [
      "\"a\"",
      "\"w\"",
      "\"r\""
     ]
    ],
    [
     "Why save in a file?",
     [
      "It stays when the program ends",
      "It is prettier",
      "It is faster than RAM"
     ]
    ]
   ],
   "sim": {
    "type": "notebook",
    "title": "Live show: a file that remembers"
   },
   "words": [
    {
     "word": "Write",
     "means": "Put text into a file",
     "img": "s24-1.png"
    },
    {
     "word": "Read",
     "means": "Take text from a file",
     "img": "s24-2.png"
    },
    {
     "word": "Append (\"a\")",
     "means": "Add at the end, keep the rest",
     "img": "s24-3.png"
    },
    {
     "word": "Tree",
     "means": "One root and many branches",
     "img": "s24-4.png"
    },
    {
     "word": "Graph",
     "means": "Points and roads between them",
     "img": "s24-5.png"
    }
   ],
   "test": true,
   "note": "Test day: use the 45 minutes of practice for the test on Python and data structures."
  }
 ],
 "next": {
  "n": 25,
  "title": "HTML structure",
  "url": "../05-html5-and-css/index.html"
 }
};
