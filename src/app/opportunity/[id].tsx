import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { theme } from '@/theme/tokens';
import { Serif, Body, Meta, Label, Pill, Button, SaveHeart, Avatar, Img } from '@/components/ui/kit';
import { MOCK_OPPORTUNITIES } from '@/lib/mock';
import { CAUSE_META } from '@/lib/types';
import { IMG } from '@/lib/images';

const c = theme.color;

export default function OpportunityDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const o = MOCK_OPPORTUNITIES.find((x) => x.id === id);
  if (!o) return <View style={s.center}><Body>Não encontrámos esta oportunidade.</Body></View>;

  const meta = CAUSE_META[o.cause];
  const left = o.spots - o.spotsTaken;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }} showsVerticalScrollIndicator={false}>
        {/* hero */}
        <View>
          <Img uri={IMG[o.image]} style={{ width: '100%', height: 380 }} />
          <View style={[s.heroBtns, { top: insets.top + 6 }]}>
            <Pressable onPress={() => router.back()} style={s.glassBtn}><Text style={s.glassChevron}>‹</Text></Pressable>
            <SaveHeart saved={saved} onPress={() => setSaved((v) => !v)} light />
          </View>
          <View style={s.heroCadence}><Pill label={o.cadence} tone="glass" /></View>
        </View>

        {/* sheet */}
        <View style={s.sheet}>
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
            <Pill label={`${meta.emoji} ${meta.label}`} tone="green" />
            {o.requiresVetting && <Pill label="Requer verificação" tone="gold" />}
          </View>
          <Serif style={s.title}>{o.title}</Serif>
          <Meta style={{ marginTop: 8 }}>📍 {o.town}   ·   🗓️ {o.when}</Meta>

          <View style={s.host}>
            <Avatar emoji="🪽" size={46} />
            <View style={{ flex: 1 }}>
              <Body style={{ color: c.ink, fontFamily: theme.font.uiBold }}>{o.host}</Body>
              <Meta>{o.org} · verificado ✓</Meta>
            </View>
          </View>

          <View style={s.divider} />
          <Label style={{ marginBottom: 8 }}>O que vai fazer</Label>
          <Body>{o.story}</Body>

          <View style={s.infoRow}>
            <Info icon="🗓️" k="Frequência" v={o.cadence} />
            <Info icon="🧑‍🤝‍🧑" k="Vagas" v={left > 0 ? `${left} disponível${left === 1 ? '' : 'is'}` : 'Preenchida'} />
          </View>

          {o.requiresVetting && (
            <View style={s.vetting}>
              <Text style={{ fontSize: 18 }}>🔒</Text>
              <Body style={{ flex: 1, color: c.accentDeep, fontSize: 13.5 }}>
                Como é uma função com pessoas idosas, pedimos uma verificação simples (registo criminal + referências). É o que protege quem ajudamos — e a si.
              </Body>
            </View>
          )}
        </View>
      </ScrollView>

      {/* sticky CTA */}
      <View style={[s.cta, { paddingBottom: insets.bottom + 14 }]}>
        <View style={{ flex: 1 }}>
          <Body style={{ fontFamily: theme.font.uiBold, color: c.ink, fontSize: 14 }}>Gratuito · sem compromisso</Body>
          <Meta>A primeira vez é só uma conversa.</Meta>
        </View>
        <Button label={applied ? '✓ Pedido enviado' : 'Quero ajudar'} variant={applied ? 'soft' : 'primary'} onPress={() => setApplied(true)} style={{ paddingHorizontal: 26 }} />
      </View>
    </View>
  );
}

function Info({ icon, k, v }: { icon: string; k: string; v: string }) {
  return (
    <View style={s.info}>
      <Text style={{ fontSize: 18 }}>{icon}</Text>
      <Label style={{ marginTop: 6 }}>{k}</Label>
      <Body style={{ fontFamily: theme.font.uiBold, color: c.ink, fontSize: 14, marginTop: 2 }}>{v}</Body>
    </View>
  );
}

const s = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: c.bg },
  heroBtns: { position: 'absolute', left: theme.space.xl, right: theme.space.xl, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  glassBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(20,28,22,0.32)', alignItems: 'center', justifyContent: 'center' },
  glassChevron: { color: '#fff', fontSize: 24, lineHeight: 26, marginTop: -2 },
  heroCadence: { position: 'absolute', left: theme.space.xl, bottom: 26 },
  sheet: { backgroundColor: c.bg, marginTop: -22, borderTopLeftRadius: theme.radius.xxl, borderTopRightRadius: theme.radius.xxl, paddingHorizontal: theme.space.xl, paddingTop: 22 },
  title: { fontSize: theme.size.h1, lineHeight: theme.size.h1 * 1.12 },
  host: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 18 },
  divider: { height: 1, backgroundColor: c.line, marginVertical: 20 },
  infoRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  info: { flex: 1, backgroundColor: c.surface, borderRadius: theme.radius.lg, padding: 14, borderWidth: 1, borderColor: c.lineSoft },
  vetting: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', backgroundColor: c.accentSoft, borderRadius: theme.radius.lg, padding: 14, marginTop: 16 },
  cta: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: theme.space.xl, paddingTop: 14, backgroundColor: c.surface, borderTopWidth: 1, borderTopColor: c.line, flexDirection: 'row', alignItems: 'center', gap: 12, ...theme.shadow.float },
});
