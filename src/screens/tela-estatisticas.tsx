// Exercício 4 (Tarefa 3) & Atividade Aplicada (Requisito 4) — Aba Estatísticas com Zustand
// Onde: src/screens/tela-estatisticas.tsx (rota: src/app/(tabs)/stats.tsx)
//
// O Switch de tema lê `isDark` do ThemeProvider (useContext + AsyncStorage) e
// alterna entre a paleta pixel diurna e a noturna.

import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import {
  BarraProgressoPixel,
  DividerPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { useHabitStore } from '../store/use-habit-store';
import { criarEstilos, espacamento, useTema } from '../theme';

export function TelaEstatisticas() {
  const { cores, papeis, isDark, alternarTema } = useTema();
  const estilos = usarEstilos();
  const habits = useHabitStore((state) => state.habits);

  const total = habits.length;
  const completed = habits.filter((habit) => habit.done).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      <MolduraPixel variante="madeira">
        <View style={estilos.cabecalho}>
          <IconePixel nome="estatisticas" cor={cores.textoInvertido} />
          <TextoPixel variante="tituloTela" cor={cores.textoInvertido}>
            Estatísticas
          </TextoPixel>
        </View>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">PROGRESSO DE HOJE</TextoPixel>
        <DividerPixel />
        <View style={estilos.linhaProgresso}>
          <TextoPixel variante="numero" cor={cores.gramaEscura}>
            {percentage}%
          </TextoPixel>
          <IconePixel nome="sequencia" cor={cores.ouroEscuro} />
        </View>
        <BarraProgressoPixel
          valor={completed}
          total={total}
          accessibilityLabel={`${completed} de ${total} hábitos concluídos`}
        />
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">CONTAGEM</TextoPixel>
        <DividerPixel />
        <Linha rotulo="Total de hábitos" valor={total} />
        <Linha rotulo="Concluídos" valor={completed} cor={cores.gramaEscura} />
        <Linha rotulo="Pendentes" valor={pending} cor={cores.ouroEscuro} />
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">TEMA</TextoPixel>
        <DividerPixel />
        <View style={estilos.linhaTema}>
          <View style={estilos.rotuloTema}>
            <IconePixel nome={isDark ? 'noite' : 'manha'} />
            <TextoPixel variante="corpo">Modo Escuro</TextoPixel>
          </View>
          <Switch
            value={isDark}
            onValueChange={alternarTema}
            trackColor={{ false: cores.pergaminhoEscuro, true: papeis.sucesso }}
            thumbColor={cores.pergaminhoClaro}
            accessibilityLabel="Alternar entre a paleta diurna e a noturna"
          />
        </View>
      </MolduraPixel>
    </ScrollView>
  );
}

function Linha({
  rotulo,
  valor,
  cor,
}: {
  rotulo: string;
  valor: number;
  cor?: string;
}) {
  const { cores } = useTema();
  const estilos = usarEstilos();

  return (
    <View style={estilos.linha}>
      <TextoPixel variante="corpo">{rotulo}</TextoPixel>
      <TextoPixel variante="corpoForte" cor={cor ?? cores.texto}>
        {valor}
      </TextoPixel>
    </View>
  );
}

export default TelaEstatisticas;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: { flex: 1, backgroundColor: papeis.fundoTela },
    conteudo: { padding: espacamento.lg, gap: espacamento.lg },
    cabecalho: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
    linhaProgresso: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: espacamento.md,
    },
    linha: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: espacamento.xs,
    },
    linhaTema: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    rotuloTema: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
  }),
);
