import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '@/theme/tokens';
import { t } from '@/lib/i18n';

export default function Messages() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.wrap, { paddingTop: insets.top }]}>
      <Text style={s.emoji}>💬</Text>
      <Text style={s.title}>{t('messages')}</Text>
      <Text style={s.sub}>Aqui vai falar com os coordenadores e a sua equipa.{'\n'}Chat em tempo real — {t('comingSoon').toLowerCase()}.</Text>
    </View>
  );
}
const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, backgroundColor: theme.color.bg },
  emoji: { fontSize: 44, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700', color: theme.color.ink },
  sub: { fontSize: 14, color: theme.color.sub, textAlign: 'center', lineHeight: 21, marginTop: 8 },
});
