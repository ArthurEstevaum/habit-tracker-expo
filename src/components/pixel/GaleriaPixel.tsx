import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { criarEstilos, espacamento, tamanhos, useTema } from '../../theme';
import { BadgeCategoria } from './BadgeCategoria';
import { BarraProgressoPixel } from './BarraProgressoPixel';
import { BotaoPixel } from './BotaoPixel';
import { CheckboxPixel } from './CheckboxPixel';
import { DividerPixel } from './DividerPixel';
import { IconePixel, tamanhosIcone, type NomeIcone } from './IconePixel';
import { MolduraPixel } from './MolduraPixel';
import { SpritePixel } from './SpritePixel';
import { GOTA } from './sprites';
import { TextoPixel } from './TextoPixel';

const ICONES_DEMO: NomeIcone[] = [
  'exercicio',
  'leitura',
  'sono',
  'alimentacao',
  'meditacao',
  'sequencia',
  'conquista',
  'manha',
  'noite',
  'calendario',
];

/**
 * Vitrine dos primitivos pixel — serve para conferir tipografia, cores e
 * componentes num dispositivo real. É andaime de desenvolvimento: pode sair do
 * `App.tsx` quando as telas de verdade existirem.
 */
export function GaleriaPixel() {
  const { cores, isDark, alternarTema } = useTema();
  const estilos = usarEstilos();
  const [marcados, setMarcados] = useState([true, false, true]);

  const alternar = (indice: number) =>
    setMarcados((atual) =>
      atual.map((valor, i) => (i === indice ? !valor : valor)),
    );

  const concluidos = marcados.filter(Boolean).length;

  return (
    <ScrollView
      style={estilos.tela}
      contentContainerStyle={estilos.conteudo}
      showsVerticalScrollIndicator={false}
    >
      <MolduraPixel variante="madeira">
        <TextoPixel variante="tituloTela" cor={cores.textoInvertido}>
          Hábitos de hoje
        </TextoPixel>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">TEMA</TextoPixel>
        <DividerPixel />
        <BotaoPixel
          rotulo={isDark ? 'ACENDER O DIA' : 'CAIR A NOITE'}
          variante="madeira"
          largura
          onPress={alternarTema}
        />
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">TIPOGRAFIA</TextoPixel>
        <DividerPixel />
        <TextoPixel variante="corpo">Beber água e alongar — ação concluída.</TextoPixel>
        <TextoPixel variante="corpoForte">Sequência de 12 dias!</TextoPixel>
        <TextoPixel variante="rotulo" cor={cores.textoSuave}>
          RÓTULO EM CAIXA ALTA
        </TextoPixel>
        <TextoPixel variante="numero" cor={cores.gramaEscura}>
          {concluidos}/{marcados.length}
        </TextoPixel>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">PROGRESSO</TextoPixel>
        <DividerPixel />
        <BarraProgressoPixel
          valor={concluidos}
          total={marcados.length}
          accessibilityLabel="Hábitos concluídos hoje"
        />
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">CHECKBOX</TextoPixel>
        <DividerPixel />
        {marcados.map((marcado, indice) => (
          <View key={indice} style={estilos.linha}>
            <CheckboxPixel
              marcado={marcado}
              onToggle={() => alternar(indice)}
              accessibilityLabel={`Hábito ${indice + 1}`}
            />
            <TextoPixel variante="corpo">Hábito {indice + 1}</TextoPixel>
          </View>
        ))}
        <View style={estilos.linha}>
          <CheckboxPixel marcado disabled />
          <TextoPixel variante="corpo" cor={cores.textoDesabilitado}>
            Desabilitado
          </TextoPixel>
        </View>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">BOTÕES</TextoPixel>
        <DividerPixel />
        <View style={estilos.coluna}>
          <BotaoPixel rotulo="CONCLUIR" variante="sucesso" />
          <BotaoPixel rotulo="ADIAR" variante="madeira" />
          <BotaoPixel rotulo="REMOVER" variante="perigo" />
          <BotaoPixel rotulo="INDISPONÍVEL" disabled />
          <BotaoPixel rotulo="LARGURA TOTAL" largura />
        </View>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">CATEGORIAS</TextoPixel>
        <DividerPixel />
        <View style={estilos.grade}>
          <BadgeCategoria rotulo="Exercício" cor={cores.gramaClara} />
          <BadgeCategoria rotulo="Leitura" cor={cores.aguaClara} />
          <BadgeCategoria rotulo="Sono" cor={cores.ouroClaro} />
          <BadgeCategoria
            rotulo="Água"
            cor={cores.aguaClara}
            icone={<SpritePixel mapa={GOTA} cor={cores.aguaEscura} escala={2} />}
          />
        </View>
      </MolduraPixel>

      <MolduraPixel>
        <TextoPixel variante="tituloSecao">ÍCONES</TextoPixel>
        <DividerPixel />
        <View style={estilos.grade}>
          {ICONES_DEMO.map((nome) => (
            <View key={nome} style={estilos.celulaIcone}>
              <IconePixel nome={nome} tamanho={tamanhosIcone.base} />
              <TextoPixel variante="rotulo" cor={cores.textoSuave}>
                {nome}
              </TextoPixel>
            </View>
          ))}
        </View>
      </MolduraPixel>

      <MolduraPixel variante="afundada">
        <TextoPixel variante="tituloSecao">MOLDURA AFUNDADA</TextoPixel>
        <DividerPixel />
        <TextoPixel variante="corpo">
          Mesma técnica de relevo, com luz e sombra invertidas.
        </TextoPixel>
      </MolduraPixel>
    </ScrollView>
  );
}

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: { flex: 1, backgroundColor: papeis.fundoTela },
    conteudo: {
      padding: espacamento.lg,
      gap: espacamento.lg,
      paddingBottom: espacamento.xxl,
    },
    linha: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: espacamento.md,
      marginBottom: espacamento.sm,
    },
    coluna: { gap: espacamento.md, alignItems: 'flex-start' },
    grade: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: espacamento.md,
    },
    celulaIcone: {
      alignItems: 'center',
      gap: espacamento.xs,
      width: tamanhos.enorme * 2,
    },
  }),
);
