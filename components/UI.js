import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Pressable, Text, TextInput, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { tap } from '../utils/feedback';
import { isLatin } from '../utils/arabic';
import { fixNumbers } from '../utils/numfmt';
import { MIN_TEXT } from '../theme';

export function Txt({ size = 16, weight = '400', color, style, children, compact = false, ...p }) {
  const { theme, scale } = useApp();
  // نص إنجليزي في أغلبه: يُعرض من اليسار إلى اليمين حتى لا تختلط علامات الترقيم.
  const plain = typeof children === 'string' ? children : (Array.isArray(children) && children.every((c) => typeof c === 'string' || typeof c === 'number') ? children.join('') : null);
  const ltr = plain !== null && isLatin(plain);
  // الأعداد المجمَّعة بمسافات تبقى من اليسار إلى اليمين (7 000 000 000)، فلا تنعكس مجموعاتها داخل الفقرة العربية.
  const shown = typeof children === 'string' ? fixNumbers(children) : (Array.isArray(children) ? children.map((c) => (typeof c === 'string' ? fixNumbers(c) : c)) : children);
  return (
    <Text {...p} style={[{ fontSize: scale(compact ? size : Math.max(size, MIN_TEXT)), fontWeight: weight, color: color || theme.text, textAlign: ltr ? 'left' : 'right', writingDirection: ltr ? 'ltr' : 'rtl' }, style]}>
      {shown}
    </Text>
  );
}

export const Row = ({ style, children }) => <View style={[{ flexDirection: 'row-reverse', alignItems: 'center' }, style]}>{children}</View>;

export function Card({ style, children }) {
  const { theme } = useApp();
  // بطاقة بحواف ناعمة وظل خفيف (الظل لا يحمل معلومة، فيبقى الحد للتباين)
  return <View style={[{ backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1, borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 1 }, style]}>{children}</View>;
}

export function Btn({ title, onPress, kind = 'primary', disabled }) {
  const { theme } = useApp();
  const primary = kind === 'primary';
  const danger = kind === 'danger'; // إجراء لا رجعة فيه: محيط أحمر
  const accent = danger ? theme.danger : theme.primary;
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={title} accessibilityState={{ disabled: !!disabled }}
      disabled={disabled} onPress={() => { tap(); if (onPress) onPress(); }}
      style={({ pressed }) => ({ backgroundColor: primary ? theme.primary : 'transparent', borderColor: accent, borderWidth: 1.5, borderRadius: 14, minHeight: 50, paddingVertical: 14, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.45 : (pressed ? 0.82 : 1), marginTop: 8 })}>
      <Txt weight="700" color={primary ? theme.onPrimary : accent} style={{ textAlign: 'center' }}>{title}</Txt>
    </Pressable>
  );
}

export function Chip({ label, active, onPress, a11yLabel }) {
  const { theme } = useApp();
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={a11yLabel || label} accessibilityState={{ selected: !!active }} onPress={() => { tap(); if (onPress) onPress(); }}
      style={({ pressed }) => ({ minWidth: 52, minHeight: 44, justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1.5, borderColor: active ? theme.primary : theme.border, backgroundColor: active ? theme.primary : theme.card, marginLeft: 8, marginBottom: 8, alignItems: 'center', opacity: pressed ? 0.8 : 1 })}>
      <Txt weight="700" color={active ? theme.onPrimary : theme.text} style={{ textAlign: 'center' }}>{label}</Txt>
    </Pressable>
  );
}

// شارة صغيرة للمعلومة (نوع السؤال، مستواه): نص مقروء دائماً، والأيقونة زينة
export function Pill({ label, icon, a11yLabel }) {
  const { theme } = useApp();
  return (
    <View accessible accessibilityLabel={a11yLabel || label} style={{ flexDirection: 'row-reverse', alignItems: 'center', borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 3, marginLeft: 6, marginBottom: 4 }}>
      {icon ? <Txt size={12} style={{ marginStart: 4 }}>{icon}</Txt> : null}
      <Txt size={12} weight="700" color={theme.sub}>{label}</Txt>
    </View>
  );
}

