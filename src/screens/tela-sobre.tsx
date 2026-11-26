import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  BotaoPixel,
  DividerPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { criarEstilos, espacamento, useTema } from '../theme';

export function TelaSobre() {
  const { cores } = useTema();
  const estilos = usarEstilos();
  const router = useRouter();

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      <MolduraPixel variante="madeira">
        <View style={estilos.cabecalho}>
          <IconePixel nome="sobre" cor={cores.textoInvertido} />
          <TextoPixel variante="tituloTela" cor={cores.textoInvertido}>
            Sobre
          </TextoPixel>
        </View>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">RASTREADOR DE MICRO-HÁBITOS</TextoPixel>
        <DividerPixel />
        <TextoPixel variante="corpo">
          Acompanhe seus hábitos diários com estado global compartilhado via
          Zustand e persistência em disco com AsyncStorage e SQLite.
        </TextoPixel>
      </MolduraPixel>

      <MolduraPixel variante="afundada">
        <TextoPixel variante="rotulo">VERSÃO</TextoPixel>
        <TextoPixel variante="corpo">Aula 8 — Hooks, Zustand e Persistência Local</TextoPixel>
      </MolduraPixel>

      <BotaoPixel rotulo="VOLTAR" largura onPress={() => router.back()} />
    </ScrollView>
  );
}

export default TelaSobre;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: { flex: 1, backgroundColor: papeis.fundoTela },
    conteudo: { padding: espacamento.lg, gap: espacamento.lg },
    cabecalho: { flexDirection: 'row', alignItems: 'center', gap: espacamento.md },
  }),
);
