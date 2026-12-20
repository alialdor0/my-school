#!/usr/bin/env python3
"""يعمل داخل GitHub Actions قبل نشر التحديث.
يقرأ كل ملف books/<الصف>/<اسم الكتاب>.pdf، ويحوّله إلى أوراق صور + نص للبحث، ويولّد data/pdfbooks.
لا يعيد تحويل كتاب لم يتغير (يقارن بصمة الملف)، ويحذف ما حُذف مصدره.
ملف اختياري بجانب الكتاب: <اسم الكتاب>.json مثل {"offset": 0, "toc": [{"title": "...", "page": 3}]}"""
import argparse, glob, hashlib, json, os, re, shutil, subprocess, sys, tempfile, traceback, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from collections import Counter
from PIL import Image, ImageOps

ap = argparse.ArgumentParser()
ap.add_argument('--books', default='books'); ap.add_argument('--out', default='data/pdfbooks')
ap.add_argument('--width', type=int, default=720); ap.add_argument('--quality', type=int, default=62)
ap.add_argument('--cols', type=int, default=2); ap.add_argument('--rows', type=int, default=3)
a = ap.parse_args()
OCR_LANG = os.environ.get('OCR_LANG', 'ara+eng')
# شغّل OCR لكل الصفحات عند الحاجة، وليس فقط الصفحات التي لا تحتوي نصاً مضمّناً.
OCR_ALL = os.environ.get('OCR_ALL', '').lower() in ('1', 'true', 'yes')
# إعداد مخصص قديم يبقى مدعوماً، لكن الوضع الافتراضي أصبح متعدد المحاولات لأن psm=6
# يفسد الكتب ذات العمودين والعناوين والجداول.
OCR_CONFIG = os.environ.get('OCR_CONFIG', '')
OCR_PSMS = [int(x) for x in os.environ.get('OCR_PSMS', '3').split(',') if x.strip().isdigit()]
OCR_FAST_PSMS = [int(x) for x in os.environ.get('OCR_FAST_PSMS', '3').split(',') if x.strip().isdigit()]
AI_CORRECT = os.environ.get('AI_CORRECT', '').lower() in ('1', 'true', 'yes')
AI_MODEL = os.environ.get('AI_CORRECTION_MODEL', '')
AI_CHUNK_CHARS = int(os.environ.get('AI_CHUNK_CHARS', '2800'))
AI_WARNED = False
GRADES_ONLY = [g.strip() for g in os.environ.get('BOOK_GRADES', '').split(',') if g.strip()]      # فارغ = كل الصفوف
TEXT_ONLY = [g.strip() for g in os.environ.get('TEXT_ONLY_GRADES', '').split(',') if g.strip()]  # صفوف بلا صور صفحات
VERSION = 14  # يتغير عند تغيير طريقة التحويل ليُعاد تحويل الكتب

def sha1(path):
    h = hashlib.sha1()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''): h.update(chunk)
    return h.hexdigest()

def clean(t):
    t = unicodedata.normalize('NFKC', t)
    t = re.sub(r'[\u200e\u200f\u202a-\u202e\u2066-\u2069]', '', t)
    t = re.sub(r'[\u064B-\u0652\u0670\u0640]', '', t)
    return re.sub(r'\s+', ' ', t).strip()

def auto_toc(headings):
    """فهرس تلقائي من العناوين ذات الخط الكبير، بعد حذف رؤوس الصفحات المتكررة."""
    norm = lambda t: re.sub(r'[0-9\u0660-\u0669\s]+', '', t)
    freq = Counter(norm(t) for _, t, _ in headings)
    out = []; seen = set()
    for pg, t, r in headings:
        if r < 1.15 or freq[norm(t)] >= 4 or not (4 <= len(t) <= 90): continue
        if re.fullmatch(r'[\W\d_]+', t) or 'نص داخل الرسم' in t or (pg, t) in seen: continue
        seen.add((pg, t)); out.append({'title': t, 'page': pg, 'level': 1 if r >= 1.5 else 2})
    if len(out) > 120: out = [x for x in out if x['level'] == 1]
    return out[:150]

