// Aula 8 — Layout Raiz com ThemeProvider + Drawer
// Onde: src/app/_layout.tsx

import { MaterialIcons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useTheme } from '../context/theme-context';
import { getCores } from '../theme';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}

// Componente separado: useTheme só funciona abaixo do <ThemeProvider>.
function RootNavigator() {
  const { isDark } = useTheme();
  const c = getCores(isDark);

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Drawer
        backBehavior="history"
        screenOptions={{
          headerStyle: { backgroundColor: c.cartao },
          headerTintColor: c.texto,
          headerShadowVisible: false,
          drawerStyle: { backgroundColor: c.cartao },
          drawerActiveTintColor: '#FF6002',
          drawerInactiveTintColor: c.textoFraco,
          sceneStyle: { backgroundColor: c.fundo },
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: 'Home',
            title: 'Home',
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name="home" size={size} color={String(color)} />
            ),
          }}
        />
        <Drawer.Screen
          name="quick-habits"
          options={{
            drawerLabel: 'Hábitos Rápidos (Ex 1)',
            title: 'Hábitos Rápidos (Ex 1)',
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name="bolt" size={size} color={String(color)} />
            ),
          }}
        />
        <Drawer.Screen
          name="about"
          options={{
            drawerLabel: 'Sobre',
            title: 'Sobre',
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name="info" size={size} color={String(color)} />
            ),
          }}
        />
        <Drawer.Screen
          name="settings"
          options={{
            drawerLabel: 'Configurações',
            title: 'Configurações',
            drawerIcon: ({ color, size }) => (
              <MaterialIcons name="settings" size={size} color={String(color)} />
            ),
          }}
        />
        <Drawer.Screen
          name="habit/[id]"
          options={{
            title: 'Detalhe do hábito',
            drawerItemStyle: { display: 'none' },
          }}
        />
        <Drawer.Screen
          name="notificacoes"
          options={{
            title: 'Notificações (Ex 4)',
            drawerItemStyle: { display: 'none' },
          }}
        />
        <Drawer.Screen
          name="registrar-foto"
          options={{
            title: 'Foto do hábito',
            drawerItemStyle: { display: 'none' },
          }}
        />
        <Drawer.Screen
          name="galeria"
          options={{
            title: 'Galeria do hábito',
            drawerItemStyle: { display: 'none' },
          }}
        />
      </Drawer>
    </>
  );
}
