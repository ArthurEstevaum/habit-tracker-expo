import { StyleSheet, Text, View } from 'react-native';

import { BotaoAcao } from './botao-acao';
import { criarEstilos, espacamento } from '../theme';

type ListaVaziaProps = {
  primeiroAcesso: boolean;
  termo?: string;
  onLimparBusca: () => void;
};

export function ListaVazia(props: ListaVaziaProps) {
  const estilos = usarEstilos();
  if (props.primeiroAcesso) { 
    return (
      <View style={estilos.vazio}>
        <Text style={estilos.titulo}>Nenhum hábito cadastrado</Text>
        <Text style={estilos.apoio}>Toque em “Novo hábito” para começar.</Text>
      </View>
    );
  }

  return (
    <View style={estilos.vazio}>
      <Text style={estilos.titulo}>Nenhum hábito encontrado</Text>
      <Text style={estilos.apoio}>Limpe o campo de busca para ver todos os hábitos.</Text>
      <BotaoAcao
        rotulo="Limpar busca"
        onPressionar={props.onLimparBusca}
      />
    </View>
  );
}

const usarEstilos = criarEstilos(({ cores, tipografia }) =>
  StyleSheet.create({
    vazio: { alignItems: 'center', gap: espacamento.xs, paddingVertical: espacamento.xl * 2 },
    titulo: { ...tipografia.corpoForte,  color: cores.texto },
    apoio: { ...tipografia.rotulo, textAlign: 'center' },
  }),
);
