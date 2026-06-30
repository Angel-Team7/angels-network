import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { theme } from '@/theme/tokens';
import { Serif, Meta, Label, Pill, SaveHeart, Img } from '@/components/ui/kit';
import { MOCK_OPPORTUNITIES } from '@/lib/mock';
import { CAUSE_META, Cause, Opportunity } from '@/lib/types';
import { IMG } from '@/lib/images';

const c = theme.color;
const CATS: ('all' | Cause)[] = ['all', 'companhia', 'evento', 'boleia', 'apoio', 'admin'];
const CAT_LABEL: Record<string, { emoji: string; label: string }> = {
  all: { emoji: '✺', label: 'Tudo' },
  ...CAUSE_META,
};

export default function Discover() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [cat, setCat] = useState<'all' | Cause>('all');
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const data = useMemo(() => (cat === 'all' ? MOCK_OPPORTUNITIES : MOCK_OPPORTUNITIES.filter((o) => o.cause === cat)), [cat]);

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <FlatList
        data={data}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={{ paddingTop: insets.top + 10 }}>
            <View style={s.brandRow}>
              <Label style={{ color: c.accentDeep }}>ANGELS NETWORK</Label>
              <View style={s.kindPill}><Text style={s.kindText}>Baixo Alentejo</Text></View>
            </View>
            <Serif style={s.h1}>Quem precisa de si{'\n'}esta semana</Serif>

            {/* search */}
            <Pressable style={s.search}>
              <Text style={s.searchIcon}>⌕</Text>
              <Text style={s.searchText}>Procurar por lugar ou tipo de ajuda</Text>
              <View style={s.filterDot}><Text style={{ fontSize: 13 }}>⚙︎</Text></View>
            </Pressable>

            {/* categories */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 18 }} contentContainerStyle={{ paddingHorizontal: theme.space.xl, gap: 22 }}>
              {CATS.map((k) => {
                const active = cat === k;
                return (
                  <Pressable key={k} onPress={() => setCat(k)} style={s.cat}>
                    <Text style={[s.catEmoji, { opacity: active ? 1 : 0.55 }]}>{CAT_LABEL[k].emoji}</Text>
                    <Text style={[s.catLabel, active && s.catLabelActive]}>{CAT_LABEL[k].label}</Text>
                    <View style={[s.catBar, active && s.catBarActive]} />
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        }
        renderItem={({ item }) => (
          <OppCard item={item} saved={!!saved[item.id]} onSave={() => setSaved((p) => ({ ...p, [item.id]: !p[item.id] }))} onPress={() => router.push(`/opportunity/${item.id}`)} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 22 }} />}
      />
    </View>
  );
}

function OppCard({ item, saved, onSave, onPress }: { item: Opportunity; saved: boolean; onSave: () => void; onPress: () => void }) {
  const left = item.spots - item.spotsTaken;
  const meta = CAUSE_META[item.cause];
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ paddingHorizontal: theme.space.xl }, pressed && { opacity: 0.97 }]}>
      <View style={s.imageWrap}>
        <Img uri={IMG[item.image]} style={{ width: '100%', aspectRatio: 1.32 }} radius={theme.radius.xl} />
        <View style={s.heartWrap}><SaveHeart saved={saved} onPress={onSave} light /></View>
        <View style={s.cadence}><Pill label={item.cadence} tone="glass" /></View>
      </View>
      <View style={s.cardBody}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <Serif style={s.cardTitle} numberOfLines={2}>{item.title}</Serif>
        </View>
        <Meta style={{ marginTop: 5 }}>{meta.emoji} {meta.label}  ·  {item.town}  ·  {item.when}</Meta>
        <View style={s.cardFoot}>
          {item.requiresVetting && <Pill label="Requer verificação" tone="gold" />}
          <Text style={[s.spots, { color: left > 0 ? c.primary : c.sub }]}>{left > 0 ? `${left} ${left === 1 ? 'vaga' : 'vagas'}` : 'Preenchida'}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: theme.space.xl },
  kindPill: { backgroundColor: c.primarySoft, paddingHorizontal: 11, paddingVertical: 4, borderRadius: theme.radius.pill },
  kindText: { fontFamily: theme.font.uiSemi, fontSize: 11.5, color: c.primaryDark },
  h1: { fontSize: theme.size.h1, marginTop: 8, paddingHorizontal: theme.space.xl },
  search: { marginTop: 16, marginHorizontal: theme.space.xl, height: 54, backgroundColor: c.surface, borderRadius: theme.radius.pill, flexDirection: 'row', alignItems: 'center', paddingLeft: 18, paddingRight: 8, borderWidth: 1, borderColor: c.lineSoft, ...theme.shadow.soft },
  searchIcon: { fontSize: 20, color: c.sub, marginRight: 10 },
  searchText: { flex: 1, fontFamily: theme.font.ui, fontSize: 14, color: c.sub },
  filterDot: { width: 38, height: 38, borderRadius: 19, backgroundColor: c.inset, alignItems: 'center', justifyContent: 'center' },
  cat: { alignItems: 'center', paddingBottom: 4 },
  catEmoji: { fontSize: 22, marginBottom: 5 },
  catLabel: { fontFamily: theme.font.uiSemi, fontSize: 13, color: c.sub },
  catLabelActive: { color: c.ink },
  catBar: { height: 2.5, width: 26, borderRadius: 2, backgroundColor: 'transparent', marginTop: 7 },
  catBarActive: { backgroundColor: c.accent },
  imageWrap: { borderRadius: theme.radius.xl, overflow: 'hidden', position: 'relative', ...theme.shadow.card },
  heartWrap: { position: 'absolute', top: 12, right: 12 },
  cadence: { position: 'absolute', left: 12, bottom: 12 },
  cardBody: { paddingTop: 12 },
  cardTitle: { flex: 1, fontSize: 19, lineHeight: 23 },
  cardFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, gap: 10 },
  spots: { fontFamily: theme.font.uiBold, fontSize: 13.5, marginLeft: 'auto' },
});
