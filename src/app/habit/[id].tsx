// Aula 7 — Rota dinâmica: detalhe do hábito
// Onde: src/app/habit/[id].tsx
//
// O parâmetro chega como { id: string } — é o nome do arquivo entre colchetes.

import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { HABITOS } from '../../data/habitos';
import { agendarLembrete } from '../../services/notificacoes';
import { cores, espaco, tipografia } from '../../theme';
import { rotuloDoStatus } from '../../utils/status-habito';

export default function TelaDetalheHabito() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  // Só o id viaja na rota. Um hábito registrado na Home não está no mock, então pode
  // não ser encontrado aqui — a tela precisa funcionar mesmo assim.
  const habito = HABITOS.find((h) => h.id === id);

  return (
    <View style={estilos.tela}>
      <Text style={tipografia.legenda}>Hábito ID: {id}</Text>

      {habito ? (
        <>
          <Text style={tipografia.titulo}>{habito.titulo}</Text>
          <Text style={tipografia.corpo}>Categoria: {habito.categoria}</Text>
          <Text style={tipografia.corpo}>Frequência: {habito.frequencia}</Text>
          <Text style={tipografia.corpo}>Status: {rotuloDoStatus(habito.status)}</Text>
          <Text style={tipografia.corpo}>Sequência: {habito.streakDias} dias</Text>
        </>
      ) : (
        <Text style={tipografia.corpo}>Detalhes indisponíveis para este hábito.</Text>
      )}

      <Pressable
        onPress={() => agendarLembrete({ id, titulo: habito?.titulo ?? `Hábito ${id}` })}
        style={estilos.botao}
      >
        <Text style={estilos.textoBotao}>Lembrar deste hábito em 5s</Text>
      </Pressable>

      <Pressable onPress={() => router.back()} style={estilos.botaoSecundario}>
        <Text style={estilos.textoBotaoSecundario}>Voltar para a lista</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: espaco.lg, gap: espaco.sm, justifyContent: 'center', backgroundColor: cores.fundo },
  botao: { marginTop: espaco.md, backgroundColor: '#f26522', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  textoBotao: { color: '#fff', fontWeight: '700', fontSize: 16 },
  botaoSecundario: { borderWidth: 2, borderColor: '#f26522', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  textoBotaoSecundario: { color: '#f26522', fontWeight: '700', fontSize: 16 },
});
