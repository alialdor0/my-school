import AsyncStorage from '@react-native-async-storage/async-storage';

export async function loadJSON(key, fallback = null) {
  try { const raw = await AsyncStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
}
export async function saveJSON(key, value) {
  try { await AsyncStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
// كتابة تُبلغ بالفشل (للحفظ الأساسي): ترمي خطأ بدل ابتلاعه.
export async function saveJSONStrict(key, value) {
  const text = JSON.stringify(value);
  await AsyncStorage.setItem(key, text);
  return text.length; // الحجم بالأحرف، لمراقبة نمو البيانات (utils/storageGuard.js)
}

// واجهة غير متزامنة بسيطة فوق AsyncStorage لوحدة الحفظ المجزّأ (utils/shardedStore.js).
export const storageAdapter = {
  get: (key) => AsyncStorage.getItem(key),
  set: (key, text) => AsyncStorage.setItem(key, text),
  remove: (key) => AsyncStorage.removeItem(key),
};
