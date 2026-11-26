// Exercício 2 — useEffect: cronômetro de foco com cleanup
// Onde: src/components/focus-timer.tsx

import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  BotaoPixel,
  DividerPixel,
  MolduraPixel,
  TextoPixel,
} from './pixel';
import { criarEstilos, espacamento } from '../theme';

type FocusTimerProps = {
  onSaveSession?: (seconds: number) => void;
};

export default function FocusTimer({ onSaveSession }: FocusTimerProps) {
  const estilos = usarEstilos();
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <MolduraPixel>
      <TextoPixel variante="tituloSecao">CRONÔMETRO DE FOCO</TextoPixel>
      <DividerPixel />

      <View style={estilos.mostrador}>
        <MolduraPixel variante="afundada" recuo={espacamento.md}>
          <TextoPixel variante="cronometro">{seconds}s</TextoPixel>
        </MolduraPixel>
      </View>

      <View style={estilos.acoes}>
        <BotaoPixel
          rotulo={isRunning ? 'PAUSAR' : 'INICIAR FOCO'}
          variante={isRunning ? 'madeira' : 'sucesso'}
          onPress={() => setIsRunning((prev) => !prev)}
        />
        <BotaoPixel rotulo="ZERAR" onPress={handleReset} disabled={seconds === 0} />
      </View>

      {onSaveSession && seconds > 0 ? (
        <BotaoPixel
          rotulo="SALVAR SESSÃO"
          variante="sucesso"
          largura
          style={estilos.salvar}
          onPress={() => {
            onSaveSession(seconds);
            handleReset();
          }}
        />
      ) : null}
    </MolduraPixel>
  );
}

const usarEstilos = criarEstilos(() =>
  StyleSheet.create({
    mostrador: { alignItems: 'center', marginBottom: espacamento.md },
    acoes: { flexDirection: 'row', gap: espacamento.md, flexWrap: 'wrap' },
    salvar: { marginTop: espacamento.md },
  }),
);
