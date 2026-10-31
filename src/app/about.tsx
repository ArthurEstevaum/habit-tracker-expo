// Atividade 1 — Tela Sobre
// Onde: src/app/about.tsx

import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function TelaSobre() {
  const router = useRouter();

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Rastreador de Micro-hábitos</Text>
      <Text style={estilos.subtitulo}>Versão: Aula 7 (Drawer, Tabs, Rotas dinâmicas & Notificações)</Text>

      <Text style={estilos.limitacao}>
        Toque em um hábito para ver o detalhe; segure para alternar o status ou remover.
        A foto registrada ainda não volta para a lista de hábitos.
      </Text>

      <Pressable onPress={() => router.back()} style={estilos.botao}>
        <Text style={estilos.textoBotao}>Voltar</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: 24, gap: 16, justifyContent: 'center' },
  titulo: { fontSize: 22, fontWeight: '700', color: '#333' },
  subtitulo: { fontSize: 16, color: '#666' },
  limitacao: { fontSize: 14, color: '#999', fontStyle: 'italic', lineHeight: 20 },
  botao: { backgroundColor: '#f26522', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  textoBotao: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
