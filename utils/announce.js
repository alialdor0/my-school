// إعلان نصي لقارئ الشاشة، ولا يتعطل شيء إن لم يكن متاحاً.
import { AccessibilityInfo } from 'react-native';

export const announce = (text) => { try { AccessibilityInfo.announceForAccessibility(text); } catch (e) {} };
