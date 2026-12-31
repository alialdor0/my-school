// المراحل والصفوف في العراق.
export const STAGES = [
  { id: 'primary', name: 'ابتدائية', grades: ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'].map((n, i) => ({ id: `p${i + 1}`, name: `${n} الابتدائي` })) },
  { id: 'middle', name: 'متوسطة', grades: ['الأول', 'الثاني', 'الثالث'].map((n, i) => ({ id: `m${i + 1}`, name: `${n} المتوسط` })) },
  // الإعدادية تبدأ من الرابع، ولكل صف فرعان. رمز الأدبي h4..h6 والعلمي h4s..h6s.
  { id: 'prep', name: 'إعدادية', grades: ['الرابع', 'الخامس', 'السادس'].flatMap((n, i) => [
    { id: `h${i + 4}s`, name: `${n} العلمي`, branch: 'scientific', tag: '🔬 رياضيات وفيزياء وكيمياء وأحياء، مع المواد المشتركة' },
    { id: `h${i + 4}`, name: `${n} الأدبي`, branch: 'literary', tag: '📜 تاريخ وجغرافية واجتماع ورياضيات، مع المواد المشتركة' },
  ]) },
];
export const SECTIONS = ['أ', 'ب', 'ج', 'د', 'هـ'];
export const findGrade = (gradeId) => {
  for (const s of STAGES) { const g = s.grades.find((x) => x.id === gradeId); if (g) return { stage: s, grade: g }; }
  return null;
};
