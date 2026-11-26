import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { bordas, criarEstilos, px, RAIO, UNIDADE, useTema } from '../../theme';
import { SpritePixel } from './SpritePixel';
import { MARCA } from './sprites';

type CheckboxPixelProps = {
  marcado: boolean;
  onToggle?: () => void;
  disabled?: boolean;
  /** Lado de cada pixel da marca. Mantenha inteiro. */
  escala?: number;
  style?: ViewStyle;
  accessibilityLabel?: string;
};

/**
 * Caixa de marcar. A marca vem de um mapa de bits, não de ícone de fonte nem de
 * PNG: assim ela nunca borra e herda a cor do tema.
 */
export function CheckboxPixel({
  marcado,
  onToggle,
  disabled = false,
  escala = UNIDADE,
  style,
  accessibilityLabel,
}: CheckboxPixelProps) {
  const { cores } = useTema();
  const estilos = usarEstilos();
  const lado = Math.round(escala);

  const preenchimento = disabled
    ? cores.pergaminhoEscuro
    : marcado
      ? cores.gramaClara
      : cores.pergaminho;

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: marcado, disabled }}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      hitSlop={px(2)}
      onPress={onToggle}
      style={[estilos.contorno, style]}
    >
      <View style={[estilos.relevo, { backgroundColor: preenchimento }]}>
        <View style={{ width: lado * 7, height: lado * 6 }}>
          {marcado ? (
            <SpritePixel
              mapa={MARCA}
              cor={disabled ? cores.textoDesabilitado : cores.contorno}
              escala={lado}
            />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const usarEstilos = criarEstilos(({ cores, papeis }) =>
  StyleSheet.create({
    contorno: {
      borderWidth: bordas.media,
      borderColor: papeis.borda,
      borderRadius: RAIO,
      alignSelf: 'flex-start',
    },
    // Afundada: a caixa parece um encaixe no painel, não um botão saltado.
    relevo: {
      borderWidth: bordas.fina,
      borderRadius: RAIO,
      borderTopColor: cores.madeiraEscura,
      borderLeftColor: cores.madeiraEscura,
      borderBottomColor: cores.pergaminhoClaro,
      borderRightColor: cores.pergaminhoClaro,
      padding: bordas.fina,
    },
  }),
);
