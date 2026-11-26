import {
  Pressable,
  PressableProps,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

import {
  ALVO_TOQUE,
  bordas,
  criarEstilos,
  espacamento,
  RAIO,
  useTema,
  type Tema,
} from '../../theme';
import { TextoPixel } from './TextoPixel';

type VarianteBotao = 'madeira' | 'sucesso' | 'perigo';

type BotaoPixelProps = Omit<PressableProps, 'style'> & {
  rotulo: string;
  variante?: VarianteBotao;
  /** Ocupa toda a largura disponível. */
  largura?: boolean;
  style?: ViewStyle;
};

/**
 * Botão com afundamento físico: ao pressionar, luz e sombra do relevo trocam de
 * lado e o conteúdo desloca 2px para baixo/direita — o mesmo truque dos jogos
 * 2D. A soma das bordas é constante nos dois estados, então nada reflui.
 *
 * Sem `Animated`: interpolação suave entregaria o visual errado. A troca é
 * instantânea, como um sprite mudando de frame.
 */
export function BotaoPixel({
  rotulo,
  variante = 'madeira',
  largura = false,
  disabled,
  style,
  ...resto
}: BotaoPixelProps) {
  const tema = useTema();
  const estilos = usarEstilos();
  const faixa = faixasDe(tema)[disabled ? 'desabilitado' : variante];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={[estilos.contorno, largura && estilos.largura, style]}
      {...resto}
    >
      {({ pressed }) => {
        const afundado = pressed && !disabled;

        return (
          <View
            style={[
              estilos.relevo,
              {
                backgroundColor: faixa.preenchimento,
                borderTopColor: afundado ? faixa.sombra : faixa.luz,
                borderLeftColor: afundado ? faixa.sombra : faixa.luz,
                borderBottomColor: afundado ? faixa.luz : faixa.sombra,
                borderRightColor: afundado ? faixa.luz : faixa.sombra,
              },
            ]}
          >
            <View
              style={[
                estilos.conteudo,
                afundado && {
                  transform: [{ translateX: bordas.fina }, { translateY: bordas.fina }],
                },
              ]}
            >
              <TextoPixel variante="tituloSecao" cor={faixa.texto}>
                {rotulo}
              </TextoPixel>
            </View>
          </View>
        );
      }}
    </Pressable>
  );
}

function faixasDe({ cores }: Tema): Record<
  VarianteBotao | 'desabilitado',
  { preenchimento: string; luz: string; sombra: string; texto: string }
> {
  return {
    madeira: {
      preenchimento: cores.madeira,
      luz: cores.madeiraClara,
      sombra: cores.madeiraEscura,
      texto: cores.textoInvertido,
    },
    // Preenchimento claro: texto creme aqui reprovaria em contraste (2.65:1).
    sucesso: {
      preenchimento: cores.grama,
      luz: cores.gramaClara,
      sombra: cores.gramaEscura,
      texto: cores.textoSobreAcento,
    },
    perigo: {
      preenchimento: cores.rubi,
      luz: cores.rubiClaro,
      sombra: cores.rubiEscuro,
      texto: cores.textoInvertido,
    },
    // Chapado: sem relevo, o botão não parece clicável.
    desabilitado: {
      preenchimento: cores.pergaminhoEscuro,
      luz: cores.pergaminhoEscuro,
      sombra: cores.pergaminhoEscuro,
      texto: cores.textoDesabilitado,
    },
  };
}

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    contorno: {
      borderWidth: bordas.media,
      borderColor: papeis.borda,
      borderRadius: RAIO,
      alignSelf: 'flex-start',
    },
    largura: { alignSelf: 'stretch' },
    relevo: {
      borderWidth: bordas.media,
      borderRadius: RAIO,
    },
    conteudo: {
      minHeight: ALVO_TOQUE - bordas.media * 4,
      paddingHorizontal: espacamento.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }),
);