def extract_text(pdf, n):
    """نص كل صفحة. الأفضل: استخراج عربي صحيح (حروف لا/لأ سليمة، بلا مسافات داخل الكلمات). الاحتياط: pdftotext."""
    def fallback(i):
        r = subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), pdf, '-'], capture_output=True, text=True)
        return clean(r.stdout)
    text = {}; blocks = {}; headings = []; bad = set()
    try:
        from pdfminer.high_level import extract_pages
        from pdfminer.layout import LAParams
        from arabic_text import page_blocks_ex, text_to_blocks, text_quality, is_garbled, damage_ratio
        lp = LAParams(char_margin=2.0, line_margin=0.5, boxes_flow=None)
        for i, layout in enumerate(extract_pages(pdf, laparams=lp), 1):
            try: b3 = page_blocks_ex(layout)
            except Exception: b3 = []
            # كلمات مقطّعة إلى حروف: نعيد المحاولة بفاصل أوسع بين الكلمات ونختار الأنظف، وإلا نتركها للتعرف الضوئي
            if b3 and damage_ratio('\n'.join(x for _, x, _ in b3)) > 0.02:
                bad.add(i)   # رموز تالفة من ترميز الخط: توسيع الفراغ بين الكلمات لا يفيد، والعلاج بالتعرف الضوئي
            elif b3 and is_garbled('\n'.join(x for _, x, _ in b3)):
                best = (text_quality('\n'.join(x for _, x, _ in b3))[0], b3)
                for gr in (0.45, 0.7, 1.0):
                    try: alt = page_blocks_ex(layout, gap_ratio=gr)
                    except Exception: continue
                    sc = text_quality('\n'.join(x for _, x, _ in alt))[0]
                    if alt and sc < best[0]: best = (sc, alt)
                b3 = best[1]
                if is_garbled('\n'.join(x for _, x, _ in b3)): bad.add(i)
            b = [(k, x) for k, x, _ in b3]
            t = '\n'.join(x for _, x in b)
            if t.strip():
                text[str(i)] = t; blocks[str(i)] = b
                headings.extend((i, x, r) for k, x, r in b3 if k == 'h')
            else: text[str(i)] = fallback(i); blocks[str(i)] = text_to_blocks(text[str(i)])
        for i in range(len(text) + 1, n + 1): text[str(i)] = fallback(i); blocks[str(i)] = text_to_blocks(text[str(i)])
    except Exception as e:
        print('تعذر pdfminer، سيُستخدم pdftotext:', e, file=sys.stderr)
        text = {str(i): fallback(i) for i in range(1, n + 1)}
        try:
            from arabic_text import text_to_blocks, is_garbled
            blocks = {k: text_to_blocks(v) for k, v in text.items()}
            bad = {int(k) for k, v in text.items() if is_garbled(v)}
        except Exception: blocks = {}
    return text, blocks, headings, bad

def _ocr_clean(t):
    t = re.sub(r'[|~`^_]+', '', t or '')
    t = re.sub(r'[ \t]+', ' ', unicodedata.normalize('NFKC', t))
    t = re.sub(r'[\u064B-\u065F\u0670\u0640\u200e\u200f\u202a-\u202e\u2066-\u2069]', '', t)
    return '\n'.join(ln.strip() for ln in t.split('\n') if ln.strip())

def _ocr_score(t):
    """درجة تقريبية: نفضّل العربية السليمة ونقلل الرموز والكلمات ذات الحرف الواحد."""
    if not t or len(t) < 10: return -1000
    words = re.findall(r'[\u0621-\u064A]{1,}', t)
    ar = len(re.findall(r'[\u0621-\u064A]', t))
    bad = len(re.findall(r'[�|~`^_]', t))
    singles = sum(len(w) == 1 for w in words)
    lines = [x for x in t.splitlines() if x.strip()]
    return ar * 1.0 + min(len(words), 250) * 0.35 - bad * 8 - singles * 0.7 + min(len(lines), 80) * 0.08

def _same_digits(a, b):
    digits = lambda s: sorted(re.findall(r'[0-9\u0660-\u0669]+', s or ''))
    return digits(a) == digits(b)

