// Atividade Aplicada (Requisito 3) — Aba Home conectada ao useHabitStore e useTheme
// Onde: src/screens/tela-habitos.tsx (rota: src/app/(tabs)/index.tsx)

import { useEffect, useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { requestPermissionsAsync } from 'expo-notifications/build/NotificationPermissions';
import {
  addNotificationReceivedListener,
  addNotificationResponseReceivedListener,
} from 'expo-notifications/build/NotificationsEmitter';
import { setNotificationHandler } from 'expo-notifications/build/NotificationsHandler';
import { SchedulableTriggerInputTypes } from 'expo-notifications/build/Notifications.types';
import { scheduleNotificationAsync } from 'expo-notifications/build/scheduleNotificationAsync';
import { AppState, FlatList, Pressable, StyleSheet, View } from 'react-native';

import {
  BotaoPixel,
  CampoTextoPixel,
  CheckboxPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { useHabitStore } from '../store/use-habit-store';
import { criarEstilos, espacamento, useTema } from '../theme';

setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function TelaHabitos() {
  const { cores } = useTema();
  const estilos = usarEstilos();
  const router = useRouter();
  const [novoHabitoTexto, setNovoHabitoTexto] = useState('');
  const [permissionGranted, setPermissionGranted] = useState(false);
  const habits = useHabitStore((s) => s.habits);
  const addHabit = useHabitStore((s) => s.addHabit);
  const toggleHabit = useHabitStore((s) => s.toggleHabit);

  useEffect(() => {
    async function requestPermission() {
      const { status } = await requestPermissionsAsync();
      setPermissionGranted(status === 'granted');
    }

    requestPermission();

    const receivedListener = addNotificationReceivedListener((notification) => {
      console.log('Notificação recebida', notification);
    });

    const navegarParaDetalhe = (habitId: string) => {
      setTimeout(() => {
        router.push({
          pathname: '/habit/[id]',
          params: { id: habitId },
        });
      }, 300);
    };

    const responseListener = addNotificationResponseReceivedListener((response) => {
      console.log('Notificação tocada', response);
      const habitId = String(response?.notification?.request?.content?.data?.habitId ?? '1');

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

  async function agendarLembrete() {
    if (!permissionGranted) {
      const { status } = await requestPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permissão não concedida');
        return;
      }
      setPermissionGranted(true);
    }

    await scheduleNotificationAsync({
      content: {
        title: 'Hora do hábito!',
        body: 'Não esqueça de sua rotina.',
        data: { habitId: '1' },
      },
      trigger: {
        type: SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
      },
    });
  }

  function handleAdicionarHabito() {
    if (!novoHabitoTexto.trim()) return;
    addHabit(novoHabitoTexto);
    setNovoHabitoTexto('');
  }

  function abrirDetalhe(id: string) {
    router.push({
      pathname: '/habit/[id]',
      params: { id },
    });
  }

  const concluidos = habits.filter((habit) => habit.done).length;

  return (
    <View style={estilos.tela}>
      <View style={estilos.conteudo}>
        <MolduraPixel variante="madeira" recuo={espacamento.md}>
          <View style={estilos.cabecalho}>
            <IconePixel nome="inicio" cor={cores.textoInvertido} />
            <TextoPixel variante="tituloTela" cor={cores.textoInvertido}>
              Hábitos de hoje
            </TextoPixel>
            <TextoPixel variante="corpoForte" cor={cores.textoInvertido}>
              {concluidos}/{habits.length}
            </TextoPixel>
          </View>
        </MolduraPixel>

        <View style={estilos.linhaInput}>
          <CampoTextoPixel
            largura
            placeholder="Novo hábito..."
            value={novoHabitoTexto}
            onChangeText={setNovoHabitoTexto}
            onSubmitEditing={handleAdicionarHabito}
            returnKeyType="done"
          />
          <BotaoPixel
            rotulo="+"
            variante="sucesso"
            onPress={handleAdicionarHabito}
            accessibilityLabel="Adicionar hábito"
          />
        </View>

        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={estilos.separador} />}
          ListEmptyComponent={
            <MolduraPixel variante="afundada">
              <TextoPixel variante="corpo">
                Nenhum hábito ainda. Escreva o primeiro acima.
              </TextoPixel>
            </MolduraPixel>
          }
          renderItem={({ item }) => (
            <MolduraPixel recuo={espacamento.md} estiloConteudo={estilos.card}>
              <CheckboxPixel
                marcado={item.done}
                onToggle={() => toggleHabit(item.id)}
                accessibilityLabel={item.title}
              />

              <Pressable onPress={() => abrirDetalhe(item.id)} style={estilos.cardTitulo}>
                <TextoPixel
                  variante="corpo"
                  cor={item.done ? cores.textoSuave : cores.texto}
                  style={item.done ? estilos.tituloConcluido : undefined}
                >
                  {item.title}
                </TextoPixel>
              </Pressable>

              <IconePixel nome="avancar" cor={cores.textoSuave} />
            </MolduraPixel>
          )}
        />
      </View>

      <View style={estilos.rodape}>
        <BotaoPixel
          rotulo="AGENDAR LEMBRETE (5S)"
          variante="madeira"
          largura
          onPress={agendarLembrete}
        />

        <Link href="/about" asChild>
          <Pressable style={estilos.linkSobre}>
            <TextoPixel variante="rotulo" cor={cores.textoSobreFundo}>
              SOBRE O APP
            </TextoPixel>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

export default TelaHabitos;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: { flex: 1, backgroundColor: papeis.fundoTela },
    conteudo: { flex: 1, padding: espacamento.lg, gap: espacamento.md },
    cabecalho: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: espacamento.md,
    },
    linhaInput: { flexDirection: 'row', gap: espacamento.sm, alignItems: 'stretch' },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: espacamento.md,
    },
    cardTitulo: { flex: 1 },
    tituloConcluido: { textDecorationLine: 'line-through' },
    separador: { height: espacamento.sm },
    rodape: { padding: espacamento.lg, gap: espacamento.md },
    linkSobre: { alignItems: 'center', paddingVertical: espacamento.xs },
  }),
);
