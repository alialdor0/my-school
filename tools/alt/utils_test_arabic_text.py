"""اختبارات استخراج النص العربي من الكتب. التشغيل من جذر المشروع:
    python3 -m unittest discover -s tools -p "test_*.py" -v
تحتاج pdfminer.six فقط، ولا تحتاج ملفات PDF."""
import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arabic_text as A


class Marks(unittest.TestCase):
    def test_presentation_diacritics_are_marks(self):
        # شدة مع ضمة بصيغة عرض (FC61) وفتحة معزولة (FE76): علامات لا حروف
        for ch in ('\ufc61', '\ufe76', '\ufe7c', '\u064e'):
            self.assertTrue(A._is_mark(ch), hex(ord(ch)))
        for ch in ('ب', '\ufe92', 'a', ' '):
            self.assertFalse(A._is_mark(ch), hex(ord(ch)))

    def test_diacritic_ligature_does_not_split_a_word(self):
        # «النبيّ» تخرج من الملف: ا ل ن ب [شدة+ضمة] ي. التطبيع القديم كان يعطي «النب ي»
        self.assertEqual(A._finish('النب\ufc61ي'), 'النبي')
        self.assertEqual(A._finish('\ufef3\ufeeb\ufe98\ufe7c\ufee2'), 'يهتم')   # ي ه ت + شدة + م بصيغ العرض


class QuranDetection(unittest.TestCase):
    def test_ordinary_text_in_presentation_forms_b_is_kept(self):
        # النص العادي بصيغ العرض «ب» (FE70-FEFF) ليس خطاً قرآنياً. كانت الصفحة كلها تستبدل بملاحظة
        self.assertEqual(A._post(A._finish('ﻓﺮض اﷲ اﻟﺼﻼة')), 'فرض الله الصلاة')
        self.assertEqual(A._finish('اﻟﺪرس اﻟﺮاﺑﻊ'), 'الدرس الرابع')

    def test_forms_a_soup_is_a_quran_note(self):
        self.assertEqual(A._finish('\ufb51\ufb52\ufb53\ufb54\ufb55\ufb56'), A.QURAN_NOTE)

    def test_quran_font_names(self):
        for n in ('qcf_p001', 'kfgqpcuthmanictahanaskh', 'uthmanictahafs', 'me_quran', 'amiriquran'):
            self.assertTrue(A.QURAN_FONT.search(n), n)
        for n in ('albayan-bold', 'arial-boldmt', 'axtyasminelight', 'times-bold', 'geezapro'):
            self.assertFalse(A.QURAN_FONT.search(n), n)


class Damage(unittest.TestCase):
    CLEAN = 'النباتات الزهرية تتكاثر عن طريق البذور وتحتوي على أزهار ملونة. ' * 4
    DAMAGED = 'الن\ufffdب\ufffdت\ufffdت الزه\ufffdرية تتك\ufffdثر عن طريق الب\ufffdذور وتحتوي على أزه\ufffdر. ' * 4

    def test_damage_ratio(self):
        self.assertEqual(A.damage_ratio(self.CLEAN), 0)
        self.assertGreater(A.damage_ratio(self.DAMAGED), 0.05)
        self.assertEqual(A.damage_ratio(''), 0)

    def test_damaged_page_is_garbled_and_worse_than_clean(self):
        self.assertFalse(A.is_garbled(self.CLEAN))
        self.assertTrue(A.is_garbled(self.DAMAGED))
        self.assertGreater(A.text_quality(self.DAMAGED)[0], A.text_quality(self.CLEAN)[0])

    def test_short_damaged_text_is_still_flagged(self):
        self.assertTrue(A.is_garbled('الن\ufffdب\ufffdت\ufffdت الزه\ufffdرية'))
        self.assertFalse(A.is_garbled('الباب الأول'))

    def test_strip_damage(self):
        self.assertEqual(A.strip_damage('اأقراأ واأتعلم'), 'أقرأ وأتعلم')
        self.assertEqual(A.strip_damage('اإنسان'), 'إنسان')
        self.assertEqual(A.strip_damage('توؤكل'), 'تؤكل')
        self.assertEqual(A.strip_damage('ب\ufffdألوان'), 'بألوان')
        # كلمات سليمة لا تتأثر
        for w in ('الأرض', 'الإنسان', 'يئس', 'مؤمن', 'سؤال', 'ماء'):
            self.assertEqual(A.strip_damage(w), w)


if __name__ == '__main__':
    unittest.main()
