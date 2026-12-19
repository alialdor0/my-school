// أين يظهر الشريط العلوي (الجواهر والمتجر والإعدادات) وزر بيبو العائم؟
// الشريط في الرئيسية وحدها (وفي «ملفي» يوجد صفا المتجر والإعدادات)، ويختفي في الكتب والملخصات والاختبارات وكل شاشة فرعية.
// بيبو لا يظهر فوق شاشة فرعية أو ملخص أو اختبار، فلا يغطي المحتوى.
export const showTopBar = ({ tab, sub, summary, run, pending } = {}) => tab === 'home' && !sub && !summary && !run && !pending;
export const showBiboHelper = ({ sub, summary, run, pending } = {}) => !sub && !summary && !run && !pending;
