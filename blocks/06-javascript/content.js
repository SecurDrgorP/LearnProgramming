window.BLOCK = {
 "number": 6,
 "name": "JavaScript",
 "icon": "⚡",
 "folder": "06-javascript",
 "color": "#806200",
 "pdf": "Block-06-javascript.pdf",
 "can": "Make a web page react to the user.",
 "why": "Second programming language: same ideas as Python, new signs.",
 "sessions": [
  {
   "n": 29,
   "title": "From Python to JavaScript",
   "icon": "⚡",
   "picture": "You know how to drive. This is just another car.",
   "teach": [
    "let, const and console.log",
    "if and for with brackets { }",
    "Compare each line with Python"
   ],
   "lang": "JavaScript",
   "example": "let total = 0;\nfor (let i = 1; i <= 100; i++) {\n  total = total + i;\n}\nif (total > 5000) {\n  console.log(\"Big:\", total);\n}",
   "output": "Big: 5050",
   "practise": "Rewrite three of your Python exercises in the browser console.",
   "homework": "Rewrite the multiplication table.",
   "ask": "How do you make a list in Python?",
   "extra": "FizzBuzz from 1 to 30.",
   "mistake": "Forgetting { } or using = to compare. Use ===.",
   "quiz": [
    [
     "How do you compare in JavaScript?",
     [
      "===",
      "=",
      "equals"
     ]
    ],
    [
     "What does i++ do?",
     [
      "It adds 1 to i",
      "It prints i",
      "It doubles i"
     ]
    ]
   ],
   "sim": {
    "type": "js",
    "title": "Live show: JavaScript runs here",
    "task": "This code really runs. Change 100 to 10 and press Run. What happens to the if?",
    "code": "let total = 0;\nfor (let i = 1; i <= 100; i++) {\n  total = total + i;\n}\nif (total > 5000) {\n  console.log(\"Big:\", total);\n}"
   },
   "words": [
    {
     "word": "let",
     "means": "A box that can change",
     "img": "s29-1.png"
    },
    {
     "word": "const",
     "means": "A box that stays locked",
     "img": "s29-2.png"
    },
    {
     "word": "console.log",
     "means": "The print of JavaScript",
     "img": "s29-3.png"
    },
    {
     "word": "{ } brackets",
     "means": "They show what is inside",
     "img": "s29-4.png"
    }
   ]
  },
  {
   "n": 30,
   "title": "Functions and arrays",
   "icon": "📚",
   "picture": "Same coffee machine, same shopping list, new names.",
   "teach": [
    "function name(input) { return … }",
    "Arrays: push, length",
    "for … of"
   ],
   "lang": "JavaScript",
   "example": "function average(marks) {\n  let sum = 0;\n  for (const m of marks) {\n    sum = sum + m;\n  }\n  return sum / marks.length;\n}\nconsole.log(average([12, 15, 9]));",
   "output": "12",
   "practise": "Average, minimum and maximum of marks.",
   "homework": "Write a function that counts the vowels in a word.",
   "ask": "What does === mean?",
   "extra": "Keep only the marks above 10 with filter.",
   "mistake": "for … in gives positions, for … of gives values.",
   "quiz": [
    [
     "How do you add to an array?",
     [
      "push",
      "append",
      "insertEnd"
     ]
    ],
    [
     "marks = [5, 7]. What is marks.length?",
     [
      "2",
      "1",
      "12"
     ]
    ]
   ],
   "sim": {
    "type": "js",
    "title": "Live show: test the function",
    "task": "Add more marks. Then try an empty list: average([]). What do you get?",
    "code": "function average(marks) {\n  let sum = 0;\n  for (const m of marks) {\n    sum = sum + m;\n  }\n  return sum / marks.length;\n}\nconsole.log(average([12, 15, 9]));"
   },
   "words": [
    {
     "word": "function",
     "means": "The same machine, new spelling",
     "img": "s30-1.png"
    },
    {
     "word": "Array",
     "means": "The list of JavaScript",
     "img": "s30-2.png"
    },
    {
     "word": "push",
     "means": "Add at the end",
     "img": "s30-3.png"
    },
    {
     "word": "length",
     "means": "How many items",
     "img": "s30-4.png"
    }
   ]
  },
  {
   "n": 31,
   "title": "Changing the page",
   "icon": "🎭",
   "picture": "JavaScript is the puppeteer, the page is the puppet.",
   "teach": [
    "document.querySelector finds an element",
    "Change text with textContent",
    "Add or remove a CSS class"
   ],
   "lang": "JavaScript",
   "example": "const btn = document.querySelector(\"#dark\");\n\nbtn.addEventListener(\"click\", () => {\n  document.body.classList.toggle(\"dark\");\n});\n\n/* CSS: .dark { background: #101828;\n        color: white; } */",
   "output": "Click: the page becomes dark. Click again: it is light.",
   "practise": "Add a dark mode button to your portfolio.",
   "homework": "Add a button that changes the title.",
   "ask": "How do you add an item to an array?",
   "extra": "A button that shows a random quote.",
   "mistake": "The script runs before the page exists. Put it at the end of body.",
   "quiz": [
    [
     "What does querySelector do?",
     [
      "It finds an element on the page",
      "It asks the user",
      "It changes the browser"
     ]
    ],
    [
     "Best way to change the look with JavaScript?",
     [
      "Add or remove a CSS class",
      "Write a new page",
      "Restart"
     ]
    ]
   ],
   "sim": {
    "type": "web",
    "title": "Live show: the dark mode button",
    "task": "Click the button. Then make the button change the title too.",
    "html": "<h1>My page</h1>\n<p>Is it night?</p>\n<button id=\"dark\">Dark mode</button>",
    "css": ".dark {\n  background: #101828;\n  color: white;\n}",
    "js": "const btn = document.querySelector(\"#dark\");\n\nbtn.addEventListener(\"click\", () => {\n  document.body.classList.toggle(\"dark\");\n});"
   },
   "words": [
    {
     "word": "Element",
     "means": "One piece of the page",
     "img": "s31-1.png"
    },
    {
     "word": "querySelector",
     "means": "Find one piece",
     "img": "s31-2.png"
    },
    {
     "word": "textContent",
     "means": "Change the text",
     "img": "s31-3.png"
    },
    {
     "word": "classList.toggle",
     "means": "A light switch for a style",
     "img": "s31-4.png"
    }
   ]
  },
  {
   "n": 32,
   "title": "Events and forms",
   "icon": "🖱️",
   "picture": "A doorbell: nothing happens until someone presses it.",
   "teach": [
    "click, input, submit",
    "Read a value from an input",
    "Check it before using it"
   ],
   "lang": "JavaScript",
   "example": "const form = document.querySelector(\"form\");\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const a = Number(form.a.value);\n  const b = Number(form.b.value);\n  document.querySelector(\"#out\")\n    .textContent = a + b;\n});",
   "output": "Type 2 and 3, press the button: 5 appears.",
   "practise": "Build a calculator with + - * / and a message for wrong input.",
   "homework": "Show a message when the name field is empty.",
   "ask": "What does querySelector do?",
   "extra": "Stop division by zero with a kind message.",
   "mistake": "Input values are text: \"2\" + \"3\" is \"23\". Use Number().",
   "quiz": [
    [
     "What is an event?",
     [
      "Something that happens, like a click",
      "A kind of number",
      "A CSS colour"
     ]
    ],
    [
     "Input value \"2\" + \"3\" gives…",
     [
      "\"23\"",
      "5",
      "An error"
     ]
    ]
   ],
   "sim": {
    "type": "web",
    "title": "Live show: a small calculator",
    "task": "Add 2 and 3. Then remove the two Number( ) and try again.",
    "html": "<form>\n  <input name=\"a\" size=\"4\"> +\n  <input name=\"b\" size=\"4\">\n  <button>=</button>\n  <b id=\"out\"></b>\n</form>",
    "js": "const form = document.querySelector(\"form\");\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const a = Number(form.a.value);\n  const b = Number(form.b.value);\n  document.querySelector(\"#out\").textContent = a + b;\n});"
   },
   "words": [
    {
     "word": "Event",
     "means": "Something happens",
     "img": "s32-1.png"
    },
    {
     "word": "Listener",
     "means": "It waits, then reacts",
     "img": "s32-2.png"
    },
    {
     "word": "Validation",
     "means": "Check before you accept",
     "img": "s32-3.png"
    },
    {
     "word": "Number( )",
     "means": "Turn text into a number",
     "img": "s32-4.png"
    }
   ]
  },
  {
   "n": 33,
   "title": "Mini project: to-do list",
   "icon": "✅",
   "picture": "A sticky note that is still there after you close the page.",
   "teach": [
    "Array + page + events together",
    "localStorage keeps text in the browser",
    "JSON changes a list into text and back"
   ],
   "lang": "JavaScript",
   "example": "const saved = localStorage.getItem(\"todo\");\nconst tasks = JSON.parse(saved || \"[]\");\n\nfunction add(text) {\n  tasks.push(text);\n  localStorage.setItem(\n    \"todo\", JSON.stringify(tasks));\n}",
   "output": "Close the page and open it again: the tasks are still there.",
   "practise": "Build a to-do list: add, tick, delete, and keep after refresh.",
   "homework": "Finish the project and use it for one real day.",
   "ask": "Which event does a form send?",
   "extra": "Add a counter: “3 tasks left”.",
   "mistake": "Saving the list but not showing it again after a change.",
   "quiz": [
    [
     "Where does localStorage keep data?",
     [
      "In the browser",
      "In RAM only",
      "In the CPU"
     ]
    ],
    [
     "What does JSON.stringify do?",
     [
      "It turns data into text",
      "It deletes data",
      "It draws the list"
     ]
    ]
   ],
   "sim": {
    "type": "web",
    "title": "Live show: a list that remembers",
    "task": "Add two tasks, then press “Refresh the page”. They are still there.",
    "html": "<h1>To do</h1>\n<input id=\"task\" placeholder=\"New task\">\n<button id=\"add\">Add</button>\n<ul id=\"list\"></ul>",
    "js": "const saved = localStorage.getItem(\"todo\");\nconst tasks = JSON.parse(saved || \"[]\");\nconst list = document.querySelector(\"#list\");\nconst input = document.querySelector(\"#task\");\n\nfunction show() {\n  list.textContent = \"\";\n  for (const t of tasks) {\n    const li = document.createElement(\"li\");\n    li.textContent = t;\n    list.append(li);\n  }\n}\ndocument.querySelector(\"#add\").addEventListener(\"click\", () => {\n  if (input.value === \"\") return;\n  tasks.push(input.value);\n  localStorage.setItem(\"todo\", JSON.stringify(tasks));\n  input.value = \"\";\n  show();\n});\nshow();"
   },
   "words": [
    {
     "word": "localStorage",
     "means": "A small drawer in the browser",
     "img": "s33-1.png"
    },
    {
     "word": "JSON",
     "means": "A list written as text",
     "img": "s33-2.png"
    },
    {
     "word": "Refresh",
     "means": "Load the page again",
     "img": "s33-3.png"
    }
   ]
  }
 ],
 "next": {
  "n": 34,
  "title": "Java basics",
  "url": "../07-java/index.html"
 }
};
