// Exercício 2 — RESOLUÇÃO: Tabs com Home e Stats
// Nível ⭐⭐
// No sandbox: src/app/(tabs)/_layout.tsx

import { Tabs } from 'expo-router';
import { IconePixel } from '../../components/pixel';
import { bordas, useTema } from '../../theme';

export default function TabLayout() {
  const { cores, papeis } = useTema();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.gramaEscura,
        tabBarInactiveTintColor: cores.textoSuave,
        // Borda superior grossa e escura: a barra parece apoiada na tela,
        // como a moldura de um painel.
        tabBarStyle: {
          backgroundColor: papeis.fundoPainel,
          borderTopColor: papeis.borda,
          borderTopWidth: bordas.media,
        },
        sceneStyle: { backgroundColor: papeis.fundoTela },
      }}
    >
      {/* Aba 1: Home */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <IconePixel nome="inicio" cor={color ? String(color) : cores.textoSuave} />
          ),
        }}
      />
      {/* Aba 2: Stats */}
      <Tabs.Screen
        name="stats"
        options={{
          title: 'Stats',
          tabBarIcon: ({ color }) => (
            <IconePixel nome="estatisticas" cor={color ? String(color) : cores.textoSuave} />
          ),
        }}
      />
    </Tabs>
  );
}
