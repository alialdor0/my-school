"""استخراج نص عربي صحيح من صفحات PDF باستخدام pdfminer.six.
الفرق عن pdftotext: لا يعكس حروف الربط (لا لأ لإ لآ) عند إعادة ترتيب السطر، ويلصق التشكيل بحرفه، ولا يفصل حروف الكلمة."""
import re, unicodedata
from pdfminer.layout import LTChar, LTTextBox, LTTextLine, LTContainer

AR = re.compile(r'[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]')
LTR = re.compile(r'[0-9A-Za-z\u0660-\u0669]')

def _glyphs(layout):
    out = []
    def walk(o):
        if isinstance(o, LTChar): out.append(o)
        elif isinstance(o, LTContainer):
            for c in o: walk(c)
    walk(layout); return out

# علامات التشكيل بصيغة العرض (فتحة وضمة وكسرة وشدة ومركباتها): تُخرجها بعض الخطوط رموزاً بعرض صفر وسط الكلمة.
# تطبيعها يعطي «مسافة + علامة»، فتتقطع الكلمة (النب ي، يهت م). لذلك تُعامل علامةً وتُحذف.
PRES_DIAC = re.compile(r'[\uFC5E-\uFC63\uFCF2-\uFCF4\uFE70-\uFE7F]')
def _is_mark(t):
    if all(unicodedata.category(ch) == 'Mn' for ch in t): return True
    return bool(PRES_DIAC.search(t)) and not PRES_DIAC.sub('', t).strip()

def _dedupe(gl):
    # بعض الكتب ترسم الحرف مرتين بإزاحة صغيرة لتعطي أثر الخط العريض، فيُستخرج مكرراً
    out = []; last = {}
    for g in sorted(gl, key=lambda g: (g.get_text(), round(g.y0), g.x0)):
        t = g.get_text(); prev = last.get(t)
        tol = 0.15 * max(g.size, 1)
        if prev is not None and abs(g.x0 - prev.x0) < tol and abs(g.y0 - prev.y0) < tol: continue
        last[t] = g; out.append(g)
    return out

def _rotated(g):
    m = g.matrix
    return abs(m[1]) > 0.15 * abs(m[0]) or abs(m[2]) > 0.15 * abs(m[3])

def page_blocks_ex(layout, gap_ratio=0.28):
    """كتل الصفحة بترتيب القراءة: [(نوع, نص)] حيث النوع h عنوان، p فقرة، l بند مرقّم، n ملاحظة، d نص داخل رسم."""
    gl = _dedupe([g for g in _glyphs(layout) if g.get_text() not in ('\n', '\r')])
    rot = {id(g) for g in gl if _rotated(g)}
    blocks = _flow_blocks([g for g in gl if id(g) not in rot], gap_ratio)
    # النص المائل (داخل الرسوم): يُجمع بحسب مربعات pdfminer حتى لا يختلط بغيره
    drawing = []
    for box in layout:
        if not isinstance(box, LTTextBox): continue
        lines = []
        for ln in box:
            if not isinstance(ln, LTTextLine): continue
            g = [c for c in ln if isinstance(c, LTChar) and id(c) in rot and c.get_text() not in ('\n', '\r')]
            if g:
                t = _finish(_line_text(g, gap_ratio))
                if t.strip(): lines.append(t)
        if lines: drawing.append(' '.join(lines))
    if drawing:
        blocks.append(('n', 'نص داخل الرسم:', 1.0))
        blocks += [('d', t, 1.0) for t in drawing]
    out = []
    for t, s, r in blocks:
        s = _post(s).strip()
        if not s: continue
        if s.startswith('[آي') and t in ('p', 'l'): t = 'n'
        if out and s == out[-1][1] and s.startswith('['): continue
        out.append((t, s, r))
    return out

def page_blocks(layout, gap_ratio=0.28):
    return [(t, s) for t, s, _ in page_blocks_ex(layout, gap_ratio)]

def page_text(layout, gap_ratio=0.28):
    return '\n'.join(s for _, s in page_blocks(layout, gap_ratio))

