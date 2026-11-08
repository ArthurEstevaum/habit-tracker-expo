// Exercício 2 — RESOLUÇÃO: Tabs com Home e Stats
// Nível ⭐⭐
// No sandbox: src/app/(tabs)/_layout.tsx

import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useTheme } from '../../context/theme-context';
import { getCores } from '../../theme';

export default function TabLayout() {
  const { isDark } = useTheme();
  const c = getCores(isDark);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: c.textoFraco,
        tabBarStyle: { backgroundColor: c.cartao, borderTopColor: c.cartao },
        sceneStyle: { backgroundColor: c.fundo },
      }}
    >
      {/* Aba 1: Home */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={String(color)} />
          ),
        }}
      />
      {/* Aba 2: Stats */}
      <Tabs.Screen
        name="stats"
        options={{
          title: 'Stats',
          tabBarIcon: ({ color, size }) => (
            <Feather name="bar-chart-2" size={size} color={String(color)} />
          ),
        }}
      />
    </Tabs>
  );
}
