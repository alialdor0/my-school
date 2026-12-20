// اختياري: يفعّل الاستيراد الكسول في Metro فلا تُنفَّذ وحدات كتب الصفوف الأخرى عند فتح التطبيق.
// إن فشلت خطوة EAS Update بعد رفعه فاحذف هذا الملف وحده وسيعود كل شيء كما كان.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.transformer = {
  ...config.transformer,
  getTransformOptions: async () => ({ transform: { experimentalImportSupport: false, inlineRequires: true } }),
};

module.exports = config;
