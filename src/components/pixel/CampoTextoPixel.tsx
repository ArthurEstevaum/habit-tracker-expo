import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';

import {
  ALVO_TOQUE,
  bordas,
  criarEstilos,
  espacamento,
  RAIO,
  useTema,
} from '../../theme';

type CampoTextoPixelProps = Omit<TextInputProps, 'style'> & {
  /** Ocupa toda a largura disponível do container. */
  largura?: boolean;
  style?: ViewStyle;
};

/**
 * Campo de texto afundado, como um encaixe no painel de madeira.
 *
 * O relevo é invertido em relação ao `BotaoPixel` (sombra no topo/esquerda):
 * é o que faz a área parecer rebaixada e, portanto, editável.
 *
 * A fonte vem de `tipografia.corpo`, então o texto digitado é pixel também —
 * um `TextInput` com a fonte do sistema no meio da tela quebra a ilusão
 * inteira.
 */
export function CampoTextoPixel({ largura = false, style, ...resto }: CampoTextoPixelProps) {
  const { cores, tipografia } = useTema();
  const estilos = usarEstilos();

  return (
    <View style={[estilos.contorno, largura && estilos.largura, style]}>
      <View style={estilos.relevo}>
        <TextInput
          placeholderTextColor={cores.textoDesabilitado}
          style={[tipografia.corpo, estilos.entrada]}
          {...resto}
        />
      </View>
    </View>
  );
}

const usarEstilos = criarEstilos(({ cores, papeis }) =>
  StyleSheet.create({
    contorno: {
      borderWidth: bordas.media,
      borderColor: papeis.borda,
      borderRadius: RAIO,
    },
    largura: { flex: 1 },
    relevo: {
      backgroundColor: papeis.fundoPainel,
      borderWidth: bordas.fina,
      borderRadius: RAIO,
      borderTopColor: cores.madeiraEscura,
      borderLeftColor: cores.madeiraEscura,
      borderBottomColor: cores.pergaminhoClaro,
      borderRightColor: cores.pergaminhoClaro,
    },
    entrada: {
      minHeight: ALVO_TOQUE - bordas.media * 2 - bordas.fina * 2,
      paddingHorizontal: espacamento.sm,
      paddingVertical: espacamento.xs,
    },
  }),
);
