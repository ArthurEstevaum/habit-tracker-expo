import { StyleSheet, View, ViewStyle } from 'react-native';

import { bordas, criarEstilos, px, RAIO, useTema } from '../../theme';

type BarraProgressoPixelProps = {
  /** Quantos itens já concluídos. */
  valor: number;
  /** Total de itens. Valores <= 0 renderizam a trilha vazia. */
  total: number;
  /** Quantos blocos a trilha tem. Default: 10. */
  blocos?: number;
  /** Default: o verde de sucesso do tema ativo. */
  cor?: string;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

/**
 * Progresso em blocos discretos, não em barra contínua.
 *
 * Preenchimento contínuo produziria uma borda de sub-pixel na ponta da barra —
 * o único lugar do layout onde apareceria anti-aliasing. Arredondar para
 * blocos inteiros mantém tudo alinhado à grade e ainda combina com o gênero.
 */
export function BarraProgressoPixel({
  valor,
  total,
  blocos = 10,
  cor,
  style,
  accessibilityLabel,
}: BarraProgressoPixelProps) {
  const { cores, papeis } = useTema();
  const estilos = usarEstilos();

  const proporcao = total > 0 ? Math.min(Math.max(valor / total, 0), 1) : 0;
  const preenchidos = Math.round(proporcao * blocos);
  const corAtiva = cor ?? papeis.sucesso;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: total, now: valor }}
      style={[estilos.contorno, style]}
    >
      <View style={estilos.trilha}>
        {Array.from({ length: blocos }, (_, indice) => (
          <View
            key={indice}
            style={[
              estilos.bloco,
              {
                backgroundColor:
                  indice < preenchidos ? corAtiva : cores.pergaminhoEscuro,
              },
              // Sem margem no último: a soma tem que fechar exata na trilha.
              indice === blocos - 1 && estilos.ultimoBloco,
            ]}
          />
        ))}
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
    trilha: {
      flexDirection: 'row',
      backgroundColor: cores.pergaminhoEscuro,
      borderWidth: bordas.fina,
      borderTopColor: cores.madeiraEscura,
      borderLeftColor: cores.madeiraEscura,
      borderBottomColor: cores.pergaminhoClaro,
      borderRightColor: cores.pergaminhoClaro,
      padding: bordas.fina,
    },
    bloco: {
      flex: 1,
      height: px(3),
      marginRight: bordas.fina,
    },
    ultimoBloco: { marginRight: 0 },
  }),
);
