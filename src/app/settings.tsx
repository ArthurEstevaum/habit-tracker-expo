// Aula 7 — Tela Configurações
// Onde: src/app/settings.tsx

import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { pedirPermissaoNotificacoes } from '../services/notificacoes';

export default function TelaConfiguracoes() {
  const [permitido, setPermitido] = useState<boolean | null>(null);

  async function verificar() {
    setPermitido(await pedirPermissaoNotificacoes());
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Configurações</Text>

      <Pressable onPress={verificar} style={estilos.botao}>
        <Text style={estilos.textoBotao}>Verificar permissão de notificações</Text>
      </Pressable>

      {permitido !== null && (
        <Text style={estilos.status}>
          {permitido ? 'Notificações permitidas ✅' : 'Notificações bloqueadas — libere nos ajustes do aparelho.'}
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, padding: 24, gap: 16, justifyContent: 'center' },
  titulo: { fontSize: 22, fontWeight: '700', color: '#333' },
  botao: { backgroundColor: '#f26522', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  textoBotao: { color: '#fff', fontWeight: '700', fontSize: 16 },
  status: { fontSize: 15, color: '#666', textAlign: 'center' },
});
