// Tela de criar/editar Habito (Aula 3 · Atividade 1).
// Ainda não está ligada a nenhuma navegação — a Aula 3 não cobre isso.
// Para pré-visualizar enquanto você desenvolve: troque temporariamente o conteúdo
// renderizado dentro de <View style={estilos.conteudo}> em App.tsx por <HabitoForm />,
// e desfaça a troca antes de entregar.
import { useState } from 'react';
import { ScrollView, View, Text, TextInput, Switch, Button, StyleSheet } from 'react-native';
import { RAIO, criarEstilos, espacamento } from '../theme';

export function HabitoForm() {
  const estilos = usarEstilos();
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [lembrete, setLembrete] = useState(false);

  // Válido quando o título não está vazio — sem contar espaços.
  const tituloVazio = titulo.trim().length === 0;

  return (
    <ScrollView style={estilos.tela}>
      <View style={estilos.conteudo}>
        <Text style={estilos.rotulo}>Título</Text>
        {/* Controlado, e com o estilo de inválido SOMADO (array), não trocado. */}
        <TextInput 
          style={[estilos.input, tituloVazio && estilos.inputInvalido]} 
          placeholder="Ex.: Beber 2L de água"
          value={titulo}
          onChangeText={setTitulo}
          />

        <Text style={estilos.rotulo}>Descrição</Text>
        <TextInput 
          style={estilos.input} 
          placeholder="Opcional"
          value={descricao}
          onChangeText={setDescricao}
          />

        <View style={estilos.linha}>
          <Text style={estilos.rotulo}>Lembrete diário</Text>
          {/* Sem `value` o Switch volta sozinho ao valor anterior. */}
          <Switch 
            value={lembrete}
            onValueChange={setLembrete} />
        </View>

        {/* O Button não aceita `style` — por isso a View estilizada em volta. */}
        <View style={estilos.areaBotao}>
          <Button title="Salvar" onPress={() => {}} disabled={tituloVazio} />
        </View>
      </View>
    </ScrollView>
  );
}

const usarEstilos = criarEstilos(({ papeis, tipografia }) =>
  StyleSheet.create({
    tela: {
      flex: 1,
      backgroundColor: papeis.fundoTela,
    },
    conteudo: {
      // Daqui saem todos os espaçamentos do formulário.
      padding: espacamento.lg,
      gap: espacamento.sm,
    },
    input: {
      borderWidth: 1,
      padding: 8,
      borderColor: papeis.destaque,
      borderRadius: RAIO,
      fontSize: tipografia.corpo.fontSize,
    },
    inputInvalido: {
      // Só o que MUDA em relação ao `input` normal.
      borderColor: papeis.perigo,
    },
    linha: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    rotulo: tipografia.rotulo,
    areaBotao: {
      borderRadius: RAIO,
      overflow: 'hidden',
      // `margin` aqui é legítima: é espaço EM VOLTA do grupo, não entre irmãos.
      marginTop: espacamento.lg,
    },
  }),
);
