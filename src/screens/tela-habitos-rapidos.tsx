// Exercício 1 — useState: lista imutável e atualização funcional
// Onde: src/screens/tela-habitos-rapidos.tsx (rota: src/app/quick-habits.tsx)

import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import {
  BotaoPixel,
  CampoTextoPixel,
  CheckboxPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { criarEstilos, espacamento, useTema } from '../theme';

type HabitItem = {
  id: string;
  title: string;
  done: boolean;
};

export function QuickHabitsScreen() {
  const { cores } = useTema();
  const estilos = usarEstilos();
  const [text, setText] = useState('');
  const [totalClicks, setTotalClicks] = useState(0);
  const [habits, setHabits] = useState<HabitItem[]>([
    { id: '1', title: 'Beber água', done: false },
    { id: '2', title: 'Caminhar 20 min', done: true },
  ]);

  const handleAdd = () => {
    const title = text.trim();
    if (!title) return;
    setHabits((prev) => [...prev, { id: Date.now().toString(), title, done: false }]);
    setText('');
  };

  const handleToggle = (id: string) => {
    setHabits((prev) =>
      prev.map((habit) => (habit.id === id ? { ...habit, done: !habit.done } : habit))
    );
    setTotalClicks((prev) => prev + 1);
  };

  const handleRemove = (id: string) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  return (
    <View style={estilos.container}>
      <MolduraPixel variante="afundada" recuo={espacamento.md}>
        <View style={estilos.contador}>
          <IconePixel nome="energia" cor={cores.ouroEscuro} />
          <TextoPixel variante="rotulo">INTERAÇÕES HOJE: {totalClicks}</TextoPixel>
        </View>
      </MolduraPixel>

      <View style={estilos.linha}>
        <CampoTextoPixel
          largura
          value={text}
          onChangeText={setText}
          placeholder="Novo hábito..."
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <BotaoPixel
          rotulo="+"
          variante="sucesso"
          onPress={handleAdd}
          accessibilityLabel="Adicionar hábito"
        />
      </View>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        renderItem={({ item }) => (
          <MolduraPixel recuo={espacamento.md} estiloConteudo={estilos.card}>
            <CheckboxPixel
              marcado={item.done}
              onToggle={() => handleToggle(item.id)}
              accessibilityLabel={item.title}
            />
            <TextoPixel
              variante="corpo"
              cor={item.done ? cores.textoSuave : cores.texto}
              style={[estilos.cardTitulo, item.done ? estilos.concluido : null]}
            >
              {item.title}
            </TextoPixel>
            <Pressable
              onPress={() => handleRemove(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`Excluir ${item.title}`}
              hitSlop={espacamento.sm}
            >
              <IconePixel nome="fechar" cor={cores.rubi} />
            </Pressable>
          </MolduraPixel>
        )}
      />
    </View>
  );
}

export default QuickHabitsScreen;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: papeis.fundoTela,
      padding: espacamento.lg,
      gap: espacamento.md,
    },
    contador: { flexDirection: 'row', alignItems: 'center', gap: espacamento.sm },
    linha: { flexDirection: 'row', gap: espacamento.sm, alignItems: 'stretch' },
    card: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
    cardTitulo: { flex: 1 },
    concluido: { textDecorationLine: 'line-through' },
    separador: { height: espacamento.sm },
  }),
);
