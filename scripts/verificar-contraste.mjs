#!/usr/bin/env node
/**
 * Trava de contraste da paleta.
 *
 * Pixel art empurra para cores chapadas e saturadas, que é exatamente onde
 * contraste de texto quebra. Este script checa os pares de cor que o app usa de
 * verdade contra o mínimo WCAG AA (4.5:1 para texto normal) e sai com código 1
 * se algum regredir — para que ajustar a paleta não quebre a legibilidade em
 * silêncio.
 *
 * Uso: node scripts/verificar-contraste.mjs
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const FONTE = readFileSync(join(RAIZ, 'src', 'theme', 'cores.ts'), 'utf8');

/** Lê um objeto `export const <nome> = { chave: '#hex', ... }` do TS. */
function lerPaleta(nome) {
  const inicio = FONTE.indexOf(`export const ${nome} = {`);
  if (inicio < 0) throw new Error(`paleta não encontrada: ${nome}`);
  const fim = FONTE.indexOf('} as const', inicio);
  const bloco = FONTE.slice(inicio, fim);
  const paleta = {};
  for (const [, chave, hex] of bloco.matchAll(/(\w+):\s*'(#[0-9a-fA-F]{6})'/g)) {
    paleta[chave] = hex;
  }
  return paleta;
}

const canal = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

function luminancia(hex) {
  const n = hex.slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => canal(parseInt(n.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function razao(a, b) {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
}

/** [frente, fundo, descrição] — todo par de texto sobre superfície que o app produz. */
const PARES = [
  ['texto', 'pergaminho', 'corpo no painel'],
  ['textoSuave', 'pergaminho', 'rótulo no painel'],
  ['texto', 'pergaminhoEscuro', 'corpo no painel afundado'],
  ['textoSobreFundo', 'terra', 'texto no fundo da tela'],
  ['textoInvertido', 'madeira', 'texto na placa / botão madeira'],
  ['textoSobreAcento', 'grama', 'texto no botão de sucesso'],
  ['textoInvertido', 'rubi', 'texto no botão de perigo'],
  ['textoSobreAcento', 'aguaClara', 'badge água'],
  ['textoSobreAcento', 'ouroClaro', 'badge ouro'],
  ['textoSobreAcento', 'gramaClara', 'badge grama'],
  ['textoSobreAcento', 'rubiClaro', 'badge rubi'],
  ['contorno', 'gramaClara', 'marca do checkbox'],
];

/**
 * Componentes desabilitados são isentos do critério 1.4.3 do WCAG, então o par
 * abaixo é só reportado, nunca reprovado.
 */
const INFORMATIVOS = [['textoDesabilitado', 'pergaminhoEscuro', 'texto desabilitado']];

const MINIMO = 4.5;
let falhas = 0;

for (const nome of ['coresDiurnas', 'coresNoturnas']) {
  const paleta = lerPaleta(nome);
  console.log(`\n${nome}`);

  for (const [frente, fundo, descricao] of PARES) {
    if (!paleta[frente] || !paleta[fundo]) {
      console.error(`  FALTA  ${descricao}: ${frente}/${fundo} não existe na paleta`);
      falhas += 1;
      continue;
    }
    const r = razao(paleta[frente], paleta[fundo]);
    const ok = r >= MINIMO;
    if (!ok) falhas += 1;
    console.log(`  ${ok ? 'ok  ' : 'FALHA'} ${descricao.padEnd(32)} ${r.toFixed(2)}:1`);
  }

  for (const [frente, fundo, descricao] of INFORMATIVOS) {
    const r = razao(paleta[frente], paleta[fundo]);
    console.log(`  info  ${descricao.padEnd(32)} ${r.toFixed(2)}:1 (isento)`);
  }
}

if (falhas > 0) {
  console.error(`\n${falhas} par(es) abaixo de ${MINIMO}:1 — ajuste src/theme/cores.ts.`);
  process.exit(1);
}
console.log(`\nTodos os pares passam AA (>= ${MINIMO}:1).`);
