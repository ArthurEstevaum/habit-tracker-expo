// GALERIA → PEDIR: não precisa  LER: launchImageLibraryAsync()  PARAR: — (leitura pontual)
// CÂMERA  → PEDIR: requestCameraPermissionsAsync()  LER: launchCameraAsync()  PARAR: — (leitura pontual)
//
// Atividade 1 — Registrar Foto do Hábito (Galeria + Câmera)

import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

import {
  BotaoPixel,
  IconePixel,
  MolduraPixel,
  TextoPixel,
} from '../components/pixel';
import { bordas, criarEstilos, espacamento, useTema } from '../theme';

type Falha = 'camera-negada' | 'camera-bloqueada';

const MENSAGENS: Record<Falha, string> = {
  'camera-negada':
    'Precisamos da câmera para registrar a foto do seu hábito. Toque em "Tirar foto" novamente para autorizar — ou escolha uma foto da galeria.',
  'camera-bloqueada':
    'A câmera está bloqueada para este app. Para liberar, abra Ajustes/Configurações → Habit Tracker → Câmera. Enquanto isso, você pode escolher uma foto da galeria.',
};

const OPCOES: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [4, 3],
  quality: 0.7,
};

export function TelaRegistrarFoto() {
  const { cores } = useTema();
  const estilos = usarEstilos();
  const router = useRouter();
  const [fotoUri, setFotoUri] = useState<string | null>(null);
  const [falha, setFalha] = useState<Falha | null>(null);

  async function tirarFoto() {
    setFalha(null);

    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      setFalha(permissao.canAskAgain ? 'camera-negada' : 'camera-bloqueada');
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync(OPCOES);
    if (resultado.canceled) return;

    setFotoUri(resultado.assets[0].uri);
  }

  async function escolherDaGaleria() {
    setFalha(null);

    const resultado = await ImagePicker.launchImageLibraryAsync(OPCOES);
    if (resultado.canceled) return;

    setFotoUri(resultado.assets[0].uri);
  }

  return (
    <View style={estilos.tela}>
      {/* A moldura afundada faz a prévia parecer encaixada no painel, e o
          recuo zero evita borda dupla em volta da imagem. */}
      <MolduraPixel variante="afundada" recuo={0}>
        {fotoUri ? (
          <Image
            source={{ uri: fotoUri }}
            style={estilos.previa}
            contentFit="cover"
            transition={300}
          />
        ) : (
          <View style={[estilos.previa, estilos.semFoto]}>
            <IconePixel nome="camera" cor={cores.textoDesabilitado} />
            <TextoPixel variante="rotulo" cor={cores.textoDesabilitado}>
              NENHUMA FOTO AINDA
            </TextoPixel>
          </View>
        )}
      </MolduraPixel>

      <BotaoPixel rotulo="TIRAR FOTO" variante="sucesso" largura onPress={tirarFoto} />
      <BotaoPixel rotulo="ESCOLHER DA GALERIA" largura onPress={escolherDaGaleria} />

      {falha ? (
        <MolduraPixel variante="afundada">
          <TextoPixel variante="corpo" cor={cores.rubi}>
            {MENSAGENS[falha]}
          </TextoPixel>
        </MolduraPixel>
      ) : null}

      <BotaoPixel
        rotulo="CONCLUIR"
        variante="madeira"
        largura
        disabled={!fotoUri}
        onPress={() => router.back()}
      />
    </View>
  );
}

export default TelaRegistrarFoto;

const usarEstilos = criarEstilos(({ cores, papeis }) =>
  StyleSheet.create({
    tela: {
      flex: 1,
      backgroundColor: papeis.fundoTela,
      padding: espacamento.lg,
      gap: espacamento.md,
    },
    previa: { width: '100%', aspectRatio: 4 / 3 },
    semFoto: {
      backgroundColor: cores.pergaminhoEscuro,
      alignItems: 'center',
      justifyContent: 'center',
      gap: espacamento.sm,
      borderWidth: bordas.fina,
      borderColor: cores.pergaminhoEscuro,
    },
  }),
);
