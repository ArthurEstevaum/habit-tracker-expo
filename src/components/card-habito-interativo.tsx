// components/card-habito-interativo.tsx
import { useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import { BotaoPixel, CheckboxPixel, DividerPixel, MolduraPixel, TextoPixel } from './pixel';
import { criarEstilos, espacamento, useTema } from '../theme';

export default function CardHabitoInterativo() {
  const { cores, papeis } = useTema();
  const estilos = usarEstilos();
  const [concluido, setConcluido] = useState(false);
  const [lembrete, setLembrete] = useState(false);

  // Forma de função: o novo valor deriva do anterior.
  const alternar = () => {
    setConcluido((prev) => !prev);
  };

  return (
    <MolduraPixel variante={concluido ? 'afundada' : 'pergaminho'}>
      <View style={estilos.topo}>
        <CheckboxPixel
          marcado={concluido}
          onToggle={alternar}
          accessibilityLabel="Beber 2L de água"
        />
        <TextoPixel
          variante="corpoForte"
          cor={concluido ? cores.textoSuave : cores.texto}
          style={[estilos.titulo, concluido ? estilos.tituloConcluido : null]}
          onPress={alternar}
        >
          Beber 2L de água
        </TextoPixel>
      </View>

      <DividerPixel />

      <View style={estilos.linha}>
        <TextoPixel variante="corpo">Lembrete diário</TextoPixel>
        {/* Sem `value` o Switch volta sozinho ao valor anterior. */}
        <Switch
          value={lembrete}
          onValueChange={setLembrete}
          trackColor={{ false: cores.pergaminhoEscuro, true: papeis.sucesso }}
          thumbColor={cores.pergaminhoClaro}
        />
      </View>

      <BotaoPixel
        rotulo={concluido ? 'DESMARCAR' : 'MARCAR CONCLUÍDO'}
        variante={concluido ? 'madeira' : 'sucesso'}
        largura
        style={estilos.acao}
        onPress={alternar}
      />
    </MolduraPixel>
  );
}

const usarEstilos = criarEstilos(() =>
  StyleSheet.create({
    topo: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
    titulo: { flex: 1 },
    tituloConcluido: { textDecorationLine: 'line-through' },
    linha: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: espacamento.md,
    },
    acao: { marginTop: espacamento.xs },
  }),
);
