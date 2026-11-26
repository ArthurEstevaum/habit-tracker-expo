// Aula 8 — Layout Raiz com ThemeProvider + Drawer
// Onde: src/app/_layout.tsx

import { Drawer } from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { type ColorValue } from 'react-native';
import { IconePixel, type NomeIcone } from '../components/pixel';
import { ThemeProvider } from '../context/theme-context';
import { useFontesPixel, useTema } from '../theme';

/**
 * Segura o splash nativo (fundo `#8B5A2B`, definido no app.json) até o app ter
 * o que mostrar.
 *
 * Em escopo de módulo e sem `await` de propósito: dentro de componente ou hook
 * isto roda tarde demais, com o splash já escondido. O `catch` cobre justamente
 * esse caso — a promessa rejeita se a chamada chegou atrasada, e aí não há nada
 * a fazer além de seguir.
 */
SplashScreen.preventAutoHideAsync().catch(() => {});

// Sem `SplashScreen.setOptions` de propósito: ele não funciona no Expo Go (só
// imprime um aviso a cada boot) e o `fade` dele é iOS-only. Se um dia este
// projeto virar development build, dá para adicionar
// `setOptions({ duration: 250, fade: true })` aqui para suavizar a saída.

/**
 * Ícone de item do drawer. A cor vem do navigator; o tamanho é fixo na grade de
 * 24 do `IconePixel`, então o `size` do navigator é ignorado de propósito.
 *
 * `ColorValue` admite `null`, e `String(null)` viraria a cor inválida "null" —
 * daí o fallback explícito, resolvido já dentro do componente que tem o tema.
 */
const iconeDrawer =
  (nome: NomeIcone) =>
  ({ color }: { color: ColorValue }) => <IconeDrawer nome={nome} color={color} />;

function IconeDrawer({ nome, color }: { nome: NomeIcone; color: ColorValue }) {
  const { cores } = useTema();
  return <IconePixel nome={nome} cor={color ? String(color) : cores.textoSuave} />;
}

export default function RootLayout() {
  // O provider fica acima de tudo: `useTema` só funciona abaixo dele.
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}

function RootNavigator() {
  const { cores, papeis, isDark, carregado } = useTema();
  const [fontesCarregadas, erroFontes] = useFontesPixel();

  /**
   * Duas esperas, um único portão.
   *
   * - Fontes: sem elas o primeiro frame sai na fonte do sistema e o layout
   *   "pula" quando a pixel entra. Erro ao carregar também libera — melhor a
   *   fonte do sistema do que um app travado no splash.
   * - Tema: `isDark` começa `false` e só reflete o disco depois do
   *   AsyncStorage. Renderizar antes disso pinta a tela de marrom e corrige
   *   para índigo no frame seguinte — o flash que isto elimina.
   */
  const pronto = (fontesCarregadas || erroFontes !== null) && carregado;

  useEffect(() => {
    // Esconder só depois que o React já tem conteúdo pronto, senão aparece um
    // frame em branco entre o splash e a primeira tela.
    if (pronto) SplashScreen.hideAsync().catch(() => {});
  }, [pronto]);

  // `null` em vez de uma tela de carregamento: o splash NATIVO continua por
  // cima, então qualquer coisa renderizada aqui seria invisível — e qualquer
  // cor escolhida seria um palpite sobre um tema que ainda não conhecemos.
  if (!pronto) return null;

  return (
    <>
      {/* De dia a barra de status fica sobre madeira clara; de noite, sobre índigo. */}
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Drawer
        backBehavior="history"
        screenOptions={{
          headerStyle: { backgroundColor: papeis.fundoPainel },
          headerTintColor: cores.texto,
          headerShadowVisible: false,
          drawerStyle: { backgroundColor: papeis.fundoPainel },
          drawerActiveTintColor: papeis.destaque,
          drawerInactiveTintColor: cores.textoSuave,
          sceneStyle: { backgroundColor: papeis.fundoTela },
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: 'Home',
            title: 'Home',
            drawerIcon: iconeDrawer('inicio'),
          }}
        />
        <Drawer.Screen
          name="quick-habits"
          options={{
            drawerLabel: 'Hábitos Rápidos (Ex 1)',
            title: 'Hábitos Rápidos (Ex 1)',
            drawerIcon: iconeDrawer('rapidos'),
          }}
        />
        <Drawer.Screen
          name="about"
          options={{
            drawerLabel: 'Sobre',
            title: 'Sobre',
            drawerIcon: iconeDrawer('sobre'),
          }}
        />
        <Drawer.Screen
          name="settings"
          options={{
            drawerLabel: 'Configurações',
            title: 'Configurações',
            drawerIcon: iconeDrawer('configuracoes'),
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
