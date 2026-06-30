import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '@/theme/tokens';
import { Serif, Body } from '@/components/ui/kit';

const c = theme.color;

export default function Messages() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.wrap, { paddingTop: insets.top }]}>
      <View style={s.badge}><Text style={{ fontSize: 34 }}>💬</Text></View>
      <Serif style={s.title}>As suas conversas</Serif>
      <Body style={s.sub}>Quando se juntar a uma oportunidade, fala aqui com o coordenador e a sua equipa.</Body>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40, backgroundColor: c.bg },
  badge: { width: 84, height: 84, borderRadius: 42, backgroundColor: c.primarySoft, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  title: { fontSize: 22 },
  sub: { textAlign: 'center', marginTop: 10, maxWidth: 300 },
});
