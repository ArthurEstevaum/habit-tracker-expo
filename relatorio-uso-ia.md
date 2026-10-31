# Relatório de uso de IA — Aula 7 (Atividade aplicada)

**Projeto:** Rastreador de Hábitos (habit-tracker-expo)
**Atividade:** Parte 2 — App com Drawer, Tabs, rotas dinâmicas e notificações
**Branch:** `feature/aula_07_push_notification`

---

## 1. Ferramentas utilizadas

| Item | Detalhe |
|---|---|
| Ferramenta | **Claude Code** (Anthropic), agente de programação no terminal |
| Modelo (LLM) | **Claude Opus 5.5** (`claude-opus-5-5`) |
| Ferramentas do agente | Leitura e escrita de arquivos do projeto, execução de comandos no terminal (`tsc`, `expo export`, `git`), leitura do código-fonte das bibliotecas em `node_modules`, pesquisa na web |
| Skills / Agents | Nenhuma skill nem subagente foi usado. Todo o trabalho foi feito por um único agente, na mesma conversa |
| Memória | O agente salvou uma nota sobre o problema de notificações no Expo Go para consultar em sessões futuras |

## 2. Como a IA foi usada

1. **Implementação inicial.** Colei o enunciado da Parte 2 e pedi para seguir as instruções. A IA leu o projeto (rotas existentes, `tela-habitos.tsx`, componentes, mock de dados e as resoluções dos exercícios guiados em `exercicios/`) e gerou:
   - `src/app/_layout.tsx`: Drawer com Home, Sobre e Configurações (MaterialIcons), mais as rotas escondidas do menu (`habit/[id]`, `registrar-foto`, `galeria`) e os listeners de notificação
   - `src/app/(tabs)/_layout.tsx`, `index.tsx` e `stats.tsx`: abas Home e Estatísticas (Feather)
   - `src/app/habit/[id].tsx`: detalhe do hábito, que lê `{ id }` com `useLocalSearchParams`
   - `src/app/settings.tsx`; `src/app/sobre.tsx` renomeado para `about.tsx`
   - `src/services/notificacoes.ts`: handler de foreground, permissão, canal Android e agendamento em 5 s
   - Mudanças em `item-habito.tsx`, `CardHabito.tsx` e `tela-habitos.tsx`: o toque abre o detalhe, o toque longo abre um menu (alternar status ou remover) e foi criado o botão "Agendar lembrete (5s)"
2. **Validação feita pela IA:** `npx tsc --noEmit` sem erros e `npx expo export --platform android` gerando o bundle. **A IA não executou o app em aparelho nem em emulador.** Os testes no celular foram feitos por mim, no Expo Go (Android).
3. **Depuração:** levei para a IA os erros que apareceram no meu celular. Os problemas e as correções estão na seção 3.
4. **Pesquisa:** pedi que a IA verificasse se os problemas eram documentados e como instalar um development build sem cabo.
5. **Ambiente:** a IA configurou `ANDROID_HOME` no meu `~/.zshrc` e explicou o pareamento do `adb` por Wi-Fi.

## 3. Erros encontrados e correções

### Erro 1: crash ao criar o canal de notificação no Android

**O que aconteceu:** ao abrir o app no Expo Go, verifiquei que apareceu um erro não tratado:

```
ERROR  [Error: Uncaught (in promise, id: 0) Error: Call to function
'ExpoNotificationChannelManager.setNotificationChannelAsync' has been rejected.
→ Caused by: java.lang.NullPointerException: Attempt to invoke virtual method
'java.lang.Class java.lang.Object.getClass()' on a null object reference]
```

**Causa:** o código gerado pela IA chamava `setNotificationChannelAsync` com `await`, sem `try/catch`, e essa chamada nativa falha no Expo Go para Android. A IA leu o código nativo da biblioteca e confirmou que as opções enviadas (`name` e `importance`) estavam corretas. Ela não conseguiu identificar a causa exata naquele momento e levantou a hipótese de uma diferença entre o JS do pacote e o runtime nativo do Expo Go. Na pesquisa feita depois, achamos um relato igual de outro desenvolvedor (SDK 57, Expo Go no Android), atribuindo a falha a uma peça interna (`NotificationsChannelsProvider`) que o Expo Go não fornece.

