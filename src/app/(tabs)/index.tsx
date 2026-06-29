import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { theme } from '@/theme/tokens';
import { t } from '@/lib/i18n';
import { Avatar, Card, Pill } from '@/components/ui/kit';
import { MOCK_OPPORTUNITIES } from '@/lib/mock';
import { CAUSE_META, Cause, Opportunity } from '@/lib/types';

const FILTERS: ('all' | Cause)[] = ['all', 'companhia', 'boleia', 'evento', 'apoio', 'admin'];

export default function Discover() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [filter, setFilter] = useState<'all' | Cause>('all');

  const data = useMemo(
    () => (filter === 'all' ? MOCK_OPPORTUNITIES : MOCK_OPPORTUNITIES.filter((o) => o.cause === filter)),
    [filter]
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.color.bg }}>
      <FlatList
        data={data}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ paddingBottom: 28, paddingHorizontal: theme.space.lg }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={{ paddingTop: insets.top + 8 }}>
            <View style={s.headerRow}>
              <View style={{ flex: 1 }}>
                <Text style={s.kicker}>{t('appName').toUpperCase()}</Text>
                <Text style={s.h1}>{t('tagline')}</Text>
              </View>
              <Avatar emoji="🪽" />
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16, marginHorizontal: -theme.space.lg }} contentContainerStyle={{ paddingHorizontal: theme.space.lg, gap: 8 }}>
              {FILTERS.map((f) => {
                const active = filter === f;
                const label = f === 'all' ? t('filtersAll') : `${CAUSE_META[f].emoji} ${CAUSE_META[f].label}`;
                return (
                  <Pressable key={f} onPress={() => setFilter(f)} style={[s.chip, active && s.chipActive]}>
                    <Text style={[s.chipText, active && s.chipTextActive]}>{label}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Text style={s.section}>{data.length} oportunidades</Text>
          </View>
        }
        renderItem={({ item }) => <OppCard item={item} onPress={() => router.push(`/opportunity/${item.id}`)} />}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

function OppCard({ item, onPress }: { item: Opportunity; onPress: () => void }) {
  const left = item.spots - item.spotsTaken;
  const meta = CAUSE_META[item.cause];
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.9, transform: [{ scale: 0.995 }] }}>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <View style={s.cardTop}>
          <View style={s.thumb}><Text style={{ fontSize: 30 }}>{item.emoji}</Text></View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', gap: 6, marginBottom: 4 }}>
              <Pill label={`${meta.emoji} ${meta.label}`} tone="green" />
              {item.requiresVetting && <Pill label={t('needsVetting')} tone="gold" />}
            </View>
            <Text style={s.cardTitle} numberOfLines={2}>{item.title}</Text>
          </View>
        </View>
        <Text style={s.cardSummary} numberOfLines={2}>{item.summary}</Text>
        <View style={s.cardFoot}>
          <Text style={s.metaText}>📍 {item.town}  ·  🗓️ {item.when}</Text>
          <Text style={[s.metaText, { color: left > 0 ? theme.color.success : theme.color.sub }]}>
            {left > 0 ? `${left} ${left === 1 ? t('spot') : t('spots')}` : t('filled')}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

const s = StyleSheet.create({
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  kicker: { fontSize: 11, letterSpacing: 2, color: theme.color.accent, fontWeight: '700' },
  h1: { fontSize: 26, fontWeight: '700', color: theme.color.ink, letterSpacing: -0.4, marginTop: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: theme.radius.pill, backgroundColor: theme.color.surface, borderWidth: 1, borderColor: theme.color.line },
  chipActive: { backgroundColor: theme.color.primary, borderColor: theme.color.primary },
  chipText: { fontSize: 13, color: theme.color.body, fontWeight: '500' },
  chipTextActive: { color: theme.color.onPrimary },
  section: { fontSize: 12, color: theme.color.sub, fontWeight: '600', marginTop: 18, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 },
  cardTop: { flexDirection: 'row', gap: 12, padding: theme.space.lg, paddingBottom: 8 },
  thumb: { width: 58, height: 58, borderRadius: 14, backgroundColor: theme.color.inset, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: theme.color.ink, lineHeight: 21 },
  cardSummary: { fontSize: 13.5, color: theme.color.body, lineHeight: 19, paddingHorizontal: theme.space.lg },
  cardFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.space.lg, paddingTop: 12 },
  metaText: { fontSize: 12.5, color: theme.color.sub, fontWeight: '500' },
});
