// Atividade 1 · Aula 4 — o botão de ação reutilizável.
//
// Substitui todo `<Button>` e todo `<Text onPress>` que sobrou da Aula 3.
// Precisa ser usado em PELO MENOS DOIS lugares da tela para valer a entrega.
import { Pressable, StyleSheet, Text } from 'react-native';

import { ALVO_TOQUE, bordas, criarEstilos, espacamento, RAIO } from '../theme';

export type BotaoAcaoProps = {
  rotulo: string;
  onPressionar: () => void;
  desabilitado?: boolean;
};

export function BotaoAcao({ rotulo, onPressionar, desabilitado = false }: BotaoAcaoProps) {
  const estilos = usarEstilos();

  // Sem hex solto aqui: as cores vêm de `../theme`. A ação vai em `onPress` (nunca em
  // `onPressIn`), e `style` é função de `{ pressed }`.
  //
  // O afundamento troca luz e sombra de lado em vez de usar `opacity`: a soma
  // das bordas é constante, então o botão não reflui ao ser pressionado.
  // Sem `android_ripple` e sem `boxShadow` — o blur do Material não combina
  // com pixel art.
  return (
    <Pressable
      style={({ pressed }) => [
        estilos.botao,
        pressed && !desabilitado && estilos.botaoPressionado,
        desabilitado && estilos.botaoDesabilitado,
      ]}
      onPress={onPressionar}
      disabled={desabilitado}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityState={{ disabled: desabilitado }}
      hitSlop={{
        top: espacamento.lg,
        bottom: espacamento.lg,
        left: espacamento.lg,
        right: espacamento.lg,
      }}
    >
      <Text style={[estilos.rotulo, desabilitado && estilos.rotuloDesabilitado]}>
        {rotulo}
      </Text>
    </Pressable>
  );
}

const usarEstilos = criarEstilos(({ cores, papeis, tipografia }) =>
  StyleSheet.create({
    botao: {
      minHeight: ALVO_TOQUE,
      paddingVertical: espacamento.sm,
      paddingHorizontal: espacamento.lg,
      borderRadius: RAIO,
      backgroundColor: papeis.destaque,
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: espacamento.xs,
      borderWidth: bordas.media,
      borderColor: papeis.borda,
      borderTopColor: cores.ouroClaro,
      borderLeftColor: cores.ouroClaro,
      borderBottomColor: cores.ouroEscuro,
      borderRightColor: cores.ouroEscuro,
    },
    botaoPressionado: {
      borderTopColor: cores.ouroEscuro,
      borderLeftColor: cores.ouroEscuro,
      borderBottomColor: cores.ouroClaro,
      borderRightColor: cores.ouroClaro,
    },
    // Chapado: sem relevo, o botão deixa de parecer clicável.
    botaoDesabilitado: {
      backgroundColor: cores.pergaminhoEscuro,
      borderTopColor: cores.pergaminhoEscuro,
      borderLeftColor: cores.pergaminhoEscuro,
      borderBottomColor: cores.pergaminhoEscuro,
      borderRightColor: cores.pergaminhoEscuro,
    },
    rotulo: { ...tipografia.tituloSecao, color: cores.textoSobreAcento },
    rotuloDesabilitado: { color: cores.textoDesabilitado },
  }),
);
