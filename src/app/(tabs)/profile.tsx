import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '@/theme/tokens';
import { Serif, Body, Meta, Label, Button, Card, Pill, Avatar } from '@/components/ui/kit';
import { MOCK_PROFILE } from '@/lib/mock';

const c = theme.color;

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const p = MOCK_PROFILE;
  const vetting = { none: { l: 'Por verificar', t: 'gold' }, submitted: { l: 'Submetida', t: 'gold' }, in_review: { l: 'Em análise', t: 'gold' }, approved: { l: 'Verificado ✓', t: 'green' } }[p.vetting];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.bg }} contentContainerStyle={{ paddingBottom: 44 }} showsVerticalScrollIndicator={false}>
      {/* cover */}
      <View style={[s.cover, { paddingTop: insets.top + 28 }]}>
        <Avatar emoji={p.avatarEmoji} size={92} />
        <Serif style={s.name}>{p.fullName}</Serif>
        <Text style={s.kind}>📍 {p.town}  ·  {p.kind === 'local' ? 'Voluntário local' : 'A chegar à região'}</Text>
      </View>

      <View style={{ paddingHorizontal: theme.space.xl, marginTop: -20 }}>
        <Card style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 18 }}>
          <Stat n={`${p.hoursTotal}`} label="horas" />
          <View style={s.vsep} />
          <Stat n="0" label="visitas" />
          <View style={s.vsep} />
          <Stat n="1" label="distintivos" />
        </Card>

        <Label style={s.section}>Verificação</Label>
        <Card>
          <View style={s.between}>
            <Body style={{ color: c.ink, fontFamily: theme.font.uiSemi }}>Estado da verificação</Body>
            <Pill label={vetting.l} tone={vetting.t as any} />
          </View>
          <Body style={{ fontSize: 13.5, marginTop: 8 }}>A verificação (registo criminal + referências) é necessária para as funções com pessoas idosas. É o que protege quem ajudamos.</Body>
          {p.vetting === 'none' && <Button label="Iniciar verificação" variant="soft" style={{ marginTop: 14 }} />}
        </Card>

        <Label style={s.section}>Competências & interesses</Label>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {[...p.skills, ...p.interests].map((x) => <Pill key={x} label={x} tone="neutral" />)}
        </View>

        <Button label="Tornar-me um Angel" style={{ marginTop: 26 }} />
        <Button label="Editar perfil" variant="ghost" style={{ marginTop: 10 }} />
      </View>
    </ScrollView>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <Serif style={{ fontSize: 24, color: c.primary }}>{n}</Serif>
      <Meta style={{ marginTop: 2 }}>{label}</Meta>
    </View>
  );
}

const s = StyleSheet.create({
  cover: { backgroundColor: c.primarySoft, alignItems: 'center', paddingBottom: 36, borderBottomLeftRadius: theme.radius.xxl, borderBottomRightRadius: theme.radius.xxl },
  name: { fontSize: 24, marginTop: 14 },
  kind: { fontFamily: theme.font.ui, fontSize: 13.5, color: c.body, marginTop: 5 },
  vsep: { width: 1, backgroundColor: c.line },
  section: { marginTop: 26, marginBottom: 10 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
