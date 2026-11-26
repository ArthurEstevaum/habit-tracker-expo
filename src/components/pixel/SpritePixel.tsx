import { View, StyleSheet } from 'react-native';

import { UNIDADE } from '../../theme';

/**
 * Mapa de bits desenhado com strings. Cada caractere é um pixel:
 * `#` pinta, qualquer outro (use `.`) deixa transparente.
 *
 * Renderizar blocos de `View` em vez de uma imagem garante nitidez absoluta:
 * não há reamostragem, então nada borra em nenhuma densidade de tela — e a cor
 * vem do tema, não do arquivo.
 */
export type MapaBits = readonly string[];

type SpritePixelProps = {
  mapa: MapaBits;
  cor: string;
  /** Lado de cada pixel em dp. Mantenha inteiro. Default: a unidade do grid. */
  escala?: number;
};

export function SpritePixel({ mapa, cor, escala = UNIDADE }: SpritePixelProps) {
  const lado = Math.round(escala);

  return (
    <View style={styles.container}>
      {mapa.map((linha, y) => (
        <View key={y} style={styles.linha}>
          {Array.from(linha).map((caractere, x) => (
            <View
              key={x}
              style={{
                width: lado,
                height: lado,
                backgroundColor: caractere === '#' ? cor : 'transparent',
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'column' },
  linha: { flexDirection: 'row' },
});
