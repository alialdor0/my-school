import { I18nManager } from 'react-native';
import { registerRootComponent } from 'expo';
import App from './App';
import { ensureLtrLayout, reloadApp } from './utils/rtl';
import { loadJSON, saveJSON } from './utils/storage';

// قبل أول رسم: نمنع RTL الأصلي حتى لا ينقلب الترتيب اليدوي على الهواتف العربية (انظر utils/rtl.js).
ensureLtrLayout({ I18nManager, loadJSON, saveJSON, reload: reloadApp }).catch(() => {});

registerRootComponent(App);
