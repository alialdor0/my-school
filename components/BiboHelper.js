import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { BIBO_HELP, helpSpeech } from '../utils/biboSays';
import { autoPolicy, ctxKind } from '../utils/biboPolicy';
import { playBiboSound } from '../utils/biboSound';
import { speakNow } from '../utils/speak';
import { DEFAULT_RATE, speakOnce, stopSpeaking } from '../utils/tts';
import BiboCharacter from './BiboCharacter';
import { Btn, Chip, H, Row, Txt } from './UI';

// بيبو المعلم في كل شاشة: زر عائم صغير يفتح لوحة تشرح الشاشة الحالية وتعطي نصائح واختصارات.
// عند أول فتح للرئيسية يعرّف بيبو بنفسه مرة واحدة. يُخفى في أثناء الاختبار (له مساعدته الخاصة)،
// ويمكن إيقافه من الإعدادات.
export default function BiboHelper({ ctx, hidden, onAction }) {
  const { theme, settings, updateSettings } = useApp();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(null); // null | 'intro' | 'ctx'
  const [tip, setTip] = useState(null);
  const enabled = settings.biboHelper !== false;
  const prev = useRef(null); const seen = useRef({}); const tipTimer = useRef(null);
  const cur = BIBO_HELP[ctx] || BIBO_HELP.home;

  // عند الانتقال إلى شاشة أخرى: صوت قصير وفقاعة نصيحة، بحسب مستوى بيبو (سياسة تقلل الظهور وتمنع التداخل مع قارئ الشاشة).
  useEffect(() => {
    const changed = prev.current !== null && prev.current !== ctx;
    prev.current = ctx;
    if (!changed || hidden || !enabled) { if (hidden) setTip(null); return undefined; }
    let cancelled = false;
    AccessibilityInfo.isScreenReaderEnabled().then((reader) => {
      if (cancelled) return;
      const p = autoPolicy({ level: settings.biboLevel, reader: !!reader, withReader: !!settings.biboSoundWithReader, speakOn: !!settings.biboSpeak, kind: ctxKind(ctx) });
      if (p.sound && settings.sfx !== false) playBiboSound(cur.state);
      if (p.tip && !seen.current[ctx]) {
        seen.current[ctx] = true; setTip(cur.intro);
        if (tipTimer.current) clearTimeout(tipTimer.current);
        tipTimer.current = setTimeout(() => setTip(null), 6000);
      }
      if (p.speak) speakOnce(cur.intro, settings.voiceRate || DEFAULT_RATE);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [ctx, hidden]);
  useEffect(() => () => { if (tipTimer.current) clearTimeout(tipTimer.current); }, []);

  useEffect(() => { if (enabled && !settings.biboIntroSeen && !hidden) setOpen('intro'); }, []);
  const help = open === 'intro' ? BIBO_HELP.intro : (BIBO_HELP[ctx] || BIBO_HELP.home);
  const close = () => { stopSpeaking(); if (open === 'intro') updateSettings({ biboIntroSeen: true }); setOpen(null); };
  const act = (key) => { close(); if (onAction) onAction(key); };

  if (!enabled && open !== 'intro') return null;
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
      {!hidden && enabled ? (
        <View pointerEvents="box-none" style={{ position: 'absolute', bottom: 10, end: 10, alignItems: 'flex-end' }}>
          {tip ? (
            <Pressable accessibilityRole="button" accessibilityLabel={`بيبو يقول: ${tip}`} onPress={() => { setTip(null); setOpen('ctx'); }}
              style={{ maxWidth: 240, marginBottom: 6, padding: 10, borderRadius: 14, borderWidth: 1, borderColor: theme.accent, backgroundColor: theme.card }}>
              <Txt size={13}>{tip}</Txt>
            </Pressable>
          ) : null}
          <BiboCharacter state={cur.state} silent size={56} onPress={() => { setTip(null); setOpen('ctx'); }}
            pressLabel=". اسأل بيبو" />
        </View>
      ) : null}
      <Modal visible={!!open} transparent animationType="slide" onRequestClose={close}>
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          {/* الخلفية المعتمة منفصلة عن اللوحة (ليست أباً لها)، حتى لا يجمع قارئ الشاشة اللوحة كلها في عنصر واحد ولا تبتلع النقرات */}
          <Pressable accessible={false} importantForAccessibility="no" onPress={close}
            style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.45)' }} />
          <View accessibilityViewIsModal onAccessibilityEscape={close}
            style={{ backgroundColor: theme.bg, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '82%', paddingHorizontal: 18, paddingTop: 12, paddingBottom: insets.bottom + 18 }}>
            <Row style={{ justifyContent: 'flex-end' }}><Chip label="✕ إغلاق" a11yLabel="إغلاق لوحة بيبو" onPress={close} /></Row>
            <ScrollView keyboardShouldPersistTaps="handled">
              <BiboCharacter state={help.state} size={84} message={help.intro} style={{ marginBottom: 10 }} />
              <H size={20} style={{ marginTop: 4 }}>{help.title}</H>
              {(open === 'intro' ? help.tips : help.tips.slice(0, 2)).map((t, i) => <Txt key={i} style={{ marginBottom: 6 }}>{`• ${t}`}</Txt>)}
              {help.actions.length ? <Row style={{ flexWrap: 'wrap', marginTop: 6 }}>{help.actions.map((a) => <Chip key={a.key} label={a.label} onPress={() => act(a.key)} />)}</Row> : null}
              <Btn title="🔊 اسمع بيبو" kind="outline" onPress={() => speakNow(helpSpeech(help), settings.voiceRate || DEFAULT_RATE)} />
              <Btn title="إغلاق" onPress={close} />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
