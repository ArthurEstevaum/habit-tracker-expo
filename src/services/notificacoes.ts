// Aula 7 — Notificações locais do Rastreador de Hábitos
// Onde: src/services/notificacoes.ts
//
// Fica fora de src/app/ de propósito: tudo que mora em src/app/ vira rota.

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { Habito } from '../types/habito';

const CANAL_LEMBRETES = 'lembretes';

// Sem handler, uma notificação que chega com o app ABERTO (foreground) é descartada
// em silêncio: o sistema só mostra banner quando o app está em segundo plano.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

/** O que viaja dentro da notificação para, ao tocar, sabermos qual detalhe abrir. */
export type DadosLembrete = { habitId: string };

// Só passamos `channelId` no agendamento se o canal foi realmente criado: agendar num
// canal inexistente faz o Android descartar a notificação sem aviso.
let canalCriado = false;

async function criarCanalAndroid() {
  if (Platform.OS !== 'android' || canalCriado) return;

  try {
    await Notifications.setNotificationChannelAsync(CANAL_LEMBRETES, {
      name: 'Lembretes de hábitos',
      importance: Notifications.AndroidImportance.HIGH,
    });
    canalCriado = true;
  } catch (erro) {
    // Em alguns runtimes (ex.: Expo Go com versão nativa diferente da do pacote) a
    // chamada nativa falha. Não é fatal: o expo-notifications já cria um canal padrão.
    console.warn('Não foi possível criar o canal de lembretes; usando o canal padrão.', erro);
  }
}

export async function pedirPermissaoNotificacoes(): Promise<boolean> {
  // No Android 8+ toda notificação precisa de um canal, e no Android 13+ o pedido de
  // permissão só aparece DEPOIS que existe pelo menos um canal criado.
  await criarCanalAndroid();

  const atual = await Notifications.getPermissionsAsync();
  if (atual.granted) return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function agendarLembrete(
  habito: Pick<Habito, 'id' | 'titulo'>,
  segundos = 5
): Promise<string | null> {
  const permitido = await pedirPermissaoNotificacoes();
  if (!permitido) {
    console.log('Permissão de notificação não concedida');
    return null;
  }

  const dados: DadosLembrete = { habitId: habito.id };

  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Hora do hábito!',
      body: `Não esqueça: ${habito.titulo}`,
      data: dados,
      sound: 'default',
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: segundos,
      ...(canalCriado && { channelId: CANAL_LEMBRETES }),
    },
  });
}

export function habitIdDaNotificacao(notificacao: Notifications.Notification): string | null {
  const { habitId } = notificacao.request.content.data as Partial<DadosLembrete>;
  return typeof habitId === 'string' ? habitId : null;
}