export function Field({ label, latin, ...p }) {
  const { theme, scale } = useApp();
  // حقل الإجابة الإنجليزية يُكتب من اليسار. يُحدَّد بخاصية latin أو مما كُتب فيه.
  const ltr = latin !== undefined ? latin : isLatin(p.value);
  return (
    <View style={{ marginBottom: 14 }}>
      <Txt weight="700" style={{ marginBottom: 6 }}>{label}</Txt>
      <TextInput
        {...p} accessibilityLabel={label} placeholderTextColor={theme.sub}
        style={{ borderWidth: 1.5, borderColor: theme.border, backgroundColor: theme.card, color: theme.text, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: scale(16), textAlign: ltr ? 'left' : 'right', writingDirection: ltr ? 'ltr' : 'rtl' }}
        autoCapitalize="none" autoCorrect={ltr ? p.autoCorrect : false}
      />
    </View>
  );
}

// عنوان قسم يُعلن لقارئ الشاشة كعنوان.
export const H = ({ children, size = 20, style }) => <Txt size={size} weight="800" accessibilityRole="header" style={[{ marginTop: 10, marginBottom: 8 }, style]}>{children}</Txt>;

// شريط تقدم: النسبة تُعلن نصاً أيضاً، فلا يعتمد الفهم على اللون وحده.
export function Bar({ percent, label, color, height = 10 }) {
  const { theme } = useApp();
  const p = Math.max(0, Math.min(100, Math.round(percent || 0)));
  const anim = useRef(new Animated.Value(p)).current;
  const reduce = useRef(false);
  useEffect(() => { AccessibilityInfo.isReduceMotionEnabled().then((v) => { reduce.current = !!v; }).catch(() => {}); }, []);
  // امتلاء تدريجي ناعم، ويتوقف إن فعّل الطالب «تقليل الحركة» في جهازه.
  useEffect(() => {
    if (reduce.current) anim.setValue(p);
    else Animated.timing(anim, { toValue: p, duration: 600, useNativeDriver: false }).start();
  }, [p]);
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={`${label ? `${label}: ` : ''}${p} بالمئة`} accessibilityValue={{ min: 0, max: 100, now: p }}
      style={{ height, borderRadius: height / 2, backgroundColor: theme.border, overflow: 'hidden', marginVertical: 6 }}>
      <Animated.View style={{ height, width: anim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }), backgroundColor: color || theme.primary, borderRadius: height / 2 }} />
    </View>
  );
}

// بطاقة قابلة للضغط بتسمية واضحة لقارئ الشاشة.
export function Tile({ title, sub, icon, onPress, label, color }) {
  const { theme } = useApp();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label || `${title}. ${sub || ''}`} onPress={() => { tap(); if (onPress) onPress(); }} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
      <Card style={color ? { borderColor: color, borderWidth: 2 } : null}>
        <Row>
          {icon ? <Txt size={30} style={{ marginLeft: 12 }}>{icon}</Txt> : null}
          <View style={{ flex: 1 }}>
            <Txt size={19} weight="800">{title}</Txt>
            {sub ? <Txt color={theme.sub} style={{ marginTop: 2 }}>{sub}</Txt> : null}
          </View>
        </Row>
      </Card>
    </Pressable>
  );
}

// زر رجوع نصي موحّد.
export function Back({ onPress, label = 'رجوع' }) {
  const { theme } = useApp();
  // النص الظاهر دائماً «رجوع» (قصير وموحّد)؛ الوجهة الكاملة (إلى الرئيسية...) لقارئ الشاشة فقط.
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => { tap(); if (onPress) onPress(); }} hitSlop={8}
      style={({ pressed }) => ({ alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, marginBottom: 6, borderRadius: 22, backgroundColor: `${theme.primary}${pressed ? '30' : '18'}` })}>
      <Row style={{ alignItems: 'center' }}>
        <Txt color={theme.primary} weight="800" style={{ marginLeft: 6 }}>→</Txt>
        <Txt color={theme.primary} weight="700">رجوع</Txt>
      </Row>
    </Pressable>
  );
}

// لون نص مقروء فوق خلفية بلون معين (للأغلفة المشتراة).
export function readableOn(hex) {
  const h = String(hex || '').replace('#', '');
  if (h.length !== 6) return '#FFFFFF';
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? '#111111' : '#FFFFFF';
}

