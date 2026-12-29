// خلط جديد لكل محاولة: يثبت ترتيب الخيارات أثناء المحاولة الواحدة، ويتغير في التالية فلا يحفظ الطالب مكان الإجابة.
let salt = Math.random().toString(36).slice(2);
export const newShuffle = () => { salt = Math.random().toString(36).slice(2); return salt; };
export const salted = (id) => `${id}:${salt}`;
