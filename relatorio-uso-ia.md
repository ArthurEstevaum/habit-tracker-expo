# Relatório de uso de IA — Aula 8 (Rastreador de Hábitos)

**Disciplina:** Desenvolvimento Mobile (2026.2.DM) — CESAR School
**Branch:** `feature/aula_08_hooks_zustand`
**Data:** 06/11/2026

## 1. Ferramentas utilizadas

| Item | Detalhe |
|---|---|
| Ferramenta | Claude Code 2.1.319 (agente de programação em terminal, da Anthropic) |
| LLM | Claude Opus 5.5 (`claude-opus-5-5`) |
| Skills | Nenhuma foi usada |
| Agents / subagentes | Nenhum: uma única sessão, sem delegação |
| Ferramentas do agente | Leitura e escrita de arquivos e execução de comandos no terminal |
| Apoio à verificação | `tsc`, `expo export` e Playwright com Chromium headless, fora do repositório |

## 2. Como a IA foi usada

O enunciado da Aula 8 e o pedido deste relatório foram colados no Claude Code. A partir daí, a IA:

1. **Analisou o repositório.** Identificou que o commit `790ca20` continha apenas esqueletos (`// TODO` e `void x`) e que as dependências da aula estavam no `package.json`, mas não instaladas.
2. **Consultou as fontes do SDK 58** em `node_modules`, para confirmar as APIs em vez de confiar na memória do modelo.
3. **Gerou a implementação completa** dos Exercícios 1 a 5 e da Atividade Aplicada. O código não foi só sugerido: foi escrito pela IA diretamente nos arquivos do projeto.
4. **Verificou o resultado** e corrigiu o que encontrou (seção 4).
5. **Redigiu o rascunho deste relatório**, incluindo a análise da seção 5.

| Arquivo | O que foi feito |
|---|---|
| `src/screens/tela-habitos-rapidos.tsx` | Ex. 1: lista imutável e atualização funcional |
| `src/components/focus-timer.tsx` | Ex. 2: `setInterval` com cleanup e botão opcional "Salvar sessão" |
| `src/context/theme-context.tsx` | Ex. 3: contexto, persistência do tema e `useTheme` que lança erro fora do Provider |
| `src/store/use-habit-store.ts` | Ex. 4 e 5A: store tipada com `persist` e `AsyncStorage` |
| `src/services/focus-db.ts` | Ex. 5B: tabela `focus_logs`, `runAsync` e `getAllAsync` |
| `src/screens/tela-habitos.tsx` | Req. 3: input local, lista da store, checkbox e navegação |
| `src/screens/tela-estatisticas.tsx` | Req. 4: contadores em tempo real e `Switch` do tema |
| `src/screens/tela-detalhe-habito.tsx` | Req. 5: detalhe, excluir, cronômetro e histórico do SQLite |
| `src/screens/tela-configuracoes.tsx`, `tela-sobre.tsx` | Aplicação do tema |
| `src/app/_layout.tsx`, `src/app/(tabs)/_layout.tsx`, `src/theme.ts` | Tema nos navegadores e paleta escura |

## 3. Decisões técnicas e desvios do enunciado

- **`useIsFocused` e `key={id}` no cronômetro (além do pedido).** O `return () => clearInterval(...)` pedido não basta neste projeto: o `Drawer` não desmonta `habit/[id]` ao voltar e reaproveita a mesma instância para outro `id`. A tela de detalhe agora desmonta o timer ao perder o foco.
- **`toggleTheme` sem atualização funcional (diverge do `TODO` do esqueleto).** O esqueleto pedia `prev => !prev` junto com a gravação no disco. A IA calculou `!isDark` antes do `setState`, porque um updater deve ser puro e não pode gravar no disco.
- **`Drawer` na raiz, em vez do `Stack` citado no enunciado.** Mantido porque o `Drawer` veio da Aula 7 e o próprio esqueleto já o usava. Mudar exigiria reestruturar as rotas.
- **Telas em `src/screens/` com reexport em `src/app/`.** Segue a convenção já existente, em vez da estrutura literal do enunciado.
- **Acréscimos não pedidos:** botão "Salvar sessão", contagem de sessões no detalhe e papel de acessibilidade no checkbox da Home.

## 4. Verificação realizada

| Verificação | Resultado |
|---|---|
| `npx tsc --noEmit` | Sem erros |
| `npx expo export --platform android` (bundle, sem execução) | Gerado com sucesso |
| Roteiro automatizado no build **web**, em Chromium headless | 34 de 34 verificações passaram |
| Teste de mutação: remover `isFocused` e `key` numa cópia | 2 falhas, como esperado: 1 intervalo ativo após sair da tela e tempo levado para outro hábito |
| Busca por `.push(` e `.splice(` em listas no `src/` | Nenhuma ocorrência |