**Correção:** a criação do canal foi para dentro de um `try/catch`. Se falhar, o app mostra um `console.warn` e usa o canal padrão do `expo-notifications`. O `channelId` só é usado no agendamento se o canal foi criado de verdade, porque agendar num canal inexistente faria o Android descartar a notificação.

**Avaliação:** o erro foi da IA. Ela não tratou a falha de uma chamada nativa que pode dar errado. A correção funcionou: o erro virou um aviso e as notificações passaram a aparecer pelo canal padrão.

---

### Erro 2: tocar na notificação não abre o detalhe do hábito (o app sai)

**O que aconteceu:** a notificação aparecia e os logs eram impressos corretamente:

```
LOG  Notificação recebida {"habitId": "h1"}
LOG  Notificação tocada {"habitId": "h1"}
```

Mas, ao tocar na notificação (com o app aberto ou em segundo plano), **o app saía** em vez de abrir `/habit/h1`.

**Primeira resposta da IA (incorreta na forma):** ela concluiu cedo demais que era uma limitação do Expo Go. Os argumentos eram o aviso do Expo Go no log e o erro anterior do canal. A explicação veio com uma confiança que as evidências não sustentavam.

**Minha contestação:** informei que colegas relataram que o toque funcionava para eles. A IA então **reconheceu que tinha deduzido sem comprovar** e propôs testes para isolar a causa, mudando uma coisa por vez:

| Teste | Canal | `router.push` | Resultado no meu celular |
|---|---|---|---|
| Original | ligado | ligado | sai do app |
| A | desligado | ligado | sai do app |
| B | desligado | desligado (só log) | sai do app |

Durante o Teste B, a IA também leu o código do `expo-router` e descobriu que `router.push` não navega na hora: ele coloca a navegação numa fila, que é processada no próximo render do React. Por isso o log `Notificação tocada` aparece mesmo quando a navegação não acontece. Ela também apontou que a solução de referência (`exercicios/notificacoes.tsx`) só imprime o log e não navega, o que pode explicar a diferença em relação aos colegas.

**Conclusão dos testes:** o app sai mesmo sem canal e sem navegação. Portanto, nem a criação do canal nem o `router.push` causam o problema, e a saída acontece no lado nativo. Os dois testes foram desfeitos e o código voltou ao estado original.

**Pesquisa:** não encontramos um relato exatamente igual ("tocar em notificação **local** tira do app no Expo Go"). Encontramos relatos de que o toque em notificações "não faz nada" no Expo Go para Android (em contexto de push remoto) e a documentação oficial dizendo que as notificações do Expo Go são limitadas desde o SDK 53.

**Status:** a hipótese mais provável continua sendo o Expo Go, mas **ela não está confirmada**. O próximo passo é rodar o app num development build (`npx expo run:android` com depuração por Wi-Fi) e verificar com `adb logcat`. O código de navegação (listener no layout raiz + `getLastNotificationResponse()` para app fechado) segue o padrão da documentação do Expo.

**Avaliação:** o erro principal da IA aqui foi de **raciocínio, não de código**: ela apresentou uma hipótese como se fosse um fato. Depois de questionada, o processo foi bom: pediu informações objetivas sobre o sintoma, fez testes isolados, leu o código das bibliotecas e foi honesta ao dizer o que ainda não sabia.

---

### Erro 3: tipos incompatíveis na cor dos ícones

**O que aconteceu:** o `tsc` acusou erro no `color` dos ícones (`Type '____ColorValue_Internal' is not assignable to type 'string | ...'`), porque os tipos do `@expo/vector-icons` não batem com os do expo-router nestas versões.

**Correção:** `color={color as string}`. A IA encontrou o erro sozinha, ao rodar o `tsc`.

