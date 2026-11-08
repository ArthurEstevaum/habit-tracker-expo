// Exercício 3 — useContext: Tema Claro/Escuro em todo o app
// Onde: src/screens/tela-configuracoes.tsx (rota: src/app/settings.tsx)

import { StyleSheet, Switch, Text, View } from 'react-native';
import { useTheme } from '../context/theme-context';
import { getCores } from '../theme';

export function TelaConfiguracoes() {
  const { isDark, toggleTheme } = useTheme();
  const c = getCores(isDark);

  return (
    <View style={[styles.container, { backgroundColor: c.fundo }]}>
      <Text style={[styles.titulo, { color: c.texto }]}>Configurações</Text>
      <Text style={[styles.texto, { color: c.textoFraco }]}>
        Gerencie preferências e o tema do aplicativo.
      </Text>

      <View style={[styles.linhaTema, { borderColor: c.textoFraco }]}>
        <Text style={[styles.rotulo, { color: c.texto }]}>Modo Escuro</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>
    </View>
  );
}

export default TelaConfiguracoes;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, padding: 24 },
  titulo: { fontSize: 20, fontWeight: '700' },
  texto: { fontSize: 16, textAlign: 'center' },
  linhaTema: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  rotulo: { fontSize: 16, fontWeight: '600' },
});
