"""Make the PDFs of every block, in English, French and Arabic, from content.js, real.js and assets/lang-text.js.
Needs: pip install weasyprint      Run: python make_pdfs.py"""
import json, html, random, re
from pathlib import Path
from weasyprint import HTML
ROOT = Path(__file__).resolve().parent.parent
AR = chr(0x600) + '-' + chr(0x6ff) + '«»\n'
def iso(s):
    """Arabic: code inside a sentence, such as <h1> or =>, keeps its own direction (the same rule as in lang.js)"""
    def fix(m):
        a, c, z = re.match(r'([\s.:!]*)([\s\S]*?)([\s.:!,]*)$', m[0]).groups(); n = 0
        if not re.search(r'[<>=()\[\]{}]', c) and not re.match(r'\d+(, ?\d+)+$', c) or re.match(r'-*>$', c) and (m.start() == 0 or c != '>'): return m[0]
        for x in c:
            n += (x == '(') - (x == ')')
            if n < 0: return m[0]
        return m[0] if n else a + chr(0x2066) + c + chr(0x2069) + z
    return re.sub('[^' + AR + ']+', fix, s)
def E(s): return html.escape(iso(s) if X == 2 else s)
def read(f):
    t = f.read_text(encoding='utf-8'); return json.loads(t[t.index('{'):t.rindex('}') + 1])
TEXT = read(ROOT / 'assets' / 'lang-text.js')['exact']
X = 0  # 0 English, 1 French, 2 Arabic
LABELS = {
 'Result': ('Résultat', 'النتيجة'), 'Session': ('Séance', 'الحصة'), ' (test day)': (' (jour de test)', ' (يوم الاختبار)'), 'New words': ('Mots nouveaux', 'كلمات جديدة'), 'Three ideas': ('Trois idées', 'ثلاث أفكار'),
 'Example': ('Exemple', 'مثال'), 'Your turn': ('À toi', 'دورك'), 'Challenge': ('Défi', 'تحدٍّ'), 'Homework': ('Devoir', 'واجب منزلي'), 'Watch out': ('Attention', 'انتبه'), 'Quick quiz': ('Quiz rapide', 'اختبار سريع'),
 'Real life: from simple to real': ('Vie réelle : du simple au réel', 'من الواقع: من البسيط إلى الحقيقي'), 'Simple': ('Simple', 'بسيط'), 'Every day': ('Au quotidien', 'من الحياة اليومية'), 'Real case': ('Cas réel', 'حالة حقيقية'), 'Look at this': ('Observe bien', 'لاحظ هذا'),
 'Block {0}, sessions {1} to {2}': ('Bloc {0}, séances {1} à {2}', 'الوحدة {0}، الحصص من {1} إلى {2}'), 'At the end': ('À la fin', 'في النهاية'), 'Teacher page': ('Page du professeur', 'صفحة الأستاذ'),
 'Remove this page before you give the PDF to students. Each session: 10 min review, 25 learn, 20 watch, 10 break, 45 practise, 10 recap.': ('Enlève cette page avant de donner le PDF aux apprenants. Chaque séance : 10 min de révision, 25 pour apprendre, 20 pour observer, 10 de pause, 45 pour s’exercer, 10 de récap.', 'احذف هذه الصفحة قبل إعطاء ملف PDF للمتعلمين. كل حصة: 10 دقائق مراجعة، 25 تعلّم، 20 مشاهدة، 10 استراحة، 45 تدرّب، 10 خلاصة.'),
 'First question, quiz answers and notes': ('Première question, réponses du quiz et notes', 'السؤال الأول وأجوبة الاختبار السريع والملاحظات'), 'Ask first': ('Question de départ', 'سؤال البداية'), 'Quiz answers': ('Réponses du quiz', 'أجوبة الاختبار'), 'Note': ('Note', 'ملاحظة'), 'block': ('bloc', 'الوحدة'),
}
def L(s): return LABELS[s][X - 1] if X else s
def C(): return chr(160) + ':' if X == 1 else ':'
def T(s):
    if not X or not s: return s
    r = TEXT.get(s.strip()); return r[X - 1] if r else s
def my(v): return v[X] if isinstance(v, list) else v
def pre(v, native): return f'<pre class="{"say" if native and X == 2 else ""}">{E(v) if native else html.escape(v)}</pre>'
def real(items):
    if not items: return ''
    h = ''
    for i, e in enumerate(items):
        out = f'<div class="res"><b>{L("Result")}</b>{pre(my(e["out"]), isinstance(e["out"], list))}</div>' if e.get('out') else ''
        h += f'<div class="rl"><h4>{i + 1}. {L(("Simple", "Every day", "Real case")[i])}{C()} {E(my(e["title"]))}</h4><p>{E(my(e["story"]))}</p><div class="code">{pre(my(e["code"]), isinstance(e["code"], list))}</div>{out}<p class="see"><b>{L("Look at this")}{C()}</b> {E(my(e["see"]))}</p></div>'
    return f'<h3 class="nx">{L("Real life: from simple to real")}</h3>{h}'
