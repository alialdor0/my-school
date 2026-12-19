// نص الكتاب الكامل ملف منفصل (data.yml) يُحمَّل عند فتح الكتاب فقط، حتى لا يُحشر نص كل الكتب في ملف التطبيق.
import { Asset } from 'expo-asset';

const cache = {};
export async function loadBookData(book) {
  if (cache[book.id]) return cache[book.id];
  const asset = Asset.fromModule(book.data);
  await asset.downloadAsync();
  const res = await fetch(asset.localUri || asset.uri);
  const data = await res.json();
  cache[book.id] = data;
  return data;
}
