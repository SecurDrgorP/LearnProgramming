window.BLOCK = {
 "number": 10,
 "name": "AI agents with OpenCode",
 "icon": "🤖",
 "folder": "10-ai-agents",
 "color": "#4b3fbf",
 "pdf": "Block-10-ai-agents.pdf",
 "can": "Use an AI coding agent and check its work.",
 "why": "Only now: you can judge the agent’s code because you can code.",
 "sessions": [
  {
   "n": 45,
   "title": "What is an AI agent?",
   "icon": "🤖",
   "picture": "A chatbot gives advice. An agent has hands: it opens files and does the work.",
   "teach": [
    "Chatbot versus agent",
    "AI makes mistakes, and sounds sure",
    "Install OpenCode, choose a free model"
   ],
   "lang": "Terminal",
   "example": "cd Programming-Sara/practice\nopencode\n\n/models      choose a free model\n\n> Explain guess.py line by line,\n  for a beginner.\n> Do not change any file.",
   "output": "",
   "practise": "Ask the agent to explain a program that you wrote. Is it right?",
   "homework": "Write 3 things the agent did well and 1 it did badly.",
   "ask": "Which framework is for Python?",
   "extra": "Ask the same question to two models and compare.",
   "mistake": "Giving it passwords or private files. Some free models keep your data.",
   "quiz": [
    [
     "What can an agent do that a simple chatbot cannot?",
     [
      "Open files and run commands",
      "Write text",
      "Answer questions"
     ]
    ],
    [
     "The agent sounds very sure. So it is…",
     [
      "maybe right: check",
      "always right",
      "always wrong"
     ]
    ]
   ],
   "sim": {
    "type": "agent",
    "title": "Live show: an agent at work"
   },
   "words": [
    {
     "word": "AI model",
     "means": "Writes the next words from what it learned",
     "img": "s45-1.png"
    },
    {
     "word": "Chatbot",
     "means": "It only talks",
     "img": "s45-2.png"
    },
    {
     "word": "Agent",
     "means": "It also acts",
     "img": "s45-3.png"
    },
    {
     "word": "Permission",
     "means": "It asks before it acts",
     "img": "s45-4.png"
    }
   ],
   "note": "Before class: free models change often. One week before, run /models in OpenCode, choose a model and read its terms (data use, age limit). Prepare a backup demonstration. On Windows, the OpenCode documentation recommends WSL. Official site: opencode.ai"
  },
  {
   "n": 46,
   "title": "Good requests",
   "icon": "🗣️",
   "picture": "A taxi: say where, not only “drive”.",
   "teach": [
    "Goal, context, limits",
    "Ask for a plan before any change",
    "One small step at a time"
   ],
   "lang": "A good request",
   "example": "Goal:    add a \"clear all\" button\nContext: todo.html, plain JavaScript\nLimits:  no library, change only\n         this file\nFirst show me the plan and wait.",
   "output": "",
   "practise": "Add one feature to your to-do list with the agent.",
   "homework": "Improve a bad request: “make my site better”.",
   "ask": "What can an agent do that a chatbot cannot?",
   "extra": "Let two groups send different requests and compare results.",
   "mistake": "Asking for ten things at once.",
   "quiz": [
    [
     "A good request has…",
     [
      "a goal, context and limits",
      "one word",
      "many jobs at once"
     ]
    ],
    [
     "What do you ask for before changes?",
     [
      "A plan",
      "A joke",
      "A password"
     ]
    ]
   ],
   "sim": {
    "type": "request",
    "title": "Live show: improve the request"
   },
   "words": [
    {
     "word": "Prompt",
     "means": "Your request to the AI",
     "img": "s46-1.png"
    },
    {
     "word": "Context",
     "means": "What the AI must know",
     "img": "s46-2.png"
    },
    {
     "word": "Limits",
     "means": "What it must not touch",
     "img": "s46-3.png"
    },
    {
     "word": "Plan",
     "means": "First show, then do",
     "img": "s46-4.png"
    }
   ]
  },
  {
   "n": 47,
   "title": "Checking the work",
   "icon": "🔎",
   "picture": "You are the chef who tastes the dish before it goes out.",
   "teach": [
    "Read each change",
    "Test normal, empty and strange input",
    "Undo with Git"
   ],
   "lang": "Terminal",
   "example": "git add . ; git commit -m \"Before agent\"\n   ... the agent works ...\ngit diff              what changed?\ngit restore FILE      undo a file\n\nTest: normal, empty, very long, wrong",
   "output": "",
   "practise": "Find and repair a bug that you planted or that the agent left.",
   "homework": "Write your final project plan: 5 features, 3 screens.",
   "ask": "What are the 3 parts of a good request?",
   "extra": "Ask the agent for tests, then check that they are real tests.",
   "mistake": "Accepting code that you cannot explain.",
   "quiz": [
    [
     "Which command shows what changed?",
     [
      "git diff",
      "git push",
      "git init"
     ]
    ],
    [
     "You cannot explain the code. You…",
     [
      "do not accept it",
      "accept it",
      "delete the computer"
     ]
    ]
   ],
   "sim": {
    "type": "review",
    "title": "Live show: find the weak line"
   },
   "words": [
    {
     "word": "Diff",
     "means": "What changed",
     "img": "s47-1.png"
    },
    {
     "word": "Edge case",
     "means": "Strange input that breaks things",
     "img": "s47-2.png"
    },
    {
     "word": "Undo (git restore)",
     "means": "Back to the last photo",
     "img": "s47-3.png"
    }
   ]
  },
  {
   "n": 48,
   "title": "Final project: build",
   "icon": "🏗️",
   "picture": "You are the architect. The agent is a fast worker.",
   "teach": [
    "Plan, build, test, explain",
    "Small steps, one commit for each",
    "You must explain every part"
   ],
   "lang": "Project steps",
   "example": "1. Plan on paper\n2. Create the folder, git init\n3. One feature -> test -> commit\n4. Next feature -> test -> commit\n5. Explain it to a friend",
   "output": "",
   "practise": "Build the first working version of your app.",
   "homework": "Finish one more feature.",
   "ask": "How do you undo a change?",
   "extra": "Ask a friend to break your app.",
   "mistake": "A project that is too big. Cut it in half.",
   "quiz": [
    [
     "What do you do after each small feature?",
     [
      "Test, then commit",
      "Add five more",
      "Nothing"
     ]
    ],
    [
     "The project is too big. You…",
     [
      "cut it in half",
      "work all night",
      "give up"
     ]
    ]
   ],
   "sim": {
    "type": "board",
    "title": "Live show: your project board",
    "cards": [
     "Plan on paper",
     "First screen",
     "Main feature",
     "Save the data"
    ]
   },
   "words": [
    {
     "word": "Feature",
     "means": "One thing the app can do",
     "img": "s48-1.png"
    },
    {
     "word": "First version",
     "means": "Small, but it works",
     "img": "s48-2.png"
    },
    {
     "word": "Project board",
     "means": "Who is where?",
     "img": "s48-3.png"
    }
   ]
  }
 ],
 "next": {
  "n": 49,
  "title": "Revision 1: thinking and Python",
  "url": "../11-revision-and-project/index.html"
 }
};