CSS = """
@page{size:A4;margin:15mm 16mm 16mm;@bottom-left{content:"FOOT";font:9pt Arial,Liberation Sans,sans-serif;color:#5b6472}@bottom-right{content:counter(page);font:9pt Arial,Liberation Sans,sans-serif;color:#5b6472}}
@page cover{margin:0;background:COLOR;@bottom-left{content:none}@bottom-right{content:none}}
*{box-sizing:border-box}body{font:10.5pt/1.42 Arial,Liberation Sans,sans-serif;color:#101828;margin:0}
h1,h2,h3,p,ol,ul{margin:0}pre{margin:0;white-space:pre-wrap;font:9pt/1.4 Courier New,Liberation Mono,monospace}
.cover{page:cover;height:297mm;padding:30mm 22mm;color:#fff}.cover img{width:38mm;background:#fff;border-radius:50%;padding:7mm}.cover h1{font-size:38pt;line-height:1.1;margin:12mm 0 5mm}.cover p{font-size:14pt}.cover ol{list-style:none;padding:0;margin-top:12mm;font-size:13pt}.cover li{padding:2mm 0}.cover b{display:inline-block;width:12mm}
.s{break-before:page}.head{display:flex;align-items:center;gap:5mm;margin-bottom:4mm}.head img{width:14mm}.head p{color:#5b6472}h2{font-size:21pt;line-height:1.15}h3{font-size:12pt;color:COLOR;margin:4mm 0 1.5mm}
.pic{background:#dce7fb;border-radius:3mm;padding:3mm 4mm;font-size:11.5pt}ol.t{padding-left:6mm}ol.t li{padding:.6mm 0}
.code{background:#f1eee6;border-radius:3mm;padding:3mm 4mm;break-inside:avoid}.res{border:.4mm solid #dcd8cf;border-radius:3mm;padding:2mm 4mm;margin-top:2mm;break-inside:avoid}
.two{display:flex;gap:4mm;margin-top:4mm}.two>div{flex:1;border-radius:3mm;padding:3mm 4mm;break-inside:avoid}.two h3{margin-top:0;color:inherit}.g{background:#dcefe6}.a{background:#fdebcb}
.q{break-inside:avoid;padding:1mm 0}.q span{margin-right:6mm}.box{display:inline-block;width:3mm;height:3mm;border:.4mm solid #101828;margin-right:1.5mm}
.ws{display:flex;flex-wrap:wrap;gap:4mm}.w{width:87mm;border:.3mm solid #dcd8cf;border-radius:3mm;padding:2mm;break-inside:avoid}.w img{width:100%;height:46mm;object-fit:contain}.w h4{margin:1mm 0 0;font-size:12pt}.cr{font-size:6.5pt;color:#5b6472}.nx{break-before:page}
table{border-collapse:collapse;width:100%;font-size:9.5pt}td,th{border-bottom:.3mm solid #dcd8cf;padding:2mm;text-align:left;vertical-align:top}th{color:COLOR}tr{break-inside:avoid}
.rl{border-left:1mm solid COLOR;padding:0 0 0 4mm;margin:0 0 6mm;break-inside:avoid}.rl h4{margin:0 0 1mm;font-size:12pt}.rl .code{margin:1.5mm 0}.see{background:#fdebcb;border-radius:2mm;padding:1.5mm 3mm;margin-top:1.5mm}
RTL{}
"""
def words(s):
    return ''.join(f'<div class="w"><img src="assets/words/{w["img"]}" alt=""><h4>{E(T(w["word"]))}</h4><p>{E(T(w["means"]))}</p>' + (f'<p class="cr">{E(w["credit"])}</p>' if w.get('credit') else '') + '</div>' for w in s.get('words', []))
