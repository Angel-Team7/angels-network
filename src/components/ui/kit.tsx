import React from 'react';
import { Text, View, Pressable, StyleSheet, ViewStyle, TextStyle, TextProps, ImageStyle, StyleProp } from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import { theme } from '@/theme/tokens';

const f = theme.font;
const c = theme.color;

/* ---------- typography ---------- */
type TProps = TextProps & { children: React.ReactNode; style?: TextStyle | TextStyle[] };
export const Display = ({ children, style, ...p }: TProps) => <Text {...p} style={[t.display, style]}>{children}</Text>;
export const Serif = ({ children, style, ...p }: TProps) => <Text {...p} style={[t.serif, style]}>{children}</Text>;
export const H3 = ({ children, style, ...p }: TProps) => <Text {...p} style={[t.h3, style]}>{children}</Text>;
export const Body = ({ children, style, ...p }: TProps) => <Text {...p} style={[t.body, style]}>{children}</Text>;
export const Lead = ({ children, style, ...p }: TProps) => <Text {...p} style={[t.lead, style]}>{children}</Text>;
export const Meta = ({ children, style, ...p }: TProps) => <Text {...p} style={[t.meta, style]}>{children}</Text>;
export const Label = ({ children, style, ...p }: TProps) => <Text {...p} style={[t.label, style]}>{children}</Text>;

/* ---------- image ---------- */
export function Img({ uri, style, radius = 0 }: { uri: string; style?: StyleProp<ImageStyle>; radius?: number }) {
  return (
    <ExpoImage
      source={{ uri }}
      style={[{ backgroundColor: c.inset, borderRadius: radius }, style]}
      contentFit="cover"
      transition={260}
      cachePolicy="memory-disk"
    />
  );
}

/* ---------- surfaces ---------- */
export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.card, style]}>{children}</View>;
}
export function Pill({ label, tone = 'neutral', solid }: { label: string; tone?: 'neutral' | 'green' | 'gold' | 'glass'; solid?: boolean }) {
  const map = {
    neutral: { bg: c.inset, fg: c.body },
    green: { bg: c.primarySoft, fg: c.primaryDark },
    gold: { bg: c.accentSoft, fg: c.accentDeep },
    glass: { bg: 'rgba(255,255,255,0.92)', fg: c.ink },
  }[tone];
  return (
    <View style={[s.pill, { backgroundColor: map.bg }]}>
      <Text style={[s.pillText, { color: map.fg }]}>{label}</Text>
    </View>
  );
}

/* ---------- controls ---------- */
export function Button({ label, onPress, variant = 'primary', style }: { label: string; onPress?: () => void; variant?: 'primary' | 'soft' | 'ghost'; style?: ViewStyle }) {
  const v = {
    primary: { bg: c.primary, fg: c.onPrimary, border: 'transparent' },
    soft: { bg: c.inset, fg: c.primaryDark, border: 'transparent' },
    ghost: { bg: 'transparent', fg: c.primary, border: c.line },
  }[variant];
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.btn, { backgroundColor: v.bg, borderColor: v.border }, pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] }, style]}>
      <Text style={[s.btnText, { color: v.fg }]}>{label}</Text>
    </Pressable>
  );
}
export function SaveHeart({ saved, onPress, light }: { saved: boolean; onPress?: () => void; light?: boolean }) {
  return (
    <Pressable onPress={onPress} hitSlop={10} style={({ pressed }) => [s.heart, light && s.heartLight, pressed && { transform: [{ scale: 0.9 }] }]}>
      <Text style={{ fontSize: 17, color: saved ? c.save : light ? '#fff' : c.sub }}>{saved ? '♥' : '♡'}</Text>
    </Pressable>
  );
}
export function Avatar({ emoji, size = 44, image }: { emoji?: string; size?: number; image?: string }) {
  return (
    <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      {image ? <Img uri={image} radius={size / 2} style={{ width: size, height: size }} /> : <Text style={{ fontSize: size * 0.48 }}>{emoji}</Text>}
    </View>
  );
}

const t = StyleSheet.create({
  display: { fontFamily: f.displayBold, fontSize: theme.size.hero, color: c.ink, letterSpacing: -0.5, lineHeight: theme.size.hero * 1.08 },
  serif: { fontFamily: f.display, fontSize: theme.size.h2, color: c.ink, letterSpacing: -0.2, lineHeight: theme.size.h2 * 1.18 },
  h3: { fontFamily: f.uiBold, fontSize: theme.size.h3, color: c.ink, letterSpacing: -0.1 },
  body: { fontFamily: f.uiReg, fontSize: theme.size.body, color: c.body, lineHeight: theme.size.body * 1.5 },
  lead: { fontFamily: f.ui, fontSize: theme.size.body, color: c.body, lineHeight: theme.size.body * 1.55 },
  meta: { fontFamily: f.ui, fontSize: theme.size.small, color: c.sub },
  label: { fontFamily: f.uiBold, fontSize: theme.size.tiny, color: c.sub, letterSpacing: 1.2, textTransform: 'uppercase' },
});

const s = StyleSheet.create({
  card: { backgroundColor: c.surface, borderRadius: theme.radius.xl, padding: theme.space.xl, borderWidth: 1, borderColor: c.lineSoft, ...theme.shadow.soft },
  pill: { paddingHorizontal: 11, paddingVertical: 5, borderRadius: theme.radius.pill, alignSelf: 'flex-start' },
  pillText: { fontFamily: f.uiSemi, fontSize: theme.size.tiny },
  btn: { paddingVertical: 15, paddingHorizontal: 20, borderRadius: theme.radius.lg, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: f.uiBold, fontSize: 15.5, letterSpacing: 0.1 },
  heart: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  heartLight: { backgroundColor: 'rgba(20,28,22,0.28)' },
  avatar: { backgroundColor: c.inset, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
});
