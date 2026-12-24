# Programming, from zero

**For everyone who is curious about programming**, at any age: no experience needed. Take one block to get a first idea, or follow the whole road: **11 blocks, 52 sessions**, from “What is a computer?” to your own final project.

Learn alone, at any time, at your own pace. The course works **without internet and without installation**, in **English, French and Arabic**.

![Home page](docs/home.png)

## Start

1. Click **Code → Download ZIP** on GitHub, then extract the ZIP. (Or use `git clone`.)
2. Open the course:

| Your computer | What to do |
| --- | --- |
| Windows | Double-click **`start.cmd`** |
| Linux, macOS | Run `sh start.sh` |
| Any | Double-click `index.html` |

Windows may show a warning the first time, because the file comes from the internet. You can also open `index.html` directly: it is the same course.

**Français :** double-clique sur `start.cmd`, puis choisis *Français* en haut de la page.
**العربية:** انقر مرتين على `start.cmd` ثم اختر *العربية* أعلى الصفحة.

## The road

| Block | Sessions | At the end, you can… |
| --- | --- | --- |
| 🖥️ 1. Computer and hardware | 1–6 | Explain what is inside a computer, manage files and stay safe online. |
| 🧭 2. Algorithms | 7–12 | Solve a problem in clear steps, on paper, before touching code. |
| 🐍 3. Python basics | 13–18 | Write small programs that ask, decide, repeat and answer. |
| 🗂️ 4. Data structures | 19–24 | Organise, search and sort data, and save it in a file. |
| 🌐 5. HTML5 and CSS | 25–28 | Build a simple web page that also looks good on a phone. |
| ⚡ 6. JavaScript | 29–33 | Make a web page react to the user. |
| ☕ 7. Java | 34–37 | Understand types, classes and objects. |
| ⚙️ 8. C++ | 38–40 | Understand compiled programs and take a first look at memory. |
| 🏗️ 9. Frameworks (extra) | 41–44 | Build a small web app and share it on GitHub. |
| 🤖 10. AI agents with OpenCode (extra) | 45–48 | Use an AI coding agent and check its work. |
| 🎓 11. Revision and final project | 49–52 | Finish a project that you can explain line by line. |

## What helps you learn

- **Pictures and 3D models** for the new words, and three real-life examples in every session: simple, every day, real case.
- **Code inside the page:** change Python and JavaScript programs and run them. Errors are explained in simple words.
- **Step by step** (session 13 for now): small exercises with hints, and a clear reason when an answer is wrong.
- **Nothing is forgotten:** a question that you missed comes back in a later warm-up, and the home page shows what to see again.
- **Your place is saved** on your computer. Nothing is sent anywhere.
- **A PDF for every block**, in the three languages.

![Step by step](docs/steps.png)

![Code lab](docs/lab.png)

Java, C++, Flask and SQLite do not run in the page: for these, install the tools that the session names.

## Files

| Place | What it is |
| --- | --- |
| `index.html` | Home page |
| `blocks/…/content.js` | Texts, examples, quizzes and exercises of a block (English) |
| `blocks/…/real.js` | Real-life examples, in three languages |
| `blocks/…/model3d.js` | 3D model of the block |
| `assets/lang-text.js` | French and Arabic translation of every text |
| `assets/steps.js`, `blocks/…/steps.js` | The “Step by step” page, and its exercises |
| `assets/bank.js` | Questions and words for the warm-up and the search (made by a tool) |
| `assets/lab.js` | Code lab |
| `tools/` | Makes `bank.js` and the PDFs again |

## Change a text

1. Open the `content.js` of the block and change only the text between the quotes. In `quiz`, always write the correct answer first: the page mixes the order.
2. Copy the new English sentence exactly into `assets/lang-text.js`, with its French and Arabic. Without this, it stays in English.
3. Run `python tools/make_bank.py`.
4. To make the PDFs again: `python -m pip install weasyprint`, then `python tools/make_pdfs.py`. On Windows, WeasyPrint needs an extra installation step: see its website.

If you change a Python example, its step-by-step show (`sim`, `steps`) does not change by itself.

## Thanks to

- [three.js](https://threejs.org) (MIT licence) for the 3D models: `assets/three/`
- [Skulpt](https://skulpt.org) for Python in the browser: `assets/skulpt/`, with its licence
- Wikimedia Commons for the photos. The author and licence are under each photo: keep them if you copy one.
