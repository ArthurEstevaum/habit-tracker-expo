// Aula 7 — Layout Raiz com Drawer
// Onde: src/app/_layout.tsx
//
// O Drawer é o navegador de fora: Home (que contém as Tabs), Sobre e Configurações.
// As outras rotas continuam registradas, mas escondidas do menu.

import { useEffect } from 'react';
import { Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import * as Notifications from 'expo-notifications';

import { habitIdDaNotificacao, pedirPermissaoNotificacoes } from '../services/notificacoes';

const COR_ATIVA = '#f26522';

function abrirDetalhe(notificacao: Notifications.Notification) {
  const id = habitIdDaNotificacao(notificacao);
  if (!id) return;

  router.push({ pathname: '/habit/[id]', params: { id } });
}

// Os listeners moram no layout raiz, e não numa tela, porque ele é o único componente
// que fica montado durante toda a vida do app: a notificação pode chegar em qualquer tela.
function useNotificacoes() {
  useEffect(() => {
    pedirPermissaoNotificacoes();

    // App fechado: o toque na notificação ABRIU o app, então nenhum listener estava
    // registrado para ouvir esse toque. Ele fica guardado como "última resposta".
    const ultima = Notifications.getLastNotificationResponse();
    if (ultima) {
      console.log('Notificação tocada', ultima.notification.request.content.data);
      abrirDetalhe(ultima.notification);
      Notifications.clearLastNotificationResponse();
    }

    const recebida = Notifications.addNotificationReceivedListener((notificacao) => {
      console.log('Notificação recebida', notificacao.request.content.data);
    });

    const tocada = Notifications.addNotificationResponseReceivedListener((resposta) => {
      console.log('Notificação tocada', resposta.notification.request.content.data);
      abrirDetalhe(resposta.notification);
    });

    return () => {
      recebida.remove();
      tocada.remove();
    };
  }, []);
}

function BotaoVoltar() {
  return (
    <Pressable onPress={() => router.back()} hitSlop={12} style={{ paddingHorizontal: 16 }}>
      <MaterialIcons name="arrow-back" size={24} color={COR_ATIVA} />
    </Pressable>
  );
}

const escondidoDoMenu = { drawerItemStyle: { display: 'none' as const } };

export default function LayoutRaiz() {
  useNotificacoes();

  return (
    // backBehavior="history": o "voltar" do Drawer refaz o caminho percorrido. Sem ele,
    // voltar do detalhe iria sempre para a primeira rota, e não para onde o usuário estava.
    <Drawer
      backBehavior="history"
      screenOptions={{ headerTintColor: COR_ATIVA, drawerActiveTintColor: COR_ATIVA }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Meus hábitos',
          drawerLabel: 'Home',
          drawerIcon: ({ color, size }) => <MaterialIcons name="home" size={size} color={color as string} />,
        }}
      />
      <Drawer.Screen
        name="about"
        options={{
          title: 'Sobre o app',
          drawerLabel: 'Sobre',
          drawerIcon: ({ color, size }) => <MaterialIcons name="info" size={size} color={color as string} />,
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Configurações',
          drawerLabel: 'Configurações',
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="settings" size={size} color={color as string} />
          ),
        }}
      />

      {/* Telas fora do menu: acessadas por navegação, com seta de voltar no lugar do ☰. */}
      <Drawer.Screen
        name="habit/[id]"
        options={{ title: 'Detalhe do hábito', headerLeft: BotaoVoltar, ...escondidoDoMenu }}
      />
      <Drawer.Screen
        name="registrar-foto"
        options={{ title: 'Foto do hábito', headerLeft: BotaoVoltar, ...escondidoDoMenu }}
      />
      <Drawer.Screen
        name="galeria"
        options={{ title: 'Galeria do hábito', headerLeft: BotaoVoltar, ...escondidoDoMenu }}
      />
    </Drawer>
  );
}
