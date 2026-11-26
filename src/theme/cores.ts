/**
 * Paletas do app — inspiradas no visual de Stardew Valley.
 *
 * Regras que as paletas assumem:
 * - Nada de gradiente ou transparência parcial: pixel art usa cor chapada.
 * - Toda superfície tem um `contorno` escuro por volta, como um sprite.
 * - Cada cor existe em três degraus (claro / base / escuro) para montar o
 *   relevo falso das molduras: luz em cima/esquerda, sombra em baixo/direita.
 *
 * A paleta noturna NÃO é a diurna com o brilho invertido: é a mesma fazenda à
 * noite. O fundo vira índigo, a madeira escurece, o pergaminho passa a ser um
 * marrom quente iluminado por lamparina, e o texto vira creme.
 */

export const coresDiurnas = {
  // Madeira — placas, cabeçalhos e molduras de botão
  madeiraClara: '#C98E5E',
  madeira: '#95603A',
  madeiraEscura: '#7A4A24',

  // Pergaminho — fundo das caixas de diálogo e dos cards
  pergaminhoClaro: '#FFFCEF',
  pergaminho: '#FFF6D8',
  pergaminhoEscuro: '#EBDCB0',

  // Contorno — o traço preto-marrom que fecha cada sprite
  contorno: '#3B2314',
  contornoSuave: '#5A3A22',

  // Terra — fundo geral da tela
  terraClara: '#B5834F',
  terra: '#8B5A2B',
  terraEscura: '#5A3A22',

  // Acentos semânticos
  grama: '#6AA84F',
  gramaClara: '#8FC96B',
  gramaEscura: '#4C8C2B',

  agua: '#4A90C2',
  aguaClara: '#73B4DE',
  aguaEscura: '#2E6A96',

  ouro: '#F2C14E',
  ouroClaro: '#FFD97A',
  ouroEscuro: '#C8942B',

  rubi: '#BE392F',
  rubiClaro: '#E8685C',
  rubiEscuro: '#9E2A21',

  // Texto
  texto: '#3B2314',
  textoSuave: '#7A4A24',
  textoInvertido: '#FFF6D8',
  textoDesabilitado: '#7F6B4E',

  /** Texto sobre o fundo da tela (terra) — escuro ali reprova em contraste. */
  textoSobreFundo: '#FFF6D8',
  /** Texto sobre preenchimento de acento (badges, botão de sucesso). */
  textoSobreAcento: '#3B2314',
} as const;

/** Toda paleta precisa fornecer exatamente as mesmas chaves. */
export type Paleta = { readonly [K in keyof typeof coresDiurnas]: string };

export const coresNoturnas = {
  madeiraClara: '#6A4B30',
  madeira: '#4C3522',
  madeiraEscura: '#2C1E14',

  // No escuro o "pergaminho" é o painel iluminado por lamparina, não papel branco.
  pergaminhoClaro: '#4A3C33',
  pergaminho: '#372C26',
  pergaminhoEscuro: '#241C18',

  contorno: '#0D0A10',
  contornoSuave: '#1C1622',

  // Fundo da tela: a noite índigo da fazenda.
  terraClara: '#2B2338',
  terra: '#1E1829',
  terraEscura: '#15101D',

  // Acentos dessaturados: cor viva em tela escura "vibra" e cansa a vista.
  // Os degraus "Claro" seguem claros: são preenchimento de chip/badge e levam
  // `textoSobreAcento` (escuro) por cima, não o creme.
  grama: '#5C9B47',
  gramaClara: '#7FC063',
  gramaEscura: '#36632A',

  agua: '#3E7CA8',
  aguaClara: '#6FA8D0',
  aguaEscura: '#275A80',

  ouro: '#E0B04A',
  ouroClaro: '#E8BC5E',
  ouroEscuro: '#A87B26',

  rubi: '#B04238',
  rubiClaro: '#DB7A6E',
  rubiEscuro: '#8A2E26',

  texto: '#F2E4C4',
  textoSuave: '#B5A68A',
  textoInvertido: '#F7ECD2',
  textoDesabilitado: '#8A7D6B',

  textoSobreFundo: '#F2E4C4',
  textoSobreAcento: '#241C18',
} as const satisfies Paleta;

/**
 * Papéis semânticos — prefira estes nos componentes, não as cores cruas.
 * Derivados da paleta ativa, então a mesma regra vale de dia e de noite.
 */
export function criarPapeis(cores: Paleta) {
  return {
    fundoTela: cores.terra,
    fundoPainel: cores.pergaminho,
    fundoPainelAlt: cores.pergaminhoEscuro,
    fundoPlaca: cores.madeira,

    borda: cores.contorno,
    bordaLuz: cores.pergaminhoClaro,
    bordaSombra: cores.madeiraEscura,

    textoSobreFundo: cores.textoSobreFundo,
    textoSobreAcento: cores.textoSobreAcento,

    sucesso: cores.grama,
    informacao: cores.agua,
    destaque: cores.ouro,
    perigo: cores.rubi,
  } as const;
}

export type Papeis = ReturnType<typeof criarPapeis>;
export type NomeCor = keyof Paleta;
