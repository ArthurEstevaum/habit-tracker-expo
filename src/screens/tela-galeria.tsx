// Atividade 2 — A Galeria do Hábito
//
// Por que a seleção múltipla e o recorte (allowsEditing) NÃO convivem:
// Quando `allowsMultipleSelection: true` está ativo, o seletor nativo do sistema
// operacional permite marcar várias fotos de uma só vez e desativa a etapa individual
// de recorte (`allowsEditing` é ignorado pelo sistema), pois não existe fluxo nativo
// para recortar múltiplas imagens em lote antes de devolvê-las ao app.

import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// Regra de ouro da arquitetura: o componente de miniatura mora em src/components/,
// NUNCA declarado dentro de src/app/ para não gerar rotas fantasmas.
import { MiniaturaFoto } from '../components/miniatura-foto';
import { BotaoPixel, IconePixel, MolduraPixel, TextoPixel } from '../components/pixel';
import { criarEstilos, espacamento, useTema } from '../theme';

function renderMiniatura({ item }: { item: ImagePicker.ImagePickerAsset }) {
  return <MiniaturaFoto item={item} />;
}

function ListaVazia() {
  const { cores } = useTema();

  return (
    <MolduraPixel variante="afundada">
      <View style={{ alignItems: 'center', gap: espacamento.sm }}>
        <IconePixel nome="galeria" cor={cores.textoDesabilitado} />
        <TextoPixel variante="rotulo" cor={cores.textoDesabilitado}>
          NENHUMA FOTO ESCOLHIDA AINDA
        </TextoPixel>
      </View>
    </MolduraPixel>
  );
}

export function TelaGaleria() {
  const estilos = usarEstilos();
  const [fotos, setFotos] = useState<ImagePicker.ImagePickerAsset[]>([]);

  async function escolherFotos() {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 6,
      quality: 0.7,
    });

    if (resultado.canceled) return;
    setFotos(resultado.assets);
  }

  return (
    <View style={estilos.tela}>
      <BotaoPixel
        rotulo="ESCOLHER ATÉ 6 FOTOS"
        variante="sucesso"
        largura
        onPress={escolherFotos}
      />

      <FlatList
        data={fotos}
        keyExtractor={(foto) => foto.uri}
        renderItem={renderMiniatura}
        numColumns={3}
        columnWrapperStyle={estilos.linha}
        contentContainerStyle={estilos.grade}
        ListEmptyComponent={ListaVazia}
      />
    </View>
  );
}

export default TelaGaleria;

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    tela: {
      flex: 1,
      backgroundColor: papeis.fundoTela,
      padding: espacamento.lg,
      gap: espacamento.lg,
    },
    grade: { gap: espacamento.sm },
    linha: { gap: espacamento.sm },
  }),
);
