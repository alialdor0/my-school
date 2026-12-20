import React from 'react';
import { ScrollView } from 'react-native';
import { Back, H } from '../components/UI';
import { ToolsList } from '../components/HomeTools';

// «تدرّب»: كل أدوات التدريب ومعرفة المستوى في مكان واحد بدل بعثرتها في الرئيسية.
export default function Practice({ onBack, onOpen, openErrors, rescue }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 96 }}>
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <H accessibilityRole="header">تدرّب وتعرّف على مستواك</H>
      <ToolsList openErrors={openErrors} rescue={rescue} setSub={onOpen} />
    </ScrollView>
  );
}
