import { StyleSheet, View } from 'react-native';

import { IconePixel, MolduraPixel, TextoPixel } from './pixel';
import { criarEstilos, espacamento, useTema } from '../theme';

type CabecalhoProps = {
  total: number;
  concluidos: number;
};

export function Cabecalho({ total, concluidos }: CabecalhoProps) {
  const { cores } = useTema();
  const estilos = usarEstilos();

  return (
    <MolduraPixel variante="madeira" recuo={espacamento.md}>
      <View style={estilos.topo}>
        <IconePixel nome="calendario" cor={cores.textoInvertido} />
        <TextoPixel variante="tituloTela" cor={cores.textoInvertido}>
          Hábitos de hoje
        </TextoPixel>
      </View>

      <View style={estilos.linha}>
        <TextoPixel variante="rotulo" cor={cores.textoInvertido}>
          TOTAL: {total}
        </TextoPixel>
        <TextoPixel variante="rotulo" cor={cores.textoInvertido}>
          CONCLUÍDOS: {concluidos}
        </TextoPixel>
      </View>
    </MolduraPixel>
  );
}

export default Cabecalho;

const usarEstilos = criarEstilos(() =>
  StyleSheet.create({
    topo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: espacamento.md,
      marginBottom: espacamento.sm,
    },
    linha: { flexDirection: 'row', justifyContent: 'space-between' },
  }),
);
