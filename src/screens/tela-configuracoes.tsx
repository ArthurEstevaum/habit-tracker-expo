// Exercício 3 — useContext: Tema Claro/Escuro em todo o app
// Onde: src/screens/tela-configuracoes.tsx (rota: src/app/settings.tsx)
//
// O `isDark` vem do ThemeProvider (useContext + AsyncStorage) e seleciona a
// paleta pixel diurna ou noturna. Ver src/theme/cores.ts.

import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import {
  DividerPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { criarEstilos, espacamento, useTema } from '../theme';

export function TelaConfiguracoes() {
  const { cores, papeis, isDark, alternarTema } = useTema();
  const estilos = usarEstilos();
  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      <MolduraPixel variante="madeira">
        <View style={estilos.cabecalho}>
          <IconePixel nome="configuracoes" cor={cores.textoInvertido} />
          <TextoPixel variante="tituloTela" cor={cores.textoInvertido}>
            Configurações
          </TextoPixel>
        </View>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">APARÊNCIA</TextoPixel>
        <DividerPixel />
        <View style={estilos.linhaTema}>
          <View style={estilos.rotuloTema}>
            <IconePixel nome={isDark ? 'noite' : 'manha'} />
            <TextoPixel variante="corpo">Modo Escuro</TextoPixel>
          </View>
          <Switch
            value={isDark}
            onValueChange={alternarTema}
            trackColor={{ false: cores.pergaminhoEscuro, true: papeis.sucesso }}
            thumbColor={cores.pergaminhoClaro}
            accessibilityLabel="Alternar entre a paleta diurna e a noturna"
          />
        </View>
        <TextoPixel variante="rotulo">
          {isDark
            ? 'A fazenda à noite: fundo índigo e lamparina.'
            : 'A fazenda de dia: madeira e pergaminho.'}
        </TextoPixel>
      </MolduraPixel>

      <MolduraPixel variante="afundada">
        <TextoPixel variante="tituloSecao">SOBRE OS DADOS</TextoPixel>
        <DividerPixel />
        <TextoPixel variante="corpo" cor={cores.textoSuave}>
          Hábitos ficam no dispositivo, via AsyncStorage e SQLite.
        </TextoPixel>
      </MolduraPixel>
    </ScrollView>
  );
}

export default TelaConfiguracoes;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: { flex: 1, backgroundColor: papeis.fundoTela },
    conteudo: { padding: espacamento.lg, gap: espacamento.lg },
    cabecalho: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
    linhaTema: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: espacamento.sm,
    },
    rotuloTema: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
  }),
);
