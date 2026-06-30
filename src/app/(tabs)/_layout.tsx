import { Tabs } from 'expo-router';
import { Text, View } from 'react-native';
import { theme } from '@/theme/tokens';

const c = theme.color;

const icon = (emoji: string) =>
  ({ focused }: { focused: boolean }) => (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 21, opacity: focused ? 1 : 0.4 }}>{emoji}</Text>
    </View>
  );

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.sub,
        tabBarLabelStyle: { fontSize: 11, fontFamily: theme.font.uiSemi, marginTop: 2 },
        tabBarStyle: { backgroundColor: c.surface, borderTopColor: c.lineSoft, height: 64, paddingBottom: 9, paddingTop: 8 },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Descobrir', tabBarIcon: icon('🧭') }} />
      <Tabs.Screen name="messages" options={{ title: 'Mensagens', tabBarIcon: icon('💬') }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: icon('🪽') }} />
    </Tabs>
  );
}
