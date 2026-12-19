// «+2 🪶» يرتفع ويختفي عند كسب ريش. زخرفي (لا يقرؤه قارئ الشاشة، فالبطاقة تذكر الريش)، ويتوقف مع «تقليل الحركة».
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated } from 'react-native';
import { useApp } from '../context/AppContext';

export default function FeatherPop({ pop }) {
  const { theme, settings } = useApp();
  const v = useRef(new Animated.Value(0)).current;
  const [still, setStill] = useState(false);
  useEffect(() => {
    let on = true;
    AccessibilityInfo.isReduceMotionEnabled().then((r) => { if (on) setStill(!!r); }).catch(() => {});
    return () => { on = false; };
  }, []);
  const off = still || (settings && settings.biboMotion === 'off');
  useEffect(() => {
    if (!pop || off) return;
    v.setValue(0);
    Animated.timing(v, { toValue: 1, duration: 1000, useNativeDriver: true }).start();
  }, [pop && pop.k, off]);
  if (!pop || off) return null;
  return (
    <Animated.Text accessibilityElementsHidden importantForAccessibility="no" pointerEvents="none"
      style={{ position: 'absolute', top: -4, start: 0, fontWeight: '800', fontSize: 15, color: theme.accentText, opacity: v.interpolate({ inputRange: [0, 0.15, 0.8, 1], outputRange: [0, 1, 1, 0] }),
        transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -30] }) }] }}>{`+${pop.gain} 🪶`}</Animated.Text>
  );
}
