// Atividade Aplicada (Requisito 5) — Tela de Detalhe do Hábito + Cronômetro de Foco
// Onde: src/screens/tela-detalhe-habito.tsx (rota: src/app/habit/[id].tsx)

import { useIsFocused, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FocusTimer from '../components/focus-timer';
import { useTheme } from '../context/theme-context';
import { listFocusSessions, saveFocusSession, type FocusLog } from '../services/focus-db';
import { useHabitStore } from '../store/use-habit-store';
import { getCores } from '../theme';

export function TelaDetalheHabito() {
  // ⚠️ Regra dos Hooks: declare TODOS os hooks no topo, antes de qualquer return condicional!
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const isFocused = useIsFocused();
  const { isDark } = useTheme();
  const c = getCores(isDark);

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
      <View style={[styles.container, { backgroundColor: c.fundo }]}>
        <Text style={[styles.titulo, { color: c.texto }]}>Hábito não encontrado</Text>
        <Pressable onPress={() => router.back()} style={[styles.botao, styles.botaoVoltar]}>
          <Text style={styles.textoBotao}>Voltar</Text>
        </Pressable>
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
    <View style={[styles.container, { backgroundColor: c.fundo }]}>
      <Text style={[styles.titulo, { color: c.texto }]}>{habit.title}</Text>
      <Text style={styles.id}>Hábito ID: {id}</Text>
      <Text style={[styles.status, { color: c.textoFraco }]}>
        Status: {habit.done ? '✅ Concluído' : '⬜ Pendente'}
      </Text>

      {/* O Drawer mantém esta tela montada depois do router.back() e reaproveita a mesma
          instância para outro id. Sem o isFocused o intervalo continuaria rodando fora da
          tela, e sem a key o tempo passaria de um hábito para o outro. */}
      {isFocused && <FocusTimer key={id} onSaveSession={handleSaveSession} />}

      <Text style={[styles.status, { color: c.textoFraco }]}>
        Sessões salvas: {habitSessions.length} (total {totalSeconds}s)
      </Text>

      <View style={styles.acoes}>
        <Pressable onPress={() => toggleHabit(id)} style={styles.botao}>
          <Text style={styles.textoBotao}>
            {habit.done ? 'Marcar como pendente' : 'Concluir hábito'}
          </Text>
        </Pressable>

        <Pressable onPress={handleRemove} style={[styles.botao, styles.botaoExcluir]}>
          <Text style={styles.textoBotao}>Excluir hábito</Text>
        </Pressable>

        <Pressable onPress={() => router.back()} style={[styles.botao, styles.botaoVoltar]}>
          <Text style={styles.textoBotao}>Voltar</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default TelaDetalheHabito;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, padding: 24 },
  titulo: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  id: { fontSize: 16, color: '#FF6002', fontWeight: '600' },
  status: { fontSize: 16, marginBottom: 8 },
  acoes: { width: '100%', gap: 10, marginTop: 16 },
  botao: {
    backgroundColor: '#FF6002',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoExcluir: { backgroundColor: '#c62828' },
  botaoVoltar: { backgroundColor: '#555' },
  textoBotao: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
