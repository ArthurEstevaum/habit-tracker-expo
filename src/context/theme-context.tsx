// Exercício 3 — useContext: Tema Claro/Escuro em todo o app
// Atividade Aplicada (Requisito 1) — Tema Global Persistido (useContext + AsyncStorage)
// Onde: src/context/theme-context.tsx

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';

type ThemeContextType = {
  isDark: boolean;
  /**
   * `false` até o AsyncStorage responder.
   *
   * Sem este sinal não dá para saber se `isDark === false` significa "tema
   * claro" ou "ainda não li o disco" — e os dois casos pintam a tela de cores
   * diferentes. Quem monta a UI usa isto para segurar o splash em vez de
   * renderizar o tema errado e corrigir no frame seguinte.
   */
  carregado: boolean;
  toggleTheme: () => void;
};

const THEME_STORAGE_KEY = '@habits:theme';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [isDark, setIsDark] = useState(false);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((saved) => {
        if (saved !== null) setIsDark(saved === 'true');
      })
      .catch((error) => console.warn('Falha ao carregar o tema', error))
      // `finally`, não `then`: se a leitura falhar seguimos com o tema claro,
      // mas a UI precisa destravar de qualquer jeito — senão um erro de disco
      // deixaria o app preso no splash para sempre.
      .finally(() => setCarregado(true));
  }, []);

  const toggleTheme = () => {
    // Calculado fora do setState: um updater precisa ser puro, então não pode gravar no disco.
    const nextValue = !isDark;
    setIsDark(nextValue);
    AsyncStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(nextValue)).catch((error) =>
      console.warn('Falha ao salvar o tema', error)
    );
  };

  return (
    <ThemeContext.Provider value={{ isDark, carregado, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
}
