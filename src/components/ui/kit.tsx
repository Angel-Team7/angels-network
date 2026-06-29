import React from 'react';
import { Text, View, Pressable, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { theme } from '@/theme/tokens';

export function Title({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[s.title, style]}>{children}</Text>;
}
export function Sub({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[s.sub, style]}>{children}</Text>;
}
export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.card, style]}>{children}</View>;
}
export function Pill({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'green' | 'gold' | 'danger' }) {
  const map = {
    neutral: { bg: theme.color.inset, fg: theme.color.primaryDark },
    green: { bg: theme.color.inset, fg: theme.color.primary },
    gold: { bg: theme.color.accentSoft, fg: '#7a5d12' },
    danger: { bg: '#F6E2DC', fg: theme.color.danger },
  }[tone];
  return (
    <View style={[s.pill, { backgroundColor: map.bg }]}>
      <Text style={[s.pillText, { color: map.fg }]}>{label}</Text>
    </View>
  );
}
export function Button({ label, onPress, variant = 'primary', style }: { label: string; onPress?: () => void; variant?: 'primary' | 'soft' | 'ghost'; style?: ViewStyle }) {
  const v = {
    primary: { bg: theme.color.primary, fg: theme.color.onPrimary, border: 'transparent' },
    soft: { bg: theme.color.inset, fg: theme.color.primaryDark, border: 'transparent' },
    ghost: { bg: 'transparent', fg: theme.color.primary, border: theme.color.line },
  }[variant];
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.btn, { backgroundColor: v.bg, borderColor: v.border }, pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] }, style]}>
      <Text style={[s.btnText, { color: v.fg }]}>{label}</Text>
    </Pressable>
  );
}
export function Avatar({ emoji, size = 44 }: { emoji: string; size?: number }) {
  return (
    <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={{ fontSize: size * 0.5 }}>{emoji}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  title: { fontSize: theme.font.h2, fontWeight: theme.weight.bold, color: theme.color.ink, letterSpacing: -0.2 },
  sub: { fontSize: theme.font.small, color: theme.color.sub },
  card: { backgroundColor: theme.color.surface, borderRadius: theme.radius.lg, padding: theme.space.lg, borderWidth: 1, borderColor: theme.color.lineSoft, ...theme.shadow.card },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.radius.pill, alignSelf: 'flex-start' },
  pillText: { fontSize: theme.font.tiny, fontWeight: theme.weight.medium },
  btn: { paddingVertical: 13, paddingHorizontal: 18, borderRadius: theme.radius.md, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontSize: theme.font.body, fontWeight: theme.weight.bold },
  avatar: { backgroundColor: theme.color.inset, alignItems: 'center', justifyContent: 'center' },
});
