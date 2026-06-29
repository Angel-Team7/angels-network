import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { theme } from '@/theme/tokens';
import { t } from '@/lib/i18n';

const icon = (emoji: string) =>
  ({ focused }: { focused: boolean }) => (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.45 }}>{emoji}</Text>
  );

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.color.primary,
        tabBarInactiveTintColor: theme.color.sub,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
        tabBarStyle: { backgroundColor: theme.color.surface, borderTopColor: theme.color.line, height: 60, paddingBottom: 8, paddingTop: 6 },
      }}>
      <Tabs.Screen name="index" options={{ title: t('discover'), tabBarIcon: icon('🧭') }} />
      <Tabs.Screen name="messages" options={{ title: t('messages'), tabBarIcon: icon('💬') }} />
      <Tabs.Screen name="profile" options={{ title: t('profile'), tabBarIcon: icon('🪽') }} />
    </Tabs>
  );
}
