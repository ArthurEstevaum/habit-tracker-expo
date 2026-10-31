// Aula 7 — Aba Estatísticas (placeholder)
// Onde: src/app/(tabs)/stats.tsx

import { StyleSheet, Text, View } from 'react-native';

import { HABITOS } from '../../data/habitos';
import { cores, espaco, tipografia } from '../../theme';

export default function TelaEstatisticas() {
  const concluidos = HABITOS.filter((h) => h.status === 'concluido').length;

  return (
    <View style={estilos.tela}>
      <Text style={tipografia.titulo}>Estatísticas</Text>
      <Text style={tipografia.corpo}>
        {concluidos} de {HABITOS.length} hábitos concluídos
      </Text>
      <Text style={tipografia.legenda}>
        Placeholder: os números vêm do mock. Refletir o que muda na Home exige estado
        compartilhado entre telas, assunto de outra aula.
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    padding: espaco.lg,
    gap: espaco.sm,
    justifyContent: 'center',
    backgroundColor: cores.fundo,
  },
});