def session(b, s):
    rnd = random.Random(s['n']); quiz = ''
    for i, (q, opts) in enumerate(s['quiz'], 1):
        o = opts[:]; rnd.shuffle(o)
        quiz += f'<div class="q"><b>{i}. {E(T(q))}</b><br>' + ' '.join(f'<span><i class="box"></i>{E(T(x))}</span>' for x in o) + '</div>'
    res = f'<div class="res"><b>{L("Result")}</b>{pre(T(s["output"]), T(s["output"]) != s["output"])}</div>' if s['output'] else ''
    test = L(' (test day)') if s.get('test') else ''
    return f'''<section class="s"><div class="head"><img src="assets/icons/session-{s["n"]}.png" alt=""><div><p>{L("Session")} {s["n"]}{test}</p><h2>{E(T(s["title"]))}</h2></div></div>
<p class="pic">{E(T(s["picture"]))}</p><h3>{L("New words")}</h3><div class="ws">{words(s)}</div><h3 class="nx">{L("Three ideas")}</h3><ol class="t">{"".join(f"<li>{E(T(t))}</li>" for t in s["teach"])}</ol>
<h3>{L("Example")}{C()} {E(T(s["lang"]))}</h3><div class="code">{pre(T(s["example"]), T(s["example"]) != s["example"])}</div>{res}
<div class="two"><div class="g"><h3>{L("Your turn")}</h3><p>{E(T(s["practise"]))}</p><p><b>{L("Challenge")}{C()}</b> {E(T(s["extra"]))}</p></div><div class="a"><h3>{L("Homework")}</h3><p>{E(T(s["homework"]))}</p><p><b>{L("Watch out")}{C()}</b> {E(T(s["mistake"]))}</p></div></div>
<h3>{L("Quick quiz")}</h3>{quiz}{real(b['real'].get(str(s['n'])))}</section>'''
def make(folder):
    b = read(folder / 'content.js'); ss = b['sessions']; b['real'] = read(folder / 'real.js') if (folder / 'real.js').exists() else {}
    cover = f'<section class="cover"><img src="assets/icons/block-{b["number"]}.png" alt=""><h1>{E(T(b["name"]))}</h1><p>{L("Block {0}, sessions {1} to {2}").format(b["number"], ss[0]["n"], ss[-1]["n"])}</p><p>{L("At the end")}{C()} {E(T(b["can"])[0].lower() + T(b["can"])[1:])}</p><ol>' + ''.join(f'<li><b>{s["n"]}</b>{E(T(s["title"]))}</li>' for s in ss) + '</ol></section>'
    rows = ''.join(f'<tr><td><b>{s["n"]}</b></td><td>{E(T(s["ask"]))}</td><td>{"<br>".join(E(f"{i}. {T(q[1][0])}") for i, q in enumerate(s["quiz"], 1))}</td><td>{E(T(s.get("note", "")))}</td></tr>' for s in ss)
    teacher = f'<section class="s"><h2>{L("Teacher page")}</h2><p>{L("Remove this page before you give the PDF to students. Each session: 10 min review, 25 learn, 20 watch, 10 break, 45 practise, 10 recap.")}</p><h3>{L("First question, quiz answers and notes")}</h3><table><tr><th></th><th style="width:30%">{L("Ask first")}</th><th style="width:30%">{L("Quiz answers")}</th><th>{L("Note")}</th></tr>{rows}</table></section>'
    css = CSS.replace('COLOR', b['color']).replace('FOOT', f'{L("block").capitalize()} {b["number"]}: {T(b["name"])}')
    css = css.replace('RTL{}', 'body{direction:rtl;font-family:Noto Sans Arabic,Noto Naskh Arabic,Segoe UI,Arial,sans-serif}pre{direction:ltr;text-align:left}pre.say{direction:rtl;text-align:right;font:10pt/1.5 Noto Sans Arabic,Noto Naskh Arabic,Segoe UI,Arial,sans-serif}ol.t{padding:0 6mm 0 0}.rl{border-left:0;border-right:1mm solid '+b['color']+';padding:0 4mm 0 0}td,th{text-align:right}.ws{display:block}.w{display:inline-block;vertical-align:top;width:86mm;margin:0 0 4mm 2mm}.q span{margin:0 0 0 6mm}.box{margin:0 0 0 1.5mm}' if X == 2 else '')
    code = ('en', 'fr', 'ar')[X]; out = folder / (b['pdf'].replace('.pdf', f'-{code}.pdf') if X else b['pdf'])
    doc = HTML(string=f'<html lang="{code}" dir="{"rtl" if X == 2 else "ltr"}"><head><title>{E(T(b["name"]))}</title><style>{css}</style></head><body>{cover}{"".join(session(b, s) for s in ss)}{teacher}</body></html>', base_url=str(ROOT) + '/').render()
    doc.write_pdf(out); print(out.name, len(doc.pages), 'pages for', len(ss), 'sessions')
for f in sorted((ROOT / 'blocks').iterdir()):
    if (f / 'content.js').exists():
        for X in range(3): make(f)