def _ai_correct_text(text):
    """تصحيح محافظ للنص العربي؛ يعيد النص الأصلي عند أي فشل أو تغيير خطير."""
    if not AI_CORRECT or not text.strip(): return text
    global AI_WARNED
    if not AI_MODEL or not os.environ.get('OPENAI_API_KEY'):
        if not AI_WARNED:
            print('تحذير: التصحيح الذكي غير مفعّل فعلياً؛ اضبط OPENAI_API_KEY وAI_CORRECTION_MODEL. سيستمر التحويل بـOCR فقط.', file=sys.stderr)
            AI_WARNED = True
        return text
    try:
        from openai import OpenAI
        client = OpenAI()
    except Exception as e:
        if not AI_WARNED:
            print(f'تحذير: تعذر تشغيل مزود التصحيح الذكي ({e}). سيستمر التحويل بـOCR فقط.', file=sys.stderr)
            AI_WARNED = True
        return text
    lines = text.splitlines()
    chunks, current, size = [], [], 0
    for line in lines:
        if current and size + len(line) + 1 > AI_CHUNK_CHARS:
            chunks.append(current); current = []; size = 0
        current.append(line); size += len(line) + 1
    if current: chunks.append(current)
    corrected = []
    system = ('أنت مدقق إملائي عربي محافظ. صحح أخطاء OCR الإملائية والمسافات فقط. '
              'لا تعِد الصياغة، ولا تحذف أو تضف معنى، ولا تغيّر الأرقام أو الرموز أو أسماء الأعلام '
              'أو المصطلحات العلمية أو الآيات. أعد JSON فقط بالشكل {"text":"..."}. '
              'حافظ على عدد الأسطر وترتيبها، ولا تضف شرحاً.')
    for chunk in chunks:
        original = '\n'.join(chunk)
        try:
            r = client.chat.completions.create(
                model=AI_MODEL,
                messages=[{'role': 'system', 'content': system}, {'role': 'user', 'content': original}],
                temperature=0,
                max_completion_tokens=max(512, min(4096, len(original) * 2)),
                response_format={'type': 'json_object'},
            )
            raw = (r.choices[0].message.content or '').strip()
            obj = json.loads(raw)
            out = obj.get('text', '') if isinstance(obj, dict) else ''
            # بوابة جودة: نفس عدد الأسطر والأرقام، ونص قريب من الأصل.
            if not isinstance(out, str) or len(out) < max(10, int(len(original) * 0.60)):
                raise ValueError('نتيجة التصحيح قصيرة جداً')
            if len(out.splitlines()) != len(chunk) or not _same_digits(original, out):
                raise ValueError('التصحيح غيّر الأسطر أو الأرقام')
            if len(re.findall(r'[\u0621-\u064A]', out)) < int(0.75 * len(re.findall(r'[\u0621-\u064A]', original))):
                raise ValueError('التصحيح حذف حروفاً عربية كثيرة')
            corrected.extend(out.splitlines())
        except Exception as e:
            print(f'تحذير: تعذر تصحيح جزء بالذكاء الاصطناعي، أُبقي النص الأصلي: {e}', file=sys.stderr)
            corrected.extend(chunk)
    return '\n'.join(corrected)