// قسم قابل للطي: العنوان زر يعلن حالته (مفتوح أو مطوي) لقارئ الشاشة.
export function Collapsible({ title, sub, icon, open, onToggle, children }) {
  const { theme } = useApp();
  return (
    <View>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: !!open }} accessibilityLabel={`${title}، ${open ? 'مفتوح' : 'مطوي'}${sub ? `. ${sub}` : ''}`} accessibilityHint="اضغط للفتح أو الطي" onPress={() => { tap(); if (onToggle) onToggle(); }}>
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Txt size={19} weight="800">{`${icon ? `${icon} ` : ''}${title}`}</Txt>
              {sub ? <Txt color={theme.sub}>{sub}</Txt> : null}
            </View>
            <Txt size={20} color={theme.primary}>{open ? '▲' : '▼'}</Txt>
          </Row>
        </Card>
      </Pressable>
      {open ? children : null}
    </View>
  );
}

// حالة فراغ ودودة: رمز وجملة بدل بطاقة رمادية.
export function Empty({ icon = '🌱', text, sub }) {
  const { theme } = useApp();
  return (
    <Card style={{ alignItems: 'center', paddingVertical: 22 }}>
      <Txt size={36} style={{ textAlign: 'center' }}>{icon}</Txt>
      <Txt weight="700" style={{ textAlign: 'center', marginTop: 4 }}>{text}</Txt>
      {sub ? <Txt color={theme.sub} style={{ textAlign: 'center', marginTop: 2 }}>{sub}</Txt> : null}
    </Card>
  );
}

// عنوان مجموعة داخل شاشة: أيقونة وعنوان وشرح قصير، تتبعه عناصرها.
export function Section({ icon, title, hint, children }) {
  const { theme } = useApp();
  return (
    <View style={{ marginTop: 16 }}>
      <Txt size={20} weight="800" accessibilityRole="header">{`${icon ? `${icon} ` : ''}${title}`}</Txt>
      {hint ? <Txt size={13} color={theme.sub} style={{ marginBottom: 4 }}>{hint}</Txt> : null}
      <View style={{ height: 8 }} />
      {children}
    </View>
  );
}

// شبكة أزرار بعمودين: لكل زر أيقونة وعنوان وتلميح اختياري. primary: زر مميّز.
export function ActionGrid({ items }) {
  const { theme } = useApp();
  return (
    <View style={{ flexDirection: 'row-reverse', flexWrap: 'wrap', marginHorizontal: -4 }}>
      {items.filter(Boolean).map((it) => (
        <Pressable key={it.label} disabled={!!it.disabled} accessibilityRole="button" accessibilityState={{ disabled: !!it.disabled }}
          accessibilityLabel={it.hint ? `${it.label}. ${it.hint}` : it.label} onPress={() => { tap(); if (it.onPress) it.onPress(); }}
          style={{ width: '48%', margin: '1%', minHeight: 88, borderRadius: 14, borderWidth: 1.5, borderColor: it.primary ? theme.primary : theme.border, backgroundColor: it.primary ? theme.primary : theme.card, alignItems: 'center', justifyContent: 'center', padding: 10, opacity: it.disabled ? 0.5 : 1 }}>
          <Txt size={26} style={{ textAlign: 'center' }}>{it.icon}</Txt>
          <Txt weight="700" size={14} color={it.primary ? theme.onPrimary : theme.text} style={{ textAlign: 'center' }}>{it.label}</Txt>
          {it.hint ? <Txt size={12} color={it.primary ? theme.onPrimary : theme.sub} style={{ textAlign: 'center' }}>{it.hint}</Txt> : null}
        </Pressable>
      ))}
    </View>
  );
}

// صف تنقل بسهم: لقوائم الإعدادات.
export function NavRow({ icon, title, sub, onPress }) {
  const { theme } = useApp();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${title}${sub ? `. ${sub}` : ''}`} onPress={() => { tap(); if (onPress) onPress(); }} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
      <Card>
        <Row>
          <Txt size={28} style={{ marginLeft: 12 }}>{icon}</Txt>
          <View style={{ flex: 1 }}>
            <Txt size={18} weight="800">{title}</Txt>
            {sub ? <Txt size={13} color={theme.sub}>{sub}</Txt> : null}
          </View>
          <Txt size={22} color={theme.primary}>‹</Txt>
        </Row>
      </Card>
    </Pressable>
  );
}