**Avaliação:** a correção funciona, mas é um contorno. O `as string` silencia o compilador em vez de resolver a incompatibilidade.

---

### Outros pontos de atenção (decisões, não erros)

- **Mudança de comportamento na lista:** antes, tocar num hábito alternava o status. Agora o toque abre o detalhe, e alternar ou remover foi para o toque longo, com confirmação. A IA avisou dessa mudança.
- **IDs do mock:** o checklist fala em `/habit/5`, mas os IDs do mock são `h1`…`h20`, então a rota real é `/habit/h5`.
- **Limitações assumidas:** a aba Estatísticas é um placeholder baseado no mock, e o detalhe só mostra dados de hábitos do mock. Hábitos criados na Home não aparecem lá, porque compartilhar estado entre telas está fora do escopo da Aula 7.

## 4. Análise crítica do código gerado

**Acertos**
- A estrutura de pastas ficou exatamente como o enunciado pede, e o Drawer, as Tabs e a rota dinâmica funcionaram de primeira.
- Boas decisões técnicas, com explicação nos comentários: `headerShown: false` nas Tabs para não duplicar o cabeçalho; `backBehavior="history"` no Drawer para o "voltar" voltar para a lista; listeners no layout raiz, que fica montado o tempo todo; tratamento do toque com o app fechado via `getLastNotificationResponse()`.
- A lógica de notificações ficou separada em `src/services/`, respeitando a regra de não colocar código que não é rota dentro de `src/app/`.
- O código segue o estilo do projeto: nomes em português, comentários explicando o porquê e os mesmos tokens de tema.
- O código foi validado com `tsc` e com o bundle Android antes de ser entregue.

**Problemas e limitações**
- **Nada foi testado em aparelho pela IA.** Os dois erros reais (canal e toque na notificação) só apareceram quando eu rodei no celular.
- Faltou tratar erro numa chamada nativa (Erro 1).
- Houve uma conclusão precipitada, apresentada com excesso de confiança (Erro 2). Sem a minha contestação, eu teria aceitado uma explicação não comprovada.
- O `as string` nos ícones é um contorno de tipagem (Erro 3).
- Houve um pequeno aumento de escopo: o botão de lembrete também na tela de detalhe e a verificação de permissão em Configurações, que não eram exigidos.

## 5. Grau de acerto

| Parte | Avaliação |
|---|---|
| Drawer (3 itens com ícones) | ✅ Correto na primeira versão |
| Tabs (Home e Estatísticas) | ✅ Correto na primeira versão |
| Rota dinâmica `habit/[id]` e voltar para a lista | ✅ Correto na primeira versão |
| Permissão, agendamento em 5 s, notificação em foreground, logs | ✅ Funciona, depois da correção do Erro 1 |
| Tocar na notificação abre o detalhe | ⚠️ Código segue o padrão da documentação, mas não funcionou no meu ambiente (Expo Go/Android). Causa ainda não confirmada |
| Diagnóstico de problemas | ⚠️ Fraco na primeira resposta ao Erro 2, bom depois da contestação |

**Resumo:** o acerto foi alto na parte estrutural (navegação e organização do código) e médio na parte de notificações. Ali, a IA dependeu dos meus testes no aparelho para encontrar os problemas e, uma vez, tirou uma conclusão sem evidência suficiente. A IA foi útil como ferramenta, mas exigiu verificação constante: rodar no aparelho, conferir os logs e questionar as explicações.


Declaro que utilizei a(s) ferramenta(s) de Inteligência Artificial **Claude Code (Anthropic), com o modelo Claude Opus 5.5** nesta atividade, com a finalidade de gerar um rascunho sobre **a implementação da atividade aplicada da Aula 7 (navegação com Drawer, Tabs e rotas dinâmicas, e notificações locais com Expo)**, sobre o qual realizei análise crítica (curadoria) das informações apresentadas. Não tratei dados pessoais no uso desta ferramenta. Revisei criticamente o conteúdo gerado, identificando seus acertos e eventuais imprecisões, e assumo a responsabilidade integral pela versão final apresentada.
