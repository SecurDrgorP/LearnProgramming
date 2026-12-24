window.BLOCK = {
 "number": 9,
 "name": "Frameworks",
 "icon": "🏗️",
 "folder": "09-frameworks",
 "color": "#a13d8e",
 "pdf": "Block-09-frameworks.pdf",
 "can": "Build a small web app and share it on GitHub.",
 "why": "A language gives bricks. A framework gives a house already started.",
 "sessions": [
  {
   "n": 41,
   "title": "Git and GitHub",
   "icon": "📸",
   "picture": "Save points in a game: you can always go back.",
   "teach": [
    "Commit = a photo of your project",
    "Push = send it to GitHub",
    "Never publish passwords"
   ],
   "lang": "Terminal",
   "example": "git init\ngit add .\ngit commit -m \"My portfolio\"\ngit branch -M main\ngit remote add origin ADDRESS\ngit push -u origin main",
   "output": "",
   "practise": "Put your portfolio on GitHub.",
   "more": "Change one line and make a second commit.",
   "ask": "What does the & sign give in C++?",
   "extra": "Publish the portfolio with GitHub Pages.",
   "mistake": "Forgetting git add before git commit.",
   "quiz": [
    [
     "What is a commit?",
     [
      "A photo of your project",
      "A password",
      "A web page"
     ]
    ],
    [
     "What must never go on GitHub?",
     [
      "Passwords",
      "HTML",
      "Images"
     ]
    ]
   ],
   "sim": {
    "type": "git",
    "title": "Live show: take photos of your work"
   },
   "words": [
    {
     "word": "Git",
     "means": "Save points for your project",
     "img": "s41-1.png"
    },
    {
     "word": "Commit",
     "means": "A photo of the project, with a message",
     "img": "s41-2.png"
    },
    {
     "word": "Repository",
     "means": "The project folder and its history",
     "img": "s41-3.png"
    },
    {
     "word": "Push",
     "means": "Send it to GitHub",
     "img": "s41-4.png"
    }
   ]
  },
  {
   "n": 42,
   "title": "Flask: a website in Python",
   "icon": "🌶️",
   "picture": "A waiter: each request goes to the right table.",
   "teach": [
    "A framework does the common work for you",
    "Route: address → function",
    "Templates keep HTML apart from Python"
   ],
   "lang": "Python",
   "example": "from flask import Flask\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"<h1>Welcome</h1>\"\n\n@app.route(\"/about\")\ndef about():\n    return \"<p>About us</p>\"",
   "output": "http://127.0.0.1:5000/  shows  Welcome\nhttp://127.0.0.1:5000/about  shows  About us",
   "practise": "Build a two-page website that runs on your computer (python -m flask run).",
   "more": "Add a third page, “Contact”.",
   "ask": "What is a commit?",
   "extra": "Use a template with a variable: Hello, name.",
   "mistake": "The file must be named app.py, or tell Flask its name.",
   "quiz": [
    [
     "What does a route do?",
     [
      "It links an address to a function",
      "It draws the page",
      "It saves data"
     ]
    ],
    [
     "No route matches. What does the visitor see?",
     [
      "404",
      "200",
      "Hello"
     ]
    ]
   ],
   "sim": {
    "type": "router",
    "title": "Live show: which function answers?"
   },
   "words": [
    {
     "word": "Framework",
     "means": "A house already started",
     "img": "s42-1.png"
    },
    {
     "word": "Route",
     "means": "An address linked to a function",
     "img": "s42-2.png"
    },
    {
     "word": "Request and response",
     "means": "You ask, the server answers",
     "img": "s42-3.png"
    },
    {
     "word": "Template",
     "means": "A page with holes to fill",
     "img": "s42-4.png"
    },
    {
     "word": "404",
     "means": "Page not found",
     "img": "s42-5.png"
    }
   ],
   "note": "First, in the terminal: python -m pip install flask"
  },
  {
   "n": 43,
   "title": "Flask and data",
   "icon": "📖",
   "picture": "A guest book at a hotel: visitors write, and everybody can read.",
   "teach": [
    "A form sends data to a route",
    "SQLite is a small database in one file",
    "Use ? for values, never glue text into SQL"
   ],
   "lang": "Python",
   "example": "db = sqlite3.connect(\"guests.db\")\ndb.execute(\n  \"CREATE TABLE IF NOT EXISTS msg(txt)\")\ndb.execute(\n  \"INSERT INTO msg VALUES (?)\", (text,))\ndb.commit()\nrows = db.execute(\n  \"SELECT txt FROM msg\").fetchall()",
   "output": "rows holds every message, for example  [(\"Hello from Sara\",)]",
   "practise": "Build the guest book: write a message, see all messages.",
   "more": "Add the name and the date to each message.",
   "ask": "What does a route do?",
   "extra": "Add a delete button.",
   "mistake": "Forgetting commit(): the message disappears.",
   "quiz": [
    [
     "What does commit() do in a database?",
     [
      "It saves the change",
      "It opens the page",
      "It deletes everything"
     ]
    ],
    [
     "Why write ? in SQL?",
     [
      "To keep strange input safe",
      "To ask a question",
      "To go faster"
     ]
    ]
   ],
   "sim": {
    "type": "guestbook",
    "title": "Live show: do not forget commit()"
   },
   "words": [
    {
     "word": "Database",
     "means": "Tables that keep data",
     "img": "s43-1.png"
    },
    {
     "word": "SQL",
     "means": "The language of databases",
     "img": "s43-2.png"
    },
    {
     "word": "INSERT",
     "means": "Add a row",
     "img": "s43-3.png"
    },
    {
     "word": "commit( )",
     "means": "Save it for good",
     "img": "s43-4.png"
    }
   ],
   "note": "The example needs “import sqlite3” at the top. The variable text comes from the form."
  },
  {
   "n": 44,
   "title": "Tour of other frameworks",
   "icon": "🗺️",
   "picture": "You know one city. Now look at the map of the country.",
   "teach": [
    "React: interfaces in JavaScript",
    "Spring Boot: large services in Java",
    "Qt: desktop programs in C++"
   ],
   "lang": "Which one for what?",
   "example": "interactive web pages -> React\ncompany services      -> Spring Boot\ndesktop software      -> Qt\nsmall sites, learning -> Flask",
   "output": "",
   "practise": "Choose one framework and open its official site. Write three things: its language, what it is for, who uses it.",
   "more": "Choose your final project idea. Write 5 lines.",
   "ask": "Why do we use ? in SQL?",
   "extra": "Find a well-known app made with one of them.",
   "mistake": "Trying to learn all of them. One is enough to start.",
   "quiz": [
    [
     "React is mainly for…",
     [
      "web interfaces",
      "printers",
      "Java servers"
     ]
    ],
    [
     "What is a framework?",
     [
      "A house already started",
      "A new computer",
      "A language"
     ]
    ]
   ],
   "sim": {
    "type": "sort",
    "title": "Live show: choose the right tool",
    "bins": [
     "React",
     "Spring Boot",
     "Qt",
     "Flask"
    ],
    "items": [
     [
      "An interactive web interface, in JavaScript",
      0
     ],
     [
      "A large bank service, in Java",
      1
     ],
     [
      "A program with windows for a PC, in C++",
      2
     ],
     [
      "A small website, in Python",
      3
     ],
     [
      "A live chat screen in the browser",
      0
     ],
     [
      "A small guest book for a hotel",
      3
     ]
    ]
   },
   "words": [
    {
     "word": "React",
     "means": "Web interfaces, in JavaScript",
     "img": "s44-1.png"
    },
    {
     "word": "Spring Boot",
     "means": "Large services, in Java",
     "img": "s44-2.png"
    },
    {
     "word": "Qt",
     "means": "Desktop programs, in C++",
     "img": "s44-3.png"
    }
   ]
  }
 ],
 "next": {
  "n": 45,
  "title": "What is an AI agent?",
  "url": "../10-ai-agents/index.html"
 }
};
