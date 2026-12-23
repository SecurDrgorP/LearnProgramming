# Programming, from zero

An interactive course for adults who have never written a line of code: **11 blocks, 52 sessions of 2 hours**, from “What is a computer?” to a final project.

It is a website that works **without internet and without installation**, in **English, French and Arabic**.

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

| Block | Sessions | At the end, students can… |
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
| 🎓 11. Revision and final project | 49–52 | Present a project that they can explain line by line. |
## How a session works

Every session follows the same path, so students always know where they are.

| Time | Page | What happens |
| --- | --- | --- |
| 10 min: review | Start, **Warm-up** | Talk with a neighbour, then questions from earlier sessions, answered from memory |
| 25 min: learn | Words, 3D model, Learn | A picture for every new word, a 3D model to explore, then three ideas, one at a time |
| 20 min: watch | Example, Real life, Live show, Quiz | Predict first, then run. Three real cases: simple, every day, real. The class votes A, B or C |
| 10 min: break | | |
| 45 min: practise | Practise | One task for everyone, one challenge, and a place to write the program |
| 10 min: recap | Recap | Say the three ideas back, then each student chooses: I can explain it, I need practice, I am lost |

**Nothing is forgotten.** A question missed at the first try comes back in a later warm-up. The home page lists the sessions to see again.

![Warm-up page](docs/warm-up.png)

## Code lab

Students change an example and run it on the same page, with no installation. Errors are explained in simple words, and endless loops are stopped.

![Code lab](docs/lab.png)

| Language | In the page |
| --- | --- |
| Python | Runs, with `input()` and files. No Flask or SQLite |
| JavaScript | Runs |
| HTML and CSS | In Real life and Live show, the page changes while you type |
| Java, C++ | Shown with their result. Use VS Code to run them |

The lab covers what the lessons teach, not all of Python. Bigger programs belong in VS Code.

## For the teacher

Click **Teacher screen** (or press **T**). A second window opens with the notes, the quiz answers, what to do now, what comes next, and a clock that tells you if you are early or late. Keep it on your own screen and put the presentation on the projector. For this, the two screens must be *extended*, not duplicated.

![Teacher screen](docs/teacher.png)

| Key | What it does |
| --- | --- |
| → and ← | Next and back (the other way round in Arabic) |
| **P** | Present: only the lesson, in full screen |
| **T** | Teacher screen |
| **D** | Pen: draw on the page |
| **B** | Black screen, so that everyone looks at you |
| **N** | Notes on the same screen (students see them) |

Each block also has a PowerPoint (English) and a PDF in each language. The last page of each PDF is for the teacher: remove it before you share the PDF.

> The files contain the quiz answers and the teacher notes. Keep the repository private if students should not see them.

## What is saved

Progress, missed questions and student programs stay **in this browser, on this computer**. Nothing is sent anywhere. “Reset progress” on the home page clears the progress and the missed questions.

## Files

| Place | What it is |
| --- | --- |
| `index.html` | Home page |
| `teacher.html` | Teacher screen |
| `blocks/…/content.js` | Texts, examples, quizzes and homework of a block (English) |
| `blocks/…/real.js` | Real-life examples, in three languages |
| `blocks/…/model3d.js` | 3D model of the block |
| `assets/lang-text.js` | French and Arabic translation of every text |
| `assets/bank.js` | Questions and words for the warm-up and the search (made by a tool) |
| `assets/lab.js` | Code lab |
| `tools/` | Makes `bank.js` and the PDFs again |

## Change a text

1. Open the `content.js` of the block and change only the text between the quotes. In `quiz`, always write the correct answer first: the page mixes the order.
2. Copy the new English sentence exactly into `assets/lang-text.js`, with its French and Arabic. Without this, it stays in English.
3. Run `python tools/make_bank.py`.
4. To make the PDFs again: `python -m pip install weasyprint`, then `python tools/make_pdfs.py`. On Windows, WeasyPrint needs an extra installation step: see its website.
5. Change the PowerPoint by hand.

If you change a Python example, its step-by-step show (`sim`, `steps`) does not change by itself.

## Thanks to

- [three.js](https://threejs.org) (MIT licence) for the 3D models: `assets/three/`
- [Skulpt](https://skulpt.org) for Python in the browser: `assets/skulpt/`, with its licence
- Wikimedia Commons for the photos. The author and licence are under each photo: keep them if you copy one.
