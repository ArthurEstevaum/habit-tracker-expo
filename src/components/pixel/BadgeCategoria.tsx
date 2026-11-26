import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

import { bordas, criarEstilos, espacamento, RAIO, useTema } from '../../theme';
import { TextoPixel } from './TextoPixel';

type BadgeCategoriaProps = {
  rotulo: string;
  /** Cor de fundo. Default: o azul claro do tema ativo. */
  cor?: string;
  /** Ícone opcional à esquerda do rótulo. */
  icone?: ReactNode;
  style?: ViewStyle;
};

/**
 * Etiqueta de categoria.
 *
 * Recebe `rotulo` e `cor` soltos em vez de um tipo `CategoriaHabito`: assim o
 * componente não precisa conhecer o domínio. Um mapa categoria -> cor por cima
 * dele resolve a ligação.
 */
export function BadgeCategoria({
  rotulo,
  cor,
  icone,
  style,
}: BadgeCategoriaProps) {
  const { cores } = useTema();
  const estilos = usarEstilos();

  return (
    <View style={[estilos.contorno, style]}>
      <View style={[estilos.conteudo, { backgroundColor: cor ?? cores.aguaClara }]}>
        {icone}
        <TextoPixel variante="rotulo" cor={cores.textoSobreAcento}>
          {rotulo.toUpperCase()}
        </TextoPixel>
      </View>
    </View>
  );
}

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    contorno: {
      borderWidth: bordas.fina,
      borderColor: papeis.borda,
      borderRadius: RAIO,
      alignSelf: 'flex-start',
    },
    conteudo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: espacamento.xs,
      paddingHorizontal: espacamento.sm,
      paddingVertical: espacamento.xs,
    },
  }),
);
