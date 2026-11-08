// Exercício 2 — useEffect: cronômetro de foco com cleanup
// Onde: src/components/focus-timer.tsx

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/theme-context';
import { getCores } from '../theme';

type FocusTimerProps = {
  onSaveSession?: (seconds: number) => void;
};

export default function FocusTimer({ onSaveSession }: FocusTimerProps) {
  const { isDark } = useTheme();
  const c = getCores(isDark);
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
    <View style={[styles.box, { backgroundColor: c.cartao }]}>
      <Text style={[styles.timer, { color: c.texto }]}>{seconds}s</Text>
      <View style={styles.actions}>
        <Pressable
          style={styles.button}
          onPress={() => setIsRunning((prev) => !prev)}
        >
          <Text style={styles.buttonText}>{isRunning ? 'Pausar' : 'Iniciar Foco'}</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.resetButton]} onPress={handleReset}>
          <Text style={styles.buttonText}>Zerar</Text>
        </Pressable>
      </View>
      {onSaveSession && seconds > 0 && (
        <Pressable
          style={[styles.button, styles.saveButton]}
          onPress={() => {
            onSaveSession(seconds);
            handleReset();
          }}
        >
          <Text style={styles.buttonText}>Salvar sessão</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 20, alignItems: 'center', borderRadius: 12 },
  timer: { fontSize: 36, fontWeight: 'bold', marginBottom: 16 },
  actions: { flexDirection: 'row', gap: 12 },
  button: { backgroundColor: '#FF6002', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  resetButton: { backgroundColor: '#555' },
  saveButton: { backgroundColor: '#2E7D32', marginTop: 12 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
