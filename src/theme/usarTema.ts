import { useTheme } from '../context/theme-context';
import { getTema, type Tema } from './tema';

/**
 * Tema ativo + o alternador.
 *
 * Lê `isDark` do ThemeProvider (Aula 8 — useContext + AsyncStorage) e devolve a
 * paleta correspondente. Precisa estar abaixo do `<ThemeProvider>`.
 */
export function useTema(): Tema & { carregado: boolean; alternarTema: () => void } {
  const { isDark, carregado, toggleTheme } = useTheme();
  return { ...getTema(isDark), carregado, alternarTema: toggleTheme };
}

/**
 * Fábrica de estilos sensível ao tema.
 *
 * `StyleSheet.create` não pode mais rodar no escopo do módulo: as cores mudam
 * em tempo de execução. Mas também não deve rodar a cada render. Esta fábrica
 * resolve os dois: a função é chamada no máximo uma vez por tema e o resultado
 * fica em cache — dois objetos de estilo no processo inteiro, não um por render.
 *
 * Uso:
 *   const usarEstilos = criarEstilos(({ cores, papeis }) => StyleSheet.create({
 *     caixa: { backgroundColor: papeis.fundoPainel, borderColor: cores.contorno },
 *   }));
 *
 *   function Componente() {
 *     const estilos = usarEstilos();
 *   }
 */
export function criarEstilos<T>(fabrica: (tema: Tema) => T): () => T {
  const cache = new Map<boolean, T>();

  return function usarEstilos(): T {
    const { isDark } = useTheme();

    let estilos = cache.get(isDark);
    if (estilos === undefined) {
      estilos = fabrica(getTema(isDark));
      cache.set(isDark, estilos);
    }
    return estilos;
  };
}
