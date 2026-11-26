// Atividade Aplicada (Requisito 5) — Tela de Detalhe do Hábito + Cronômetro de Foco
// Onde: src/screens/tela-detalhe-habito.tsx (rota: src/app/habit/[id].tsx)

import { useIsFocused, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import FocusTimer from '../components/focus-timer';
import {
  BadgeCategoria,
  BotaoPixel,
  DividerPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { listFocusSessions, saveFocusSession, type FocusLog } from '../services/focus-db';
import { useHabitStore } from '../store/use-habit-store';
import { criarEstilos, espacamento, useTema } from '../theme';

export function TelaDetalheHabito() {
  const { cores } = useTema();
  const estilos = usarEstilos();
  // ⚠️ Regra dos Hooks: declare TODOS os hooks no topo, antes de qualquer return condicional!
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const isFocused = useIsFocused();

  const habit = useHabitStore((s) => s.habits.find((h) => h.id === id));
  const toggleHabit = useHabitStore((s) => s.toggleHabit);
  const removeHabit = useHabitStore((s) => s.removeHabit);

  const [sessions, setSessions] = useState<FocusLog[]>([]);

  useEffect(() => {
    listFocusSessions()
      .then(setSessions)
      .catch((error) => console.warn('Falha ao listar sessões de foco', error));
  }, []);

  if (!habit) {
    return (
      <View style={estilos.telaCentrada}>
        <MolduraPixel variante="afundada">
          <TextoPixel variante="tituloSecao">HÁBITO NÃO ENCONTRADO</TextoPixel>
          <DividerPixel />
          <TextoPixel variante="corpo">
            Ele pode ter sido excluído enquanto esta tela estava aberta.
          </TextoPixel>
        </MolduraPixel>
        <BotaoPixel rotulo="VOLTAR" largura onPress={() => router.back()} />
      </View>
    );
  }

  const habitSessions = sessions.filter((session) => session.habitId === id);
  const totalSeconds = habitSessions.reduce((sum, session) => sum + session.seconds, 0);

  const handleSaveSession = (seconds: number) => {
    saveFocusSession(id, seconds)
      .then(listFocusSessions)
      .then(setSessions)
      .catch((error) => console.warn('Falha ao salvar sessão de foco', error));
  };

  const handleRemove = () => {
    removeHabit(id);
    router.back();
  };

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      <MolduraPixel variante="madeira">
        <TextoPixel variante="tituloTela" cor={cores.textoInvertido}>
          {habit.title}
        </TextoPixel>
        <View style={estilos.badges}>
          <BadgeCategoria
            rotulo={habit.done ? 'Concluído' : 'Pendente'}
            cor={habit.done ? cores.gramaClara : cores.ouroClaro}
          />
          <BadgeCategoria rotulo={`ID ${id}`} cor={cores.pergaminhoEscuro} />
        </View>
      </MolduraPixel>

      {/* O Drawer mantém esta tela montada depois do router.back() e reaproveita a mesma
          instância para outro id. Sem o isFocused o intervalo continuaria rodando fora da
          tela, e sem a key o tempo passaria de um hábito para o outro. */}
      {isFocused && <FocusTimer key={id} onSaveSession={handleSaveSession} />}

      <MolduraPixel>
        <View style={estilos.cabecalhoSecao}>
          <IconePixel nome="relogio" />
          <TextoPixel variante="tituloSecao">SESSÕES DE FOCO</TextoPixel>
        </View>
        <DividerPixel />
        <View style={estilos.linha}>
          <TextoPixel variante="corpo">Sessões salvas</TextoPixel>
          <TextoPixel variante="corpoForte">{habitSessions.length}</TextoPixel>
        </View>
        <View style={estilos.linha}>
          <TextoPixel variante="corpo">Tempo total</TextoPixel>
          <TextoPixel variante="corpoForte">{totalSeconds}s</TextoPixel>
        </View>
      </MolduraPixel>

      <View style={estilos.acoes}>
        <BotaoPixel
          rotulo={habit.done ? 'MARCAR COMO PENDENTE' : 'CONCLUIR HÁBITO'}
          variante={habit.done ? 'madeira' : 'sucesso'}
          largura
          onPress={() => toggleHabit(id)}
        />
        <BotaoPixel rotulo="EXCLUIR HÁBITO" variante="perigo" largura onPress={handleRemove} />
        <BotaoPixel rotulo="VOLTAR" largura onPress={() => router.back()} />
      </View>
    </ScrollView>
  );
}

export default TelaDetalheHabito;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: { flex: 1, backgroundColor: papeis.fundoTela },
    conteudo: { padding: espacamento.lg, gap: espacamento.lg },
    telaCentrada: {
      flex: 1,
      backgroundColor: papeis.fundoTela,
      justifyContent: 'center',
      padding: espacamento.lg,
      gap: espacamento.lg,
    },
    badges: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: espacamento.sm,
      marginTop: espacamento.md,
    },
    cabecalhoSecao: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
    linha: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: espacamento.xs,
    },
    acoes: { gap: espacamento.md },
  }),
);
