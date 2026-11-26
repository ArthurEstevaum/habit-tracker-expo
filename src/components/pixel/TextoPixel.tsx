import { Text, TextProps } from 'react-native';

import { useTema, type EstiloTexto } from '../../theme';

type TextoPixelProps = TextProps & {
  /** Variante tipográfica — ver `criarTipografia` em src/theme. */
  variante?: EstiloTexto;
  /** Sobrescreve a cor da variante. Use os tokens do tema ativo. */
  cor?: string;
};

/**
 * Único ponto de entrada para texto no app. Existe para que nenhum componente
 * precise declarar `fontFamily`/`fontSize` solto, para que o gotcha do
 * `fontWeight` no Android fique resolvido em um lugar só, e para que a cor siga
 * o tema ativo sem cada chamada ter que pensar nisso.
 */
export function TextoPixel({
  variante = 'corpo',
  cor,
  style,
  ...resto
}: TextoPixelProps) {
  const { tipografia } = useTema();

  return (
    <Text style={[tipografia[variante], cor ? { color: cor } : null, style]} {...resto} />
  );
}
