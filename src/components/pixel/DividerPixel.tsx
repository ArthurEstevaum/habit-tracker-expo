import { StyleSheet, View, ViewStyle } from 'react-native';

import { bordas, criarEstilos, espacamento } from '../../theme';

type DividerPixelProps = {
  style?: ViewStyle;
};

/**
 * Separador "entalhado": uma linha escura seguida de uma clara. Duas linhas de
 * 2px dão a ilusão de um sulco na madeira — o mesmo truque do relevo das
 * molduras, reduzido a um eixo.
 */
export function DividerPixel({ style }: DividerPixelProps) {
  const estilos = usarEstilos();

  return (
    <View style={[estilos.container, style]}>
      <View style={estilos.sulco} />
      <View style={estilos.luz} />
    </View>
  );
}

const usarEstilos = criarEstilos(({ cores }) =>
  StyleSheet.create({
    container: {
      alignSelf: 'stretch',
      marginVertical: espacamento.md,
    },
    sulco: {
      height: bordas.fina,
      backgroundColor: cores.madeiraEscura,
    },
    luz: {
      height: bordas.fina,
      backgroundColor: cores.pergaminhoClaro,
    },
  }),
);
