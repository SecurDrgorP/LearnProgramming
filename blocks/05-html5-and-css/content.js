window.BLOCK = {
 "number": 5,
 "name": "HTML5 and CSS",
 "icon": "🌐",
 "folder": "05-html5-and-css",
 "color": "#c04a1a",
 "pdf": "Block-05-html5-and-css.pdf",
 "can": "Build a simple web page that also looks good on a phone.",
 "why": "A visible result gives new energy at the middle of the course.",
 "sessions": [
  {
   "n": 25,
   "title": "HTML structure",
   "icon": "🧱",
   "picture": "HTML is the skeleton of a page. It describes, it does not calculate.",
   "teach": [
    "Tags open and close",
    "Headings, paragraphs, links, images",
    "Head = information, body = what you see"
   ],
   "lang": "HTML",
   "example": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>About me</title></head>\n<body>\n  <h1>Hello, I am Sara</h1>\n  <p>I learn programming.</p>\n  <a href=\"https://python.org\">Python</a>\n</body>\n</html>",
   "output": "A page with a big title, one sentence and one link.",
   "practise": "Build your “About me” page with a photo and two links.",
   "more": "Add a section “My favourite things”.",
   "ask": "Open your contact manager. What can it do?",
   "extra": "Link two pages together.",
   "mistake": "Forgetting to close a tag, or a wrong image path.",
   "quiz": [
    [
     "What does HTML do?",
     [
      "It describes the page",
      "It calculates",
      "It stores passwords"
     ]
    ],
    [
     "Which tag is the biggest heading?",
     [
      "<h1>",
      "<h6>",
      "<p>"
     ]
    ]
   ],
   "sim": {
    "type": "web",
    "title": "Live show: build a page",
    "task": "Change the name, then add a second <p>. Look at the page.",
    "html": "<h1>Hello, I am Sara</h1>\n<p>I learn programming.</p>\n<h2>I like</h2>\n<p>Music and football.</p>\n<a href=\"#\">A link</a>"
   },
   "words": [
    {
     "word": "Tag",
     "means": "A label that opens and closes",
     "img": "s25-1.png"
    },
    {
     "word": "Heading",
     "means": "A big title",
     "img": "s25-2.png"
    },
    {
     "word": "Link",
     "means": "Click and go to another page",
     "img": "s25-3.png"
    },
    {
     "word": "Image",
     "means": "A picture in the page",
     "img": "s25-4.png"
    },
    {
     "word": "Head and body",
     "means": "Information, and what you see",
     "img": "s25-5.png"
    }
   ]
  },
  {
   "n": 26,
   "title": "Lists, tables and forms",
   "icon": "📋",
   "picture": "A paper form at an office: labels, boxes and a button.",
   "teach": [
    "ul, ol, li",
    "table, tr, th, td",
    "form, label, input, button"
   ],
   "lang": "HTML",
   "example": "<form>\n  <label>Name\n    <input name=\"name\" required>\n  </label>\n  <label>Email\n    <input type=\"email\" name=\"email\">\n  </label>\n  <button>Register</button>\n</form>",
   "output": "Two boxes and a button. Empty name? The browser asks you to fill it.",
   "practise": "Build a registration form for a sports club, and a table of its opening times.",
   "more": "Add a list of your 5 favourite films.",
   "ask": "What does the body contain?",
   "extra": "Add a date field and a choice list.",
   "mistake": "A form alone does not save anything yet.",
   "quiz": [
    [
     "Which tag starts a list with points?",
     [
      "<ul>",
      "<ol>",
      "<table>"
     ]
    ],
    [
     "Does a form alone save the data?",
     [
      "No",
      "Yes",
      "Only names"
     ]
    ]
   ],
   "sim": {
    "type": "web",
    "title": "Live show: build a form",
    "task": "Press Register with an empty name. Then add a field for the age.",
    "html": "<h1>Register</h1>\n<form>\n  <p><label>Name\n    <input name=\"name\" required>\n  </label></p>\n  <p><label>Email\n    <input type=\"email\" name=\"email\">\n  </label></p>\n  <button>Register</button>\n</form>"
   },
   "words": [
    {
     "word": "List",
     "means": "Points or numbers",
     "img": "s26-1.png"
    },
    {
     "word": "Table",
     "means": "Rows and columns",
     "img": "s26-2.png"
    },
    {
     "word": "Form",
     "means": "Boxes to fill in and send",
     "img": "s26-3.png"
    },
    {
     "word": "Input",
     "means": "One box to fill",
     "img": "s26-4.png"
    },
    {
     "word": "Button",
     "means": "Press it to do something",
     "img": "s26-5.png"
    }
   ]
  },
  {
   "n": 27,
   "title": "CSS style",
   "icon": "🎨",
   "picture": "CSS is the clothes and make-up on the skeleton.",
   "teach": [
    "selector { property: value; }",
    "Colours, fonts, sizes",
    "Box: margin outside, padding inside"
   ],
   "lang": "CSS",
   "example": "body {\n  font-family: Arial, sans-serif;\n  background: #f7f4ee;\n}\nh1 { color: #2f6fdb; }\n.card {\n  background: white;\n  padding: 20px;\n  border-radius: 12px;\n}",
   "output": "A light page, a blue title and white cards with round corners.",
   "practise": "Style your “About me” page with one CSS file and one card.",
   "more": "Try three colour sets and keep the best one.",
   "ask": "Which tag makes a link?",
   "extra": "Change the button when the mouse is over it.",
   "mistake": "The CSS file is not linked, or a ; is missing.",
   "quiz": [
    [
     "What is padding?",
     [
      "Space inside the box",
      "Space outside the box",
      "A colour"
     ]
    ],
    [
     "How do you select class=\"card\"?",
     [
      ".card",
      "#card",
      "card()"
     ]
    ]
   ],
   "sim": {
    "type": "web",
    "title": "Live show: dress the page",
    "task": "Change the colours, then padding from 20px to 60px. What moves?",
    "html": "<h1>Hello, I am Sara</h1>\n<div class=\"card\">\n  <p>I learn programming.</p>\n</div>",
    "css": "body { background: #f7f4ee; }\nh1 { color: #2f6fdb; }\n.card {\n  background: white;\n  padding: 20px;\n  border-radius: 12px;\n}"
   },
   "words": [
    {
     "word": "CSS",
     "means": "The clothes of the page",
     "img": "s27-1.png"
    },
    {
     "word": "Selector",
     "means": "Who gets the style?",
     "img": "s27-2.png"
    },
    {
     "word": "Property and value",
     "means": "What changes, and how",
     "img": "s27-3.png"
    },
    {
     "word": "Padding",
     "means": "Space inside the box",
     "img": "s27-4.png"
    },
    {
     "word": "Margin",
     "means": "Space outside the box",
     "img": "s27-5.png"
    }
   ]
  },
  {
   "n": 28,
   "title": "Layout and phone screens",
   "icon": "📱",
   "picture": "Flexbox arranges boxes on a shelf.",
   "teach": [
    "display: flex, gap, wrap",
    "Centre things",
    "The viewport line and media queries for phones"
   ],
   "lang": "CSS",
   "example": ".cards {\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.card { flex: 1 1 200px; }\n\n@media (max-width: 600px) {\n  h1 { font-size: 24px; }\n}",
   "output": "Cards side by side on a computer, one under the other on a phone.",
   "practise": "Build a small portfolio page: header, three cards, contact.",
   "more": "Test the page on your phone or in a narrow window.",
   "ask": "What is the difference between margin and padding?",
   "extra": "Add a menu that becomes vertical on a phone.",
   "mistake": "Putting flex on the children, not on the parent.",
   "quiz": [
    [
     "Where do you write display: flex?",
     [
      "On the parent",
      "On each child",
      "In the title"
     ]
    ],
    [
     "What is a media query for?",
     [
      "Other rules for small screens",
      "Playing music",
      "Loading images"
     ]
    ]
   ],
   "sim": {
    "type": "web",
    "title": "Live show: a shelf of cards",
    "phone": true,
    "task": "Press “Phone / computer size”. Then remove flex-wrap and look again.",
    "html": "<h1>My portfolio</h1>\n<div class=\"cards\">\n  <div class=\"card\">Game</div>\n  <div class=\"card\">Calculator</div>\n  <div class=\"card\">Web page</div>\n</div>",
    "css": ".cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.card {\n  flex: 1 1 140px;\n  background: #dce7fb;\n  padding: 30px;\n  border-radius: 12px;\n}"
   },
   "words": [
    {
     "word": "Flexbox",
     "means": "Put boxes side by side",
     "img": "s28-1.png"
    },
    {
     "word": "Gap",
     "means": "The space between the boxes",
     "img": "s28-2.png"
    },
    {
     "word": "Responsive",
     "means": "The page fits each screen",
     "img": "s28-3.png"
    },
    {
     "word": "Media query",
     "means": "A rule for small screens",
     "img": "s28-4.png"
    }
   ]
  }
 ],
 "next": {
  "n": 29,
  "title": "From Python to JavaScript",
  "url": "../06-javascript/index.html"
 }
};
