import { useRouter } from 'expo-router';
import { requestPermissionsAsync } from 'expo-notifications/build/NotificationPermissions';
import {
  addNotificationReceivedListener,
  addNotificationResponseReceivedListener,
} from 'expo-notifications/build/NotificationsEmitter';
import { SchedulableTriggerInputTypes } from 'expo-notifications/build/Notifications.types';
import { scheduleNotificationAsync } from 'expo-notifications/build/scheduleNotificationAsync';
import { useEffect, useState } from 'react';
import { AppState, StyleSheet, View } from 'react-native';

import {
  BotaoPixel,
  DividerPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { criarEstilos, espacamento } from '../theme';

export function TelaNotificacoes() {
  const estilos = usarEstilos();
  const router = useRouter();
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    // 1. Pedir permissão
    async function requestPermission() {
      const { status } = await requestPermissionsAsync();
      setPermissionGranted(status === 'granted');
    }

    requestPermission();

    const navegarParaDetalhe = (habitId: string) => {
      setTimeout(() => {
        router.push({
          pathname: '/habit/[id]',
          params: { id: habitId },
        });
      }, 300);
    };

    // 2. Registrar listeners
    const receivedListener = addNotificationReceivedListener((notification) => {
      console.log('Notificação recebida', notification);
    });

    const responseListener = addNotificationResponseReceivedListener((response) => {
      console.log('Notificação tocada', response);
      const habitId = String(response?.notification?.request?.content?.data?.habitId ?? '5');

      if (AppState.currentState === 'active') {
        navegarParaDetalhe(habitId);
      } else {
        const appStateSub = AppState.addEventListener('change', (nextState) => {
          if (nextState === 'active') {
            appStateSub.remove();
            navegarParaDetalhe(habitId);
          }
        });
      }
    });

    return () => {
      receivedListener.remove();
      responseListener.remove();
    };
  }, [router]);

  const handleSchedule = async () => {
    if (!permissionGranted) {
      console.log('Permissão não concedida');
      return;
    }

    // 3. Agendar notificação para daqui a 5 segundos
    await scheduleNotificationAsync({
      content: {
        title: 'Hora do hábito!',
        body: 'Não esqueça de sua rotina.',
        data: { habitId: '5' },
      },
      trigger: {
        type: SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
      },
    });
  };

  return (
    <View style={estilos.tela}>
      <MolduraPixel>
        <View style={estilos.cabecalho}>
          <IconePixel nome="notificacoes" />
          <TextoPixel variante="tituloSecao">LEMBRETES</TextoPixel>
        </View>
        <DividerPixel />
        <TextoPixel variante="corpo">
          {permissionGranted
            ? 'Permissão concedida. O lembrete abre o detalhe do hábito ao ser tocado.'
            : 'Permissão de notificação não concedida — autorize nas configurações do sistema.'}
        </TextoPixel>
        <View style={estilos.acao}>
          <BotaoPixel
            rotulo="AGENDAR EM 5S"
            variante={permissionGranted ? 'sucesso' : 'madeira'}
            largura
            disabled={!permissionGranted}
            onPress={handleSchedule}
          />
        </View>
      </MolduraPixel>

      <BotaoPixel rotulo="VOLTAR" largura onPress={() => router.back()} />
    </View>
  );
}

export default TelaNotificacoes;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: {
      flex: 1,
      backgroundColor: papeis.fundoTela,
      justifyContent: 'center',
      padding: espacamento.lg,
      gap: espacamento.lg,
    },
    cabecalho: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
    acao: { marginTop: espacamento.md },
  }),
);