**Limite importante:** nada disso rodou em Android ou iOS. Não havia aparelho conectado nem emulador configurado. A versão web usa `localStorage` no lugar do `AsyncStorage` nativo e outra implementação de SQLite, e o "reabrir o app" foi simulado com recarga da página. A persistência do SQLite entre recargas não foi testada: só a gravação e a listagem na mesma sessão. O roteiro e as alterações feitas para o build web (`react-native-web` e o `metro.config.js` para `.wasm`) ficaram numa cópia temporária e não fazem parte da entrega.

### Checklist de entrega

| Item | Web (automatizado) | Aparelho |
|---|---|---|
| Adicionar hábito sobe o contador em Estatísticas | ✅ | Concluído |
| Concluir em `/habit/[id]` e voltar atualiza a Home | ✅ | Concluído |
| Excluir remove o item e volta à tela anterior | ✅ | Concluído |
| Fechar e reabrir mantém hábitos e status | ✅ (recarga da página) | Concluído |
| Cronômetro inicia, pausa e limpa o `setInterval` | ✅ | Concluído |
| Tema escuro muda fundo e texto | ✅ | Concluído |
| Sem `.push()` ou `.splice()` em listas | ✅ (busca no código) | não se aplica |

## 5. Análise crítica do código gerado

### Acertos

- **Conformidade com o enunciado:** imutabilidade (`...`, `.map`, `.filter`), `create<HabitStore>()(persist(...))`, seletores, placeholders no SQL e hooks antes do `return` condicional.
- **Problema que o enunciado não previa:** a retenção da tela pelo `Drawer`, comprovada depois pelo teste de mutação.
- **Correção de um defeito do esqueleto:** `useTheme` devolvia um valor padrão fora do Provider, escondendo erros. Agora lança exceção, como o Exercício 3 pede.
- **Consistência visual:** o tema alcança header, drawer e tab bar, não apenas o conteúdo das telas.

### Erros e imprecisões da IA durante o trabalho

- **`accessibilityState` no checkbox:** a primeira versão usava essa prop, que não virava `aria-checked` na web. O erro apareceu como 3 falhas no roteiro e foi trocado por `aria-checked`.
- **Asserção de teste errada:** essas 3 falhas vinham do teste, não da lógica do app. A IA confirmou isso pelo HTML gerado e pelo estado salvo.
- **Linha clara no modo escuro:** a borda padrão do header e da tab bar passou despercebida na primeira versão e só foi notada nas capturas de tela.
- **Erros de ambiente:** um filtro `rsync --exclude android` amplo demais quebrou o build da cópia temporária, e copiar binários nativos estourou a cota do diretório temporário. Ambos foram corrigidos e não afetaram o projeto.

### Limitações conhecidas que permanecem

- O **cronômetro perde o tempo** não salvo ao sair da tela. É coerente com o enunciado, mas pode surpreender o usuário.
- O **timer depende de `setInterval`**, que pode atrasar ou parar com o app em segundo plano; não mede tempo real decorrido.
- **Excluir um hábito não apaga** suas sessões em `focus_logs`, que ficam órfãs no banco.
- **Falhas de disco só geram `console.warn`.** Se salvar a sessão falhar, o usuário não é avisado e o timer já foi zerado.
- Ao abrir, pode haver um **breve instante com dados e tema padrão**, até a leitura assíncrona do disco terminar.
- `galeria`, `registrar-foto` e `notificacoes` **não receberam o tema escuro**. Hoje não há link para elas na interface.
- O lembrete da Home usa `habitId: '1'` fixo, herdado da Aula 7. Se esse hábito for excluído, tocar na notificação leva a "Hábito não encontrado".

### Grau de acerto

| Critério da rubrica | Avaliação da implementação | Evidência |
|---|---|---|
| `useState` e imutabilidade | Alto | Roteiro web e busca no código |
| `useEffect` e cleanup | Alto | Contagem de intervalos ativos e teste de mutação |
| `useContext` (tema) | Alto | Roteiro web em várias telas e navegadores |
| `zustand` | Alto | Roteiro web com telas compartilhando estado |
| Persistência em disco | Alto na lógica, **não confirmado no aparelho** | Recarga na web; falta o teste nativo |

No geral, o acerto foi alto: os erros encontrados foram pontuais e detectados pela própria verificação. A conclusão ainda é parcial, porque o comportamento nativo não foi observado. A verificação foi decisiva: sem o teste de mutação e as capturas de tela, a checagem de tipos sozinha não teria mostrado nenhum dos problemas de comportamento.

### Avaliação pessoal do aluno

Precisei estudar melhor como funcionam as stores no zustand.

## 6. Declaração

Declaro que utilizei a(s) ferramenta(s) de Inteligência Artificial Claude Code 2.1.319 com o modelo Claude Opus 5.5 nesta atividade, com a finalidade de gerar um rascunho sobre a implementação dos Exercícios 1 a 5 e da Atividade Aplicada da Aula 8 (hooks, estado global com zustand e persistência local), sobre o qual realizei análise crítica (curadoria) das informações apresentadas. Não tratei dados pessoais no uso desta ferramenta. Revisei criticamente o conteúdo gerado, identificando seus acertos e eventuais imprecisões, e assumo a responsabilidade integral pela versão final apresentada.
