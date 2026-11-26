import { PixelifySans_400Regular } from '@expo-google-fonts/pixelify-sans/400Regular';
import { PixelifySans_700Bold } from '@expo-google-fonts/pixelify-sans/700Bold';
import { Silkscreen_400Regular } from '@expo-google-fonts/silkscreen/400Regular';
import { Silkscreen_700Bold } from '@expo-google-fonts/silkscreen/700Bold';
import { useFonts } from 'expo-font';

/**
 * Os imports apontam para o subcaminho de cada peso, não para a raiz do pacote.
 *
 * Importar da raiz traria os 4 pesos do Pixelify Sans para o bundle (o
 * `index.js` do pacote faz `require` de todos), somando ~100 KB de fonte que
 * nunca é usada — o Metro não faz tree-shaking de asset.
 *
 * As chaves aqui são os nomes usados em `fontFamily` e têm que casar
 * exatamente com `familias` em `tipografia.ts`.
 */
export const mapaFontes = {
  PixelifySans_400Regular,
  PixelifySans_700Bold,
  Silkscreen_400Regular,
  Silkscreen_700Bold,
} as const;

/**
 * Carrega as fontes pixel. Retorna `[carregadas, erro]`.
 * A tela só deve renderizar texto depois de `carregadas === true`, senão o
 * primeiro frame sai na fonte do sistema e "pula" quando a pixel entra.
 */
export function useFontesPixel(): [boolean, Error | null] {
  return useFonts(mapaFontes);
}
