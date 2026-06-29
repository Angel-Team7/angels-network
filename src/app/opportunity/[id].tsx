import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { theme } from '@/theme/tokens';
import { t } from '@/lib/i18n';
import { Button, Card, Pill } from '@/components/ui/kit';
import { MOCK_OPPORTUNITIES } from '@/lib/mock';
import { CAUSE_META } from '@/lib/types';

export default function OpportunityDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [applied, setApplied] = useState(false);
  const o = MOCK_OPPORTUNITIES.find((x) => x.id === id);

  if (!o) return <View style={s.wrap}><Text>—</Text></View>;
  const meta = CAUSE_META[o.cause];
  const left = o.spots - o.spotsTaken;

  return (
    <View style={{ flex: 1, backgroundColor: theme.color.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <View style={[s.hero, { paddingTop: insets.top + 8 }]}>
          <Pressable onPress={() => router.back()} style={s.backBtn}><Text style={s.backText}>‹ {t('back')}</Text></Pressable>
          <Text style={s.heroEmoji}>{o.emoji}</Text>
          <View style={{ flexDirection: 'row', gap: 6, justifyContent: 'center', marginBottom: 10 }}>
            <Pill label={`${meta.emoji} ${meta.label}`} tone="green" />
            {o.requiresVetting && <Pill label={t('needsVetting')} tone="gold" />}
          </View>
          <Text style={s.title}>{o.title}</Text>
        </View>

        <View style={{ padding: theme.space.lg, gap: 12 }}>
          <Card>
            <Row label={t('when')} value={`${o.when}${o.recurring ? ` · ${o.recurring}` : ''}`} />
            <View style={s.div} />
            <Row label={t('where')} value={`📍 ${o.town}`} />
            <View style={s.div} />
            <Row label={t('org')} value={o.org} />
            <View style={s.div} />
            <Row label="Vagas" value={left > 0 ? `${left} ${left === 1 ? t('spot') : t('spots')}` : t('filled')} />
          </Card>

          <Text style={s.sectionLabel}>{t('about')}</Text>
          <Text style={s.body}>{o.summary}</Text>

          {o.requiresVetting && (
            <Card style={{ backgroundColor: theme.color.accentSoft, borderColor: 'transparent' }}>
              <Text style={s.note}>🔒 Esta função é com pessoas idosas, por isso requer verificação (registo criminal + referências). Protege quem ajudamos — e a si.</Text>
            </Card>
          )}
        </View>
      </ScrollView>

      <View style={[s.cta, { paddingBottom: insets.bottom + 12 }]}>
        <Button label={applied ? `✓ ${t('applied')}` : t('apply')} variant={applied ? 'soft' : 'primary'} onPress={() => setApplied(true)} />
      </View>
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={s.row}>
      <Text style={s.rowLabel}>{label}</Text>
      <Text style={s.rowValue}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hero: { backgroundColor: theme.color.inset, paddingHorizontal: theme.space.lg, paddingBottom: 28, alignItems: 'center', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  backBtn: { alignSelf: 'flex-start', paddingVertical: 6 },
  backText: { fontSize: 15, color: theme.color.primary, fontWeight: '600' },
  heroEmoji: { fontSize: 56, marginTop: 8, marginBottom: 12 },
  title: { fontSize: 23, fontWeight: '700', color: theme.color.ink, textAlign: 'center', lineHeight: 29, paddingHorizontal: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  rowLabel: { fontSize: 13, color: theme.color.sub },
  rowValue: { fontSize: 14, color: theme.color.ink, fontWeight: '600' },
  div: { height: 1, backgroundColor: theme.color.lineSoft, marginVertical: 8 },
  sectionLabel: { fontSize: 12, color: theme.color.sub, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginTop: 6 },
  body: { fontSize: 15, color: theme.color.body, lineHeight: 22 },
  note: { fontSize: 13.5, color: '#6b531a', lineHeight: 20 },
  cta: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: theme.space.lg, paddingTop: 12, backgroundColor: theme.color.surface, borderTopWidth: 1, borderTopColor: theme.color.line },
});
