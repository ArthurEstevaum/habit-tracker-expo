import Svg, { Path } from 'react-native-svg';

import { useTema } from '../../theme';
import { GRADE_ICONE, icones, type NomeIcone } from './icones.gerado';

export type { NomeIcone };

/**
 * Tamanhos permitidos.
 *
 * Todos múltiplos de 24, a grade do viewBox: assim 1 unidade do SVG vale um
 * número inteiro de dp e, em qualquer densidade inteira (2x, 3x), cai em pixel
 * cheio de dispositivo. Tamanho fora da grade (ex. 20) coloca as arestas em
 * meio pixel e reintroduz o anti-aliasing que estamos evitando.
 *
 * Para marcas menores que 24dp, desenhe um `SpritePixel` em vez de encolher o
 * ícone.
 */
export const tamanhosIcone = {
  base: GRADE_ICONE, // 24
  grande: GRADE_ICONE * 2, // 48
  enorme: GRADE_ICONE * 3, // 72
} as const;

type IconePixelProps = {
  nome: NomeIcone;
  /** Use `tamanhosIcone`. Default: 24. */
  tamanho?: number;
  /** Default: a cor de texto do tema ativo. */
  cor?: string;
};

export function IconePixel({
  nome,
  tamanho = tamanhosIcone.base,
  cor,
}: IconePixelProps) {
  const { cores } = useTema();
  const lado = Math.round(tamanho / GRADE_ICONE) * GRADE_ICONE || GRADE_ICONE;

  return (
    <Svg width={lado} height={lado} viewBox={`0 0 ${GRADE_ICONE} ${GRADE_ICONE}`}>
      {icones[nome].map((d, indice) => (
        <Path key={indice} d={d} fill={cor ?? cores.texto} />
      ))}
    </Svg>
  );
}
