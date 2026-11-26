// Atividade 2 — Componente de Miniatura de Foto
// Onde: src/components/miniatura-foto.tsx
//
// ATENÇÃO: este componente deve morar em src/components/, NUNCA em src/app/
// (pois qualquer arquivo em src/app vira rota no Expo Router).

import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import type { ImagePickerAsset } from 'expo-image-picker';

import { bordas, criarEstilos, RAIO } from '../theme';

type MiniaturaFotoProps = {
  item: ImagePickerAsset;
};

export function MiniaturaFoto({ item }: MiniaturaFotoProps) {
  const estilos = usarEstilos();

  // O contorno fica numa View por fora: borda direto na Image do expo-image
  // recorta a imagem em vez de emoldurá-la.
  return (
    <View style={estilos.moldura}>
      <Image
        source={{ uri: item.uri }}
        style={estilos.miniatura}
        contentFit="cover"
        recyclingKey={item.uri}
      />
    </View>
  );
}

const usarEstilos = criarEstilos(({ papeis }) =>
  StyleSheet.create({
    moldura: {
      flex: 1,
      maxWidth: '33%', // impede a última foto de esticar pela linha inteira
      borderWidth: bordas.media,
      borderColor: papeis.borda,
      borderRadius: RAIO,
    },
    miniatura: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: RAIO,
    },
  }),
);
