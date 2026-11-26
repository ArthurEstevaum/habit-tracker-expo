#!/usr/bin/env node
/**
 * Extrai os `path d="..."` dos SVGs do pixelarticons e gera um módulo TS.
 *
 * Por que gerar em vez de importar o .svg direto: importar SVG em React Native
 * exige `react-native-svg-transformer` + metro.config.js, e arrastaria os 1036
 * ícones do pacote para a análise do bundler. Aqui só os ícones listados abaixo
 * entram no bundle, como string — alguns KB no total.
 *
 * Uso: node scripts/gerar-icones.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGEM = join(RAIZ, 'node_modules', 'pixelarticons', 'svg');
const DESTINO = join(RAIZ, 'src', 'components', 'pixel', 'icones.gerado.ts');

/** nome no app -> nome do arquivo em pixelarticons. */
const ICONES = {
  // Ações
  confirmar: 'check',
  fechar: 'close',
  adicionar: 'plus',
  editar: 'pencil',
  expandir: 'chevron-down',
  avancar: 'chevron-right',

  // Categorias de hábito
  exercicio: 'human-arms-up',
  leitura: 'book-open',
  sono: 'bed',
  alimentacao: 'apple',
  cafe: 'coffee',
  meditacao: 'leaf',
  estudo: 'notes',

  // Métricas e recompensas
  sequencia: 'fire',
  conquista: 'trophy',
  favorito: 'heart',
  energia: 'zap',
  progresso: 'trending-up',

  // Navegação
  inicio: 'home',
  estatisticas: 'chart',
  configuracoes: 'gear',
  sobre: 'info-box',
  notificacoes: 'bell',
  camera: 'camera',
  galeria: 'images',
  rapidos: 'zap',

  // Tempo
  relogio: 'clock',
  alarme: 'alarm-clock',
  calendario: 'calendar',
  manha: 'sun',
  noite: 'moon',
};

const extrairPaths = (svg) =>
  [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);

const entradas = [];
const faltando = [];

for (const [nome, arquivo] of Object.entries(ICONES)) {
  let svg;
  try {
    svg = readFileSync(join(ORIGEM, `${arquivo}.svg`), 'utf8');
  } catch {
    faltando.push(`${nome} -> ${arquivo}.svg`);
    continue;
  }

  const paths = extrairPaths(svg);
  if (paths.length === 0) {
    faltando.push(`${nome} -> ${arquivo}.svg (sem <path d>)`);
    continue;
  }

  // O viewBox é 0 0 24 24 em todo o pacote; se algum fugir disso, o ícone
  // sairia fora de escala sem aviso.
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1];
  if (viewBox !== '0 0 24 24') {
    faltando.push(`${nome} -> viewBox inesperado: ${viewBox}`);
    continue;
  }

  entradas.push(`  ${nome}: [${paths.map((d) => JSON.stringify(d)).join(', ')}],`);
}

if (faltando.length > 0) {
  console.error('Falha ao gerar os ícones:\n  ' + faltando.join('\n  '));
  process.exit(1);
}

const conteudo = `// ARQUIVO GERADO — não edite à mão.
// Fonte: pixelarticons (MIT). Regerar com: node scripts/gerar-icones.mjs
// Todos os paths assumem viewBox "0 0 24 24".

export const GRADE_ICONE = 24;

export const icones = {
${entradas.join('\n')}
} as const;

export type NomeIcone = keyof typeof icones;
`;

writeFileSync(DESTINO, conteudo);
console.log(
  `Gerados ${entradas.length} ícones em ${DESTINO.replace(RAIZ + '/', '')}`,
);
