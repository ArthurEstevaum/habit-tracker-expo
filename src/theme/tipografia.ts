import { Platform, TextStyle } from 'react-native';

import type { Paleta } from './cores';
import { px } from './espacamento';

/**
 * Tipografia pixel.
 *
 * Gotcha do Android: `fontWeight` é IGNORADO em fontes customizadas. Cada peso
 * tem que ser uma `fontFamily` própria — por isso os nomes abaixo já carregam
 * o peso embutido, e nenhum estilo daqui usa `fontWeight`.
 */
export const familias = {
  /** Corpo de texto — chunky e legível. */
  corpo: 'PixelifySans_400Regular',
  corpoForte: 'PixelifySans_700Bold',
  /** Títulos e labels — compacta, estilo placa de madeira. */
  titulo: 'Silkscreen_400Regular',
  tituloForte: 'Silkscreen_700Bold',
} as const;

/** Tamanhos em múltiplos pares, para a grade do glifo cair em pixel inteiro. */
export const tamanhos = {
  micro: 10,
  pequeno: 12,
  base: 16,
  medio: 20,
  grande: 24,
  enorme: 32,
} as const;

/**
 * `includeFontPadding: false` remove o padding vertical que o Android adiciona
 * em volta do texto — sem isso o baseline não alinha com a grade de 4px.
 */
const baseTexto: TextStyle = Platform.select({
  android: { includeFontPadding: false },
  default: {},
}) as TextStyle;

/**
 * As variantes carregam `color` porque a maioria dos usos é um `<Text>` com o
 * token e nada mais — sem a cor embutida eles cairiam no preto default do React
 * Native e perderiam contraste. Como a cor depende da paleta, isto é uma
 * fábrica, não uma constante.
 *
 * `lineHeight` é sempre múltiplo inteiro do grid, nunca fração do `fontSize`.
 */
export function criarTipografia(cores: Paleta) {
  return {
    tituloTela: {
      ...baseTexto,
      color: cores.texto,
      fontFamily: familias.tituloForte,
      fontSize: tamanhos.medio,
      lineHeight: px(7), // 28
      letterSpacing: 1,
    },
    tituloSecao: {
      ...baseTexto,
      color: cores.texto,
      fontFamily: familias.tituloForte,
      fontSize: tamanhos.pequeno,
      lineHeight: px(5), // 20
      letterSpacing: 1,
    },
    corpo: {
      ...baseTexto,
      color: cores.texto,
      fontFamily: familias.corpo,
      fontSize: tamanhos.base,
      lineHeight: px(6), // 24
    },
    corpoForte: {
      ...baseTexto,
      color: cores.texto,
      fontFamily: familias.corpoForte,
      fontSize: tamanhos.base,
      lineHeight: px(6), // 24
    },
    rotulo: {
      ...baseTexto,
      color: cores.textoSuave,
      fontFamily: familias.titulo,
      fontSize: tamanhos.micro,
      lineHeight: px(4), // 16
      letterSpacing: 1,
    },
    numero: {
      ...baseTexto,
      color: cores.texto,
      fontFamily: familias.corpoForte,
      fontSize: tamanhos.grande,
      lineHeight: px(8), // 32
      // Dígitos de largura fixa: sem isso um contador "pula" na horizontal a
      // cada troca de algarismo, porque a Pixelify Sans é proporcional.
      fontVariant: ['tabular-nums'],
    },
    cronometro: {
      ...baseTexto,
      color: cores.texto,
      fontFamily: familias.corpoForte,
      fontSize: tamanhos.enorme,
      lineHeight: px(10), // 40
      fontVariant: ['tabular-nums'],
    },
  } as const satisfies Record<string, TextStyle>;
}

export type Tipografia = ReturnType<typeof criarTipografia>;
export type EstiloTexto = keyof Tipografia;
