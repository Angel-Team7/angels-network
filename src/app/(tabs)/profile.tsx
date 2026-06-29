import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '@/theme/tokens';
import { t } from '@/lib/i18n';
import { Avatar, Button, Card, Pill } from '@/components/ui/kit';
import { MOCK_PROFILE } from '@/lib/mock';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const p = MOCK_PROFILE;
  const vettingTone = p.vetting === 'approved' ? 'green' : 'gold';
  const vettingLabel = { none: 'Por verificar', submitted: 'Submetida', in_review: 'Em análise', approved: 'Verificado ✓' }[p.vetting];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.color.bg }} contentContainerStyle={{ padding: theme.space.lg, paddingTop: insets.top + 12, paddingBottom: 40 }}>
      <View style={s.head}>
        <Avatar emoji={p.avatarEmoji} size={72} />
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{p.fullName}</Text>
          <Text style={s.meta}>📍 {p.town} · {p.kind === 'local' ? 'Local' : 'A chegar à região'}</Text>
        </View>
      </View>

      <Card style={{ marginTop: 16, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Stat n={`${p.hoursTotal}`} label={t('hours')} />
        <Stat n="0" label="visitas" />
        <Stat n="1" label="badges" />
      </Card>

      <Text style={s.section}>{t('vetting')}</Text>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={s.cardLine}>Estado da verificação</Text>
          <Pill label={vettingLabel} tone={vettingTone as any} />
        </View>
        <Text style={s.help}>A verificação (registo criminal + referências) é necessária para as funções com idosos. É o que protege quem ajudamos.</Text>
        {p.vetting === 'none' && <Button label="Iniciar verificação" variant="soft" style={{ marginTop: 12 }} />}
      </Card>

      <Text style={s.section}>Competências & interesses</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {[...p.skills, ...p.interests].map((x) => <Pill key={x} label={x} />)}
      </View>

      <Button label={t('becomeAngel')} style={{ marginTop: 24 }} />
    </ScrollView>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <Text style={s.statN}>{n}</Text>
      <Text style={s.statL}>{label}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  name: { fontSize: 22, fontWeight: '700', color: theme.color.ink },
  meta: { fontSize: 13, color: theme.color.sub, marginTop: 3 },
  section: { fontSize: 12, color: theme.color.sub, fontWeight: '700', marginTop: 24, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  cardLine: { fontSize: 15, color: theme.color.ink, fontWeight: '500' },
  help: { fontSize: 13, color: theme.color.body, lineHeight: 19, marginTop: 8 },
  statN: { fontSize: 22, fontWeight: '700', color: theme.color.primary },
  statL: { fontSize: 12, color: theme.color.sub, marginTop: 2 },
});
