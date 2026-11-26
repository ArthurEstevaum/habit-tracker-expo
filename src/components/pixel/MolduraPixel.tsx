import { StyleSheet, View, ViewProps, ViewStyle } from 'react-native';

import { bordas, criarEstilos, espacamento, RAIO, useTema, type Tema } from '../../theme';

type VarianteMoldura = 'pergaminho' | 'madeira' | 'afundada';

type MolduraPixelProps = ViewProps & {
  variante?: VarianteMoldura;
  /** Padding interno. Default: `lg` (16). */
  recuo?: number;
  /** Estilo aplicado ao conteúdo, dentro das bordas. */
  estiloConteudo?: ViewStyle;
};

/**
 * Caixa estilo diálogo de RPG, montada só com borda — sem nenhum asset.
 *
 * Três camadas, de fora para dentro:
 *   1. contorno escuro, o "traço" que fecha o sprite;
 *   2. relevo falso: luz no topo/esquerda, sombra em baixo/direita
 *      (ou o inverso, na variante `afundada`);
 *   3. o preenchimento com o conteúdo.
 *
 * `borderRadius` é 0 e não há `elevation`: o blur da sombra do Material
 * destruiria o look pixel.
 */
export function MolduraPixel({
  variante = 'pergaminho',
  recuo = espacamento.lg,
  estiloConteudo,
  style,
  children,
  ...resto
}: MolduraPixelProps) {
  const tema = useTema();
  const estilos = usarEstilos();
  const faixa = faixasDe(tema)[variante];

  return (
    <View style={[estilos.contorno, style]} {...resto}>
      <View
        style={[
          estilos.relevo,
          {
            borderTopColor: faixa.luz,
            borderLeftColor: faixa.luz,
            borderBottomColor: faixa.sombra,
            borderRightColor: faixa.sombra,
          },
        ]}
      >
        <View
          style={[
            { backgroundColor: faixa.preenchimento, padding: recuo },
            estiloConteudo,
          ]}
        >
          {children}
        </View>
      </View>
    </View>
  );
}

function faixasDe({ cores, papeis }: Tema): Record<
  VarianteMoldura,
  { preenchimento: string; luz: string; sombra: string }
> {
  return {
    pergaminho: {
      preenchimento: papeis.fundoPainel,
      luz: cores.pergaminhoClaro,
      sombra: cores.pergaminhoEscuro,
    },
    madeira: {
      preenchimento: papeis.fundoPlaca,
      luz: cores.madeiraClara,
      sombra: cores.madeiraEscura,
    },
    // Invertida: parece um buraco no painel. Útil para trilhas e campos de input.
    afundada: {
      preenchimento: cores.pergaminhoEscuro,
      luz: cores.madeiraEscura,
      sombra: cores.pergaminhoClaro,
    },
  };
}

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    contorno: {
      borderWidth: bordas.media,
      borderColor: papeis.borda,
      borderRadius: RAIO,
    },
    relevo: {
      borderWidth: bordas.fina,
      borderRadius: RAIO,
    },
  }),
);
