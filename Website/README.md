# Programming, from zero

Open **index.html** with a double click. It works without internet.

Choose the language at the top of any page: **English, Français, العربية**. The page remembers your choice.

## What is inside

| Place | What it is |
| --- | --- |
| `index.html` | Home page: the road with the 11 blocks |
| `blocks/01-computer-and-hardware/` … `blocks/11-revision-and-project/` | One folder for each block |
| `…/index.html` | The interactive presentation of the block |
| `…/content.js` | The texts, examples, quizzes and homework of the block (in English) |
| `…/real.js` | The real-life examples: three for each session, in three languages |
| `…/model3d.js` | The 3D model of the block, with the definition and role of each part |
| `…/Block-….pdf`, `-fr.pdf`, `-ar.pdf` | The PDF in English, French and Arabic. The last page is for the teacher, with the answers |
| `…/Block-….pptx` | The PowerPoint of the block, with teacher notes (English only) |
| `assets/` | Design, simulations and pictures, shared by all blocks |
| `assets/lang-text.js` | The French and Arabic translation of every text |
| `tools/make_pdfs.py` | Makes the PDFs again after you change a `content.js` |

## In the classroom

- Right and left arrow keys: next and previous (the other way round in Arabic).
- **N**: teacher notes. They appear on the same screen, so students see them if you project it.
- **F**: full screen.
- A session gets a tick when you open its Recap page. Progress stays in this browser only.

Each session has 10 pages: Start, Words (a picture for each keyword, with a memory game), 3D model, Learn, Example, Real life, Live show, Quiz, Practise (with a 45-minute timer), Recap.

**Real life** has three examples for each session: a simple one, one from every day, and a real case from work or an app.

**3D model**: each block has one. Drag to turn, scroll or pinch to zoom, click a part to read what it is and what it does. A star shows the parts of the open session. In block 1 the slider takes the computer apart. “Game: find the part” is a good warm-up at the start of a class.

## Change a text

1. Open the `content.js` of the block in VS Code.
2. Change only the text between the quotes. Save, then refresh the browser.
   If you change an English text, copy the new sentence exactly into `assets/lang-text.js` with its French and Arabic. Without this, the new text stays in English in the other languages.
3. If you change a text, change it in the PowerPoint too. For the PDF: `python -m pip install weasyprint`, then `python tools/make_pdfs.py`. On Windows, WeasyPrint needs an extra installation step: see its website.

In `quiz`, always write the correct answer first. The page mixes the order.
If you change a Python example, its step-by-step simulation (`sim`, `steps`) does not change by itself.

## Photos

The 3D models use the free library three.js (MIT licence, in `assets/three/`).

The photos of real parts come from Wikimedia Commons. The author and licence are written under each photo: keep them if you copy the photo.

## Give it to students

Copy the whole `Website` folder to a USB stick. The teacher page is the last page of each PDF: remove it first. The files also contain the quiz answers.