def _ocr_page(png, pytesseract, thorough=False):
    """ينفذ عدة أوضاع Tesseract ويعيد النص الأفضل بدلاً من افتراض تخطيط واحد."""
    im = Image.open(png).convert('L')
    # تحسين خفيف لا يمحو النقاط العربية: تباين تلقائي وتكبير، مع إبقاء الأصل كمحاولة.
    # القراءة السريعة تكفي للصفحات التي فشل فيها الاستخراج فقط. أما الصفحة
    # التالفة فعلياً فتأخذ المحاولات الكاملة، حتى لا يتحول الكتاب إلى ساعات.
    variants = [im]
    if thorough:
        enhanced = ImageOps.autocontrast(im, cutoff=1)
        variants.append(enhanced.resize((enhanced.width * 3 // 2, enhanced.height * 3 // 2), Image.Resampling.LANCZOS))
    best = ''
    for vi, image in enumerate(variants):
        psms = OCR_PSMS if thorough else (OCR_FAST_PSMS or [3, 6])
        for psm in psms:
            cfg = OCR_CONFIG or f'--oem 1 --psm {psm} -c preserve_interword_spaces=1 -c textord_heavy_nr=1'
            try:
                out = _ocr_clean(pytesseract.image_to_string(image, lang=OCR_LANG, config=cfg, timeout=120))
            except Exception:
                continue
            if _ocr_score(out) > _ocr_score(best): best = out
    return best

def ocr_missing(pdf, text, ink, bad=()):
    """يقرأ الصفحات الممسوحة أو التالفة، ويمكنه إعادة قراءة كل الصفحات عبر OCR_ALL=1."""
    pages = []
    try:
        import pytesseract
        from arabic_text import text_quality, is_garbled
    except Exception: return pages
    ar = lambda s: len(re.findall(r'[\u0621-\u064A]', s))
    for i in range(1, len(ink) + 1):
        orig = text.get(str(i), '')
        # OCR_ALL لا يعني إعادة قراءة كل صفحة سليمة؛ يعني فحص كل الصفحات
        # واختيار الصفحات الضعيفة فقط. هذا يمنع تشغيل 6 محاولات على كتاب كامل.
        if i not in bad and len(orig.strip()) >= 40 and not is_garbled(orig): continue
        if not OCR_ALL and i not in bad and (len(orig.strip()) >= 40 or ink[i - 1] < 0.02): continue
        tmp = tempfile.mkdtemp()
        try:
            # 300dpi للكتب العربية؛ رفع الدقة مهم للنقاط والهمزات.
            subprocess.run(['pdftoppm', '-f', str(i), '-l', str(i), '-r', '300' if (i in bad or OCR_ALL) else '220', '-gray', '-png', pdf, os.path.join(tmp, 'o')], check=True)
            png = glob.glob(os.path.join(tmp, 'o-*.png'))[0]
            # محاولة واحدة سريعة أولاً. لا نستخدم المحاولات الست إلا إذا
            # كانت النتيجة قصيرة أو ضعيفة، وهو ما يسرّع الكتب الممسوحة كثيراً.
            t = _ocr_page(png, pytesseract, thorough=(i in bad))
            if i not in bad and (_ocr_score(t) < 35 or len(re.findall(r'[\u0621-\u064A]', t)) < 20):
                t = _ocr_page(png, pytesseract, thorough=True)
            # لا نستبدل نصاً بآخر أسوأ منه: نقارن الجودة قبل القبول
            # صفحة نصها تالف: لا نقبل نتيجة تعرف ضوئي إلا إن بقي فيها معظم حروفها العربية وكانت أنظف (وإلا فهي أسوأ)
            # في OCR_ALL لا نستبدل نص PDF إلا إذا كانت نتيجة OCR مساوية أو أفضل؛
            # هذا يمنع إفساد صفحات PDF السليمة بسبب التعرف على صورة منخفضة الجودة.
            accept = len(t) >= 20 and (i not in bad or (ar(t) >= 0.5 * ar(orig) and text_quality(t)[0] < text_quality(orig)[0]))
            if OCR_ALL and orig.strip(): accept = accept and _ocr_score(t) >= _ocr_score(orig) * 0.92
            if accept:
                text[str(i)] = t; pages.append(i)
        except Exception as e:
            print('تعذر التعرف الضوئي للصفحة', i, e, file=sys.stderr)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    return pages

def convert(pdf, out, meta_base, side, text_only=False):
    # نبني في مجلد مؤقت ثم نستبدل الناتج القديم دفعة واحدة؛ إذا فشل PDF فلن
    # يبقى في التطبيق كتاب ناقص أو صور بلا نص.
    final_out = out
    out = out + '.building'
    shutil.rmtree(out, ignore_errors=True)
    os.makedirs(out, exist_ok=True)
    tmp = tempfile.mkdtemp()
    # في وضع النص فقط نرسم الصفحات بدقة صغيرة لقياس الحبر والمقاس فقط، ولا نحفظ صوراً
    subprocess.run(['pdftoppm', '-png', '-scale-to-x', '144' if text_only else str(a.width), '-scale-to-y', '-1', pdf, os.path.join(tmp, 'pg')], check=True)
    files = sorted(glob.glob(os.path.join(tmp, 'pg-*.png')), key=lambda p: int(re.search(r'(\d+)\.png$', p).group(1)))
    n = len(files)
    if n == 0:
        raise RuntimeError(f'لم ينتج pdftoppm أي صفحات من PDF: {pdf}. تحقق من أن الملف PDF سليم وغير محمي بكلمة مرور.')
    W, H = Counter(Image.open(f).size for f in files).most_common(1)[0][0]
    if text_only: W, H = a.width, round(a.width * H / W)
    per = a.cols * a.rows; sheets = 0 if text_only else (n + per - 1) // per
    for s in range(sheets):
        sheet = Image.new('RGB', (W * a.cols, H * a.rows), 'white')
        for k in range(per):
            i = s * per + k
            if i >= n: break
            im = Image.open(files[i]).convert('RGB')
            if im.size != (W, H):
                im.thumbnail((W, H)); bg = Image.new('RGB', (W, H), 'white'); bg.paste(im, ((W - im.width) // 2, 0)); im = bg
            sheet.paste(im, ((k % a.cols) * W, (k // a.cols) * H))
        sheet.save(os.path.join(out, f's{s + 1}.jpg'), 'JPEG', quality=a.quality, optimize=True)
    ink = []
    for f in files:
        g = Image.open(f).convert('L').resize((72, 100))
        # متوافق مع Pillow القديم والجديد من دون تحذير getdata المهجور.
        px = list(g.get_flattened_data()) if hasattr(g, 'get_flattened_data') else list(g.getdata())
        ink.append(sum(1 for v in px if v < 200) / len(px))
    shutil.rmtree(tmp, ignore_errors=True)
    text, blocks, headings, bad = extract_text(pdf, n)
    ocr_pages = ocr_missing(pdf, text, ink, bad)
    if bad: print(f'  صفحات نصها مقطّع: {len(bad)}، أُعيدت بالتعرف الضوئي: {len([p for p in ocr_pages if p in bad])}')
    damaged = []
    try:
        from arabic_text import text_to_blocks, strip_damage, DAMAGE
        # صحح كل النصوص عند تفعيل AI_CORRECT، وليس صفحات OCR فقط؛ فبعض ملفات
        # PDF تحتوي نصاً مضمناً لكنه مليء بأخطاء الترميز أو الإملاء.
        correction_targets = set(ocr_pages)
        if AI_CORRECT: correction_targets.update(int(k) for k, v in text.items() if v and len(v.strip()) >= 20)
        for pg in sorted(correction_targets):
            if AI_CORRECT and text.get(str(pg), '').strip():
                text[str(pg)] = _ai_correct_text(text[str(pg)])
            if pg in ocr_pages or AI_CORRECT:
                blocks[str(pg)] = text_to_blocks(text[str(pg)])
        # ما لم يُقرأ بالتعرف الضوئي: نسجّل الصفحات التالفة ثم ننظف نصها (حذف الرموز التالفة وإصلاح ازدواج الهمزة)
        for k in list(text):
            if int(k) in ocr_pages: continue
            if DAMAGE in text[k]: damaged.append(int(k))
            text[k] = strip_damage(text[k])
            if k in blocks: blocks[k] = [(kind, strip_damage(x)) for kind, x in blocks[k]]
    except Exception as e: print('تعذر تنظيف النص:', e, file=sys.stderr)
    damaged.sort()
    if damaged: print(f'  تنبيه: {len(damaged)} صفحة ترميز خطها تالف ولم يُقرأ نصها بالتعرف الضوئي (يلزم tesseract-ocr-ara): {damaged[:15]}')
    # البيانات الصغيرة (العنوان والفهرس...) داخل التطبيق، أما النص الكامل فملف منفصل يُحمَّل عند فتح الكتاب فقط
    meta = dict(meta_base, count=n, offset=int(side.get('offset', 0)), size=[W, H], sheet={'cols': a.cols, 'rows': a.rows},
                sample=False, textOnly=bool(text_only), toc=(side.get('toc') or auto_toc(headings)), ocr=ocr_pages, damaged=damaged)
    json.dump(meta, open(os.path.join(out, 'book.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    # الملف JSON فعلياً، لذلك يجب أن تكون لاحقته .json حتى يتعرف عليه
    # TypeScript وMetro داخل React Native. كانت .yml تسبب TS2307 عند البناء.
    json.dump({'text': text, 'blocks': blocks}, open(os.path.join(out, 'data.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    imgs = ', '.join(f"require('./s{s + 1}.jpg')" for s in range(sheets))
    open(os.path.join(out, 'index.js'), 'w', encoding='utf-8').write(
        "// مُولَّد تلقائياً. لا تعدّله يدوياً.\nimport meta from './book.json';\n\nexport default { ...meta, images: [" + imgs + "], data: require('./data.json') };\n")
    # فحص أساسي قبل اعتماد الكتاب.
    if n < 1 or not os.path.isfile(os.path.join(out, 'book.json')) or not os.path.isfile(os.path.join(out, 'data.json')):
        raise RuntimeError('لم يتم إنشاء مخرجات كاملة للكتاب')
    shutil.rmtree(final_out, ignore_errors=True)
    os.replace(out, final_out)
    return n, sheets

os.makedirs(a.out, exist_ok=True)
wanted = {}   # id -> (pdf, grade, title, side)
for pdf in sorted(glob.glob(os.path.join(a.books, '*', '*.pdf'))):
    grade = os.path.basename(os.path.dirname(pdf)); stem = os.path.splitext(os.path.basename(pdf))[0]
    bid = f"{grade}-{hashlib.sha1(stem.encode('utf-8')).hexdigest()[:8]}"
    side = {}
    sp = os.path.splitext(pdf)[0] + '.json'
    if os.path.exists(sp):
        try: side = json.load(open(sp, encoding='utf-8'))
        except Exception as e: print('تجاهل ملف إعداد تالف:', sp, e)
    if GRADES_ONLY and grade not in GRADES_ONLY: continue   # صف غير مفعّل: يبقى ملفه في المستودع ولا يُنشر
    wanted[bid] = (pdf, grade, stem, side)

# احذف كتباً لم يعد لها مصدر
for d in glob.glob(os.path.join(a.out, '*', 'book.json')):
    bid = os.path.basename(os.path.dirname(d))
    if bid not in wanted: shutil.rmtree(os.path.dirname(d)); print('حُذف:', bid)

failed = 0
for bid, (pdf, grade, title, side) in wanted.items():
    out = os.path.join(a.out, bid); stamp = f"{VERSION}:ai={int(AI_CORRECT)}:{AI_MODEL}:{'T' if grade in TEXT_ONLY else 'I'}:{a.width}:{a.quality}:{a.cols}x{a.rows}:{sha1(pdf)}:{json.dumps(side, sort_keys=True, ensure_ascii=False)}"
    sf = os.path.join(out, '.stamp')
    if os.path.exists(sf) and open(sf, encoding='utf-8').read() == stamp and os.path.exists(os.path.join(out, 'book.json')):
        print('بلا تغيير:', bid, title); continue
    try:
        meta_base = {'id': bid, 'title': side.get('title', title), 'subject': side.get('subject', title), 'grades': [grade]}
        if side.get('contentBookId'):  # يربط الكتاب بكتاب أسئلته صراحة (اختياري) لاختبار التظليلات
            meta_base['contentBookId'] = side['contentBookId']
        n, sheets = convert(pdf, out, meta_base, side, text_only=(grade in TEXT_ONLY))
        open(sf, 'w', encoding='utf-8').write(stamp)
        print(f'تم: {bid} {title} -> {n} صفحة، {sheets} ورقة')
    except Exception as e:
        failed += 1
        shutil.rmtree(out + '.building', ignore_errors=True)
        print(f'::error file={pdf}::فشل تحويل الكتاب {title}: {e}', file=sys.stderr)
        traceback.print_exc()

# السجل: مرتب بالصف ثم بالعنوان
items = []
for d in glob.glob(os.path.join(a.out, '*', 'book.json')):
    m = json.load(open(d, encoding='utf-8')); items.append((m['grades'][0], m['title'], os.path.basename(os.path.dirname(d))))
lines = ['// ملف مُولَّد تلقائياً. كل كتاب في مجلده، والكتاب غير الموجود يُتجاهل بصمت.', 'export const PDF_BOOKS = [];', 'let b;']
for _, _, bid in sorted(items):
    lines.append(f"try {{ b = require('./{bid}'); if (b && b.default) PDF_BOOKS.push(b.default); }} catch (e) {{}}")
lines += ['', "export const getPdfBooks = (gradeId) => PDF_BOOKS.filter((b) => b.grades === 'all' || b.grades.includes(gradeId));", '']
open(os.path.join(a.out, 'index.js'), 'w', encoding='utf-8').write('\n'.join(lines))
print(f'المجموع: {len(items)} كتاب، فشل {failed}')
sys.exit(1 if failed else 0)