def text_to_blocks(text):
    """كتل مبسّطة لنص جاهز (التعرف الضوئي أو الاحتياطي): الفقرات مفصولة بسطر فارغ."""
    paras = re.split(r'\n\s*\n', text.strip()) if '\n' in text else [text]
    return [('p', re.sub(r'\s+', ' ', p).strip()) for p in paras if p.strip()]

NUMBERED = re.compile(r'^\s*[\(\[]?([0-9\u0660-\u0669]{1,2}|[\u0621-\u064A])\s*[\.\-\)\]\u0640:]')
PAGENUM = re.compile(r'^[0-9\u0660-\u0669]{1,4}$')

def _median(v):
    v = sorted(v); return v[len(v) // 2] if v else 0

def _rows(gl):
    gl = sorted(gl, key=lambda g: -((g.y0 + g.y1) / 2))
    rows = []
    for g in gl:
        cy = (g.y0 + g.y1) / 2; h = max(g.size, 1)
        for r in rows:
            if abs(r['cy'] - cy) <= 0.55 * r['h']:
                r['g'].append(g); r['cy'] = sum((x.y0 + x.y1) / 2 for x in r['g']) / len(r['g']); break
        else: rows.append({'cy': cy, 'h': h, 'g': [g]})
    rows.sort(key=lambda r: -r['cy'])
    return rows

def _gutter(gl, body):
    """فاصل عمودين: شريط رأسي فارغ في وسط الصفحة بعرض لا يقل عن 2.2 من حجم الخط."""
    if len(gl) < 150: return None
    lo = min(g.x0 for g in gl); hi = max(g.x1 for g in gl); W = hi - lo
    if W < 200: return None
    step = 2.0; nb = int(W / step) + 2; cnt = [0] * nb
    for g in gl:
        for b in range(int((g.x0 - lo) / step), int((g.x1 - lo) / step) + 1):
            if 0 <= b < nb: cnt[b] += 1
    thr = max(1, int(0.006 * len(gl)))
    best = None; run = None
    for b in range(int(nb * 0.25), int(nb * 0.75)):
        if cnt[b] <= thr:
            run = (run[0], b) if run else (b, b)
            if best is None or run[1] - run[0] > best[1] - best[0]: best = run
        else: run = None
    if not best or (best[1] - best[0] + 1) * step < 2.2 * body: return None
    gx0 = lo + best[0] * step; gx1 = lo + (best[1] + 1) * step; mid = (gx0 + gx1) / 2
    right = sum(1 for g in gl if (g.x0 + g.x1) / 2 > mid)
    if right < 0.2 * len(gl) or right > 0.8 * len(gl): return None
    return gx0, gx1

def _gutter_rows(gl, body):
    """جداول بعمودين: كثير من الأسطر فيها فجوة داخلية كبيرة في الموضع نفسه تقريباً."""
    rows = [r for r in _rows(gl) if len(r['g']) >= 8]
    if len(rows) < 6: return None
    gaps = []
    for r in rows:
        xs = sorted(r['g'], key=lambda g: g.x0); best = None
        for a, b in zip(xs, xs[1:]):
            gap = b.x0 - a.x1
            if gap >= 2.5 * body and (best is None or gap > best[0]): best = (gap, a.x1, b.x0)
        if best: gaps.append(best)
    if len(gaps) < 0.3 * len(rows) or len(gaps) < 5: return None
    cx = sorted((g[1] + g[2]) / 2 for g in gaps); med = cx[len(cx) // 2]
    near = [g for g in gaps if abs((g[1] + g[2]) / 2 - med) <= 1.5 * body]
    if len(near) < 0.8 * len(gaps): return None            # مواضع الفجوات غير متقاربة: ليست جدولاً
    gx0 = sorted(g[1] for g in near)[len(near) // 2]; gx1 = sorted(g[2] for g in near)[len(near) // 2]
    return (gx0, gx1) if gx1 > gx0 else None

def _flow_blocks(gl, gap_ratio=0.28):
    if not gl: return []
    body = _median([round(g.size * 2) / 2 for g in gl]) or 10
    gut = _gutter(gl, body) or _gutter_rows(gl, body)
    if not gut: return _flow_blocks_single(gl, gap_ratio)
    gx0, gx1 = gut; mid = (gx0 + gx1) / 2
    out = []; right = []; left = []
    def flush():
        nonlocal right, left
        if right: out.extend(_flow_blocks_single(right, gap_ratio))   # العمود الأيمن أولاً (عربي)
        if left: out.extend(_flow_blocks_single(left, gap_ratio))
        right, left = [], []
    for r in _rows(gl):
        if any(g.x0 < gx1 and g.x1 > gx0 for g in r['g']):          # سطر يعبر الفاصل (عنوان عريض مثلاً)
            flush(); out.extend(_flow_blocks_single(r['g'], gap_ratio))
        else:
            for g in r['g']: (right if (g.x0 + g.x1) / 2 > mid else left).append(g)
    flush()
    return out

def _flow_blocks_single(gl, gap_ratio=0.28):
    if not gl: return []
    rows = _rows(gl)
    lines = []
    for r in rows:
        base = [g for g in r['g'] if not _is_mark(g.get_text())] or r['g']
        txt = _finish(_line_text(r['g'], gap_ratio))
        if not txt.strip(): continue
        names = [str(getattr(g, 'fontname', '')).lower() for g in base]
        bold = sum(1 for n in names if 'bold' in n or 'black' in n or 'heavy' in n) / max(len(names), 1)
        # سطر خطه من خطوط المصحف (QCF_P001 مثلاً): رموزه تخرج حروفاً لاتينية بلا معنى، فنضع مكانه ملاحظة
        if names and sum(1 for n in names if QURAN_FONT.search(n)) / len(names) > 0.5: txt = QURAN_NOTE
        lines.append({'t': txt, 'x0': min(g.x0 for g in base), 'x1': max(g.x1 for g in base), 'cy': r['cy'],
                      'size': _median([round(g.size * 2) / 2 for g in base]), 'bold': bold, 'n': len(txt)})
    # أرقام الصفحات المنفردة تُحذف (يعرضها القارئ في رأس الصفحة)
    lines = [l for l in lines if not PAGENUM.match(l['t'])]
    if not lines: return []
    cnt = {}
    for l in lines: cnt[l['size']] = cnt.get(l['size'], 0) + l['n']
    body = max(cnt, key=cnt.get)
    wide = [l for l in lines if l['n'] >= 25] or lines
    right = sorted(l['x1'] for l in wide)[int(len(wide) * 0.8) - 1 if len(wide) > 1 else 0]
    left = sorted(l['x0'] for l in wide)[int(len(wide) * 0.2)]
    col = max(right - left, 1)
    pitches = [lines[i]['cy'] - lines[i + 1]['cy'] for i in range(len(lines) - 1) if 0 < lines[i]['cy'] - lines[i + 1]['cy'] < 3 * body]
    pitch = _median(pitches) or 1.4 * body
    def kind(l):
        if l['t'] == QURAN_NOTE: return 'n'
        if l['size'] >= 1.15 * body: return 'h'
        if l['bold'] > 0.85 and (l['x1'] - l['x0']) <= 0.92 * col and l['n'] <= 90: return 'h'
        if NUMBERED.match(l['t']): return 'l'
        return 'p'
    blocks = []; prev = None
    for l in lines:
        k = kind(l)
        new = prev is None
        if prev is not None:
            gap = prev['cy'] - l['cy']
            if k != blocks[-1][0] or k in ('l', 'n'): new = True
            elif gap > 1.6 * pitch: new = True
            elif k == 'h': new = gap > 1.25 * max(l['size'], prev['size']) * 1.4
            elif prev['x0'] > left + 0.18 * col: new = True                 # السطر السابق انتهى مبكراً: انتهت الفقرة
            elif l['x1'] < right - 1.6 * body and prev['x0'] <= left + 0.08 * col: new = True   # سطر أول مُزاح
        if new: blocks.append([k, l['t'], round(l['size'] / body, 2) if k == 'h' else 1.0])
        else: blocks[-1][1] += ' ' + l['t']
        prev = l
    return [(k, t, r) for k, t, r in blocks]

def _flow(gl, gap_ratio=0.28):
    if not gl: return ''
    # 1) سطور: عنقود بالارتفاع (المركز الرأسي)
    gl.sort(key=lambda g: -((g.y0 + g.y1) / 2))
    lines = []
    for g in gl:
        if _is_mark(g.get_text()) and lines: pass
        cy = (g.y0 + g.y1) / 2; h = max(g.size, 1)
        for ln in lines:
            if abs(ln['cy'] - cy) <= 0.55 * ln['h']:
                ln['g'].append(g); ln['cy'] = sum((x.y0 + x.y1) / 2 for x in ln['g']) / len(ln['g']); break
        else:
            lines.append({'cy': cy, 'h': h, 'g': [g]})
    lines.sort(key=lambda l: -l['cy'])
    res = []
    for ln in lines:
        res.append(_line_text(ln['g'], gap_ratio))
    # فقرات: فراغ رأسي كبير بين سطرين
    out = []; prev = None
    for ln, txt in zip(lines, res):
        txt = _finish(txt)
        if not txt.strip(): continue
        if prev is not None and (prev['cy'] - ln['cy']) > 2.1 * max(prev['h'], ln['h']): out.append('')
        out.append(txt); prev = ln
    return collapse_notes('\n'.join(out))

def _fix_ltr(w):
    # في السياق العربي تظهر علامة الترقيم يسار الرقم (مثل «-1») وترتيبها المنطقي بعده: «1-»
    m = re.match(r'^([^\w\s]+)(\d+)$', w)
    if m and m.group(1) not in ('(', ')', '[', ']'): return m.group(2) + m.group(1)
    if len(w) >= 3 and w[0] == ')' and w[-1] == '(': return '(' + w[1:-1] + ')'
    return w

def _line_text(glyphs, gap_ratio):
    base = [g for g in glyphs if not _is_mark(g.get_text())]
    marks = [g for g in glyphs if _is_mark(g.get_text())]
    base.sort(key=lambda g: g.x0)
    # التشكيل يُلصق بأقرب حرف أساسي أفقياً
    attached = {id(b): [] for b in base}
    for m in marks:
        if not base: break
        cx = (m.x0 + m.x1) / 2
        b = min(base, key=lambda g: 0 if g.x0 <= cx <= g.x1 else min(abs(cx - g.x0), abs(cx - g.x1)))
        attached[id(b)].append(m)
    # كلمات: فصل بالفراغ الأفقي أو بحرف مسافة
    words = []; cur = []
    for g in base:
        t = g.get_text()
        if t.isspace():
            if cur: words.append(cur); cur = []
            continue
        if cur:
            gap = g.x0 - cur[-1].x1
            if gap > gap_ratio * max(g.size, cur[-1].size): words.append(cur); cur = []
        cur.append(g)
    if cur: words.append(cur)
    def wtxt(w):  # نص كلمة بترتيب مرئي من اليسار لليمين
        return [(g.get_text() + ''.join(m.get_text() for m in sorted(attached[id(g)], key=lambda m: m.x0))) for g in w]
    items = []
    for w in words:
        parts = wtxt(w); joined = ''.join(parts)
        if AR.search(joined): items.append(('R', ''.join(reversed(parts))))   # عربي: يُعكس ترتيب الحروف المرئي فقط
        else: items.append(('L', _fix_ltr(joined)))
    # وحدات: الكلمات اللاتينية/الأرقام المتتالية تبقى بترتيبها
    units = []
    for k, t in items:
        if k == 'L' and units and units[-1][0] == 'L': units[-1] = ('L', units[-1][1] + ' ' + t)
        else: units.append((k, t))
    return ' '.join(t for _, t in reversed(units))

# أشكال العرض «ب» (FE70-FEFF) هي ما تُخرجه خطوط كثيرة للنص العربي العادي، فلا تدل وحدها على خط قرآني.
# أما «أ» (FB50-FDFF) فنادرة في النص العادي (سوى بعض لامات الربط)، وكثرتها في سطر تعني رموز خط المصحف.
PRES = re.compile(r'[\uFB50-\uFDFF]')
KEEP_PRES = set('\uFDF2\uFDFA\uFDFB')
# خطوط المصحف تُعرف بأسمائها: QCF_P001 ... (مجمع الملك فهد) وغيرها.
QURAN_FONT = re.compile(r'qcf|kfgqpc|uthman|quran|mushaf|hafs|amiriquran', re.I)
MARKS = re.compile(r'[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]')
QURAN_NOTE = '[آيات قرآنية بخط خاص، لا يتوفر نصها هنا]'

def _finish(txt):
    chars = [c for c in txt if not c.isspace()]
    if len(chars) >= 4:
        pres = [c for c in chars if PRES.match(c) and c not in KEEP_PRES]
        if len(pres) / len(chars) > 0.5: return QURAN_NOTE
    t = unicodedata.normalize('NFKC', PRES_DIAC.sub('', txt))
    t = MARKS.sub('', t)   # حركات التشكيل تُحذف: مواضعها في هذه الملفات غير موثوقة وقد تغيّر النطق
    t = re.sub(r'[\u200e\u200f\u202a-\u202e\u2066-\u2069]', '', t)
    return re.sub(r'[ \t]+', ' ', t).strip()

def collapse_notes(text):
    out = []
    for ln in text.split('\n'):
        if ln == QURAN_NOTE and out and out[-1] == QURAN_NOTE: continue
        out.append(ln)
    return '\n'.join(out)

VERSE = re.compile(r'بز[\s\S]{0,500}?بر')
NOTE_RUN = re.compile(r'(\[آيات? قرآني[^\]]*\][ \t]*\n?){2,}')

def _post(t):
    # الآيات في هذه الكتب بخط خاص يخرج رموزاً بين علامتي بز ... بر
    t = VERSE.sub('[آية قرآنية بخط خاص، لا يتوفر نصها هنا]', t)
    t = t.replace('االله', 'الله')
    t = NOTE_RUN.sub(lambda m: m.group(0).split(']')[0] + ']\n', t)
    return t


# ---- جودة النص المستخرج ----
# عندما تتباعد حروف الكلمة في السطر (تمطيط أو ضبط عرض) قد تُقسَّم الكلمة إلى حروف مفردة أو قطع.
# مقياس بسيط: نسبة الكلمات ذات الحرف الواحد، ومتوسط طول الكلمة. النص العربي السليم قليل الحروف المفردة.
_AR_WORD = re.compile(r'[\u0621-\u064A]+')
_ALLOWED_SINGLE = set('وأبتثجحخدذرزسشصضطظعغفقكلمنهي')   # حروف الترقيم الهجائي مثل (أ) (ب) تُحتسب قليلة

DAMAGE = '\ufffd'   # رمز الاستبدال: تضعه الأداة حين لا يعرف الخط حرفاً (ترميز تالف في الملف)
_AR_LETTER = re.compile(r'[\u0621-\u064A]')

def damage_ratio(text):
    """نسبة الرموز التالفة (U+FFFD) إلى حروف النص العربي. بعض دور النشر تُخرج خطوطاً ينقصها ربط الحروف بالنص،
    فتضيع ألفات وسينات وصادات... ولا يمكن استعادتها من طبقة النص، ويلزمها التعرف الضوئي على صورة الصفحة."""
    t = text or ''
    d = t.count(DAMAGE)
    return d / max(len(_AR_LETTER.findall(t)) + d, 1)

def text_quality(text):
    """يرجع (درجة، عدد الكلمات): كلما صغرت الدرجة كان النص أنظف. 0 تعني سليماً."""
    words = _AR_WORD.findall(text or '')
    n = len(words)
    dmg = min(1.0, damage_ratio(text) * 10)      # 2٪ رموز تالفة تعطي 0.2، أي فوق حدّ القبول
    if n < 8: return dmg, n
    singles = sum(1 for w in words if len(w) == 1)
    avg = sum(len(w) for w in words) / n
    score = singles / n + (0.5 if avg < 2.4 else 0.0) + dmg
    return score, n

def strip_damage(t):
    """ما بقي من تلف بعد تعذّر التعرف الضوئي: نحذف الرموز التالفة، ونصلح ازدواج الهمزة (اأ، اإ، وؤ) الناتج عن
    خطوط ترسم الألف والهمزة رمزين، فتخرج «أقرأ» هكذا «اأقراأ»."""
    t = (t or '').replace(DAMAGE, '')
    t = re.sub(r'ا(?=[أإ])', '', t)
    return re.sub(r'و(?=ؤ)', '', t)

def is_garbled(text, limit=0.18):
    score, n = text_quality(text)
    return score > limit and (n >= 8 or damage_ratio(text) > 0.02)
