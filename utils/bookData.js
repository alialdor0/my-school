// نص الكتاب الكامل ملف JSON يُحمَّل عند فتح الكتاب فقط.
// يدعم البيانات المضمنة مباشرة من Metro وExpo Asset.
import { Asset } from 'expo-asset';

const cache = {};
export async function loadBookData(book) {
  if (cache[book.id]) return cache[book.id];
  // Metro يعيد كائن JSON مباشرة، وليس رقم Asset.
  if (book.data && typeof book.data === 'object' && (book.data.text || book.data.blocks)) {
    cache[book.id] = book.data;
    return book.data;
  }
  if (!book.data) throw new Error('بيانات الكتاب غير موجودة');
  const asset = Asset.fromModule(book.data);
  await asset.downloadAsync();
  const res = await fetch(asset.localUri || asset.uri);
  if (!res.ok) throw new Error(`تعذر تحميل بيانات الكتاب (${res.status})`);
  const data = await res.json();
  if (!data || typeof data !== 'object') throw new Error('بيانات الكتاب غير صالحة');
  cache[book.id] = data;
  return data;
}
