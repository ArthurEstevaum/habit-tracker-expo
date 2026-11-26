/**
 * Grid de 4px.
 *
 * Em pixel art todo tamanho precisa ser múltiplo inteiro da unidade base —
 * valor fracionado vira linha borrada ou de espessura irregular na tela.
 * Então: use SEMPRE estes tokens, nunca números soltos no StyleSheet.
 */

/** Unidade base. Mudar aqui reescala o app inteiro. */
export const UNIDADE = 4;

/** Multiplica a unidade base e garante inteiro. */
export const px = (n: number): number => Math.round(n) * UNIDADE;

export const espacamento = {
  nenhum: 0,
  xs: px(1), // 4
  sm: px(2), // 8
  md: px(3), // 12
  lg: px(4), // 16
  xl: px(6), // 24
  xxl: px(8), // 32
} as const;

/** Espessuras de borda — o relevo das molduras depende destes degraus. */
export const bordas = {
  fina: 2,
  media: 4,
  grossa: 6,
} as const;

/**
 * Deslocamento da sombra dura (hard shadow).
 * Pixel art não usa `elevation`/`shadowRadius`: o blur do Material quebra o
 * look. Em vez disso, uma View de cor chapada deslocada por este valor.
 */
export const sombraDura = {
  deslocamento: bordas.media,
} as const;

/** Raio de borda: sempre zero. Exportado para deixar a intenção explícita. */
export const RAIO = 0;

/** Altura mínima de alvo de toque, arredondada ao grid. */
export const ALVO_TOQUE = px(11); // 44

export type Espacamento = keyof typeof espacamento;
