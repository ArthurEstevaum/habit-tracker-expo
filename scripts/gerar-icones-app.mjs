#!/usr/bin/env node
/**
 * Gera os ícones do app em pixel art: ícone da loja, splash, adaptive icon do
 * Android (frente/fundo/monocromático) e favicon.
 *
 * A arte é desenhada numa grade de 32x32 e ampliada por replicação inteira, de
 * modo que cada pixel da arte vira um quadrado perfeito no arquivo final. É por
 * isso que todos os tamanhos de saída são múltiplos de 32.
 *
 * Motivo do brotinho: o app é sobre hábitos, e hábito é a coisa que cresce se
 * você regar todo dia. Lê bem em 48px, que é onde ícone de app realmente vive.
 *
 * Uso: node scripts/gerar-icones-app.mjs
 */
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { Raster } from './lib/png.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const ASSETS = join(RAIZ, 'assets');

const hex = (h) => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
  255,
];

// Mesmos valores de src/theme/cores.ts (paleta diurna).
const COR = {
  contorno: hex('#3B2314'),
  pergaminho: hex('#FFF6D8'),
  pergaminhoEscuro: hex('#EBDCB0'),
  terra: hex('#8B5A2B'),
  terraEscura: hex('#5A3A22'),
  grama: hex('#6AA84F'),
  gramaClara: hex('#8FC96B'),
  gramaEscura: hex('#4C8C2B'),
  madeira: hex('#95603A'),
  madeiraClara: hex('#C98E5E'),
  madeiraEscura: hex('#7A4A24'),
  ouro: hex('#F2C14E'),
  branco: [255, 255, 255, 255],
};

const GRADE = 32;

/**
 * Folha com ponta, desenhada coluna a coluna.
 *
 * Elipse pura lê como blob, não como folha: falta a ponta. Aqui a meia-altura
 * segue sqrt(t*(1-t)), que vale zero nas duas extremidades e é máxima no meio —
 * é o perfil de lente que dá a silhueta de folha.
 */
function folha(r, baseX, baseY, pontaX, pontaY, espessura, cor, arco = 0) {
  const passos = Math.abs(pontaX - baseX);
  const sentido = Math.sign(pontaX - baseX);

  for (let i = 0; i <= passos; i += 1) {
    const t = i / passos;
    const x = baseX + sentido * i;
    // `arco` encurva o eixo da folha. Folha reta lê como placa de sinalização;
    // a curvatura é o que faz o olho reconhecer planta.
    const y = baseY + (pontaY - baseY) * t + arco * Math.sin(Math.PI * t);
    const meia = espessura * Math.sqrt(Math.max(t * (1 - t), 0)) * 2;

    for (let dy = Math.round(-meia); dy <= Math.round(meia); dy += 1) {
      r.pintar(x, Math.round(y) + dy, cor);
    }
  }
}

/**
 * O broto, sozinho, em fundo transparente. As folhas ficam em alturas
 * diferentes de propósito: folhas simétricas leem como borboleta, não planta.
 */
function desenharBroto() {
  const r = new Raster(GRADE, GRADE);

  // Folhas primeiro, caule depois: assim o caule passa POR CIMA e fica
  // contínuo. Na ordem inversa a folha abre um entalhe no meio do caule.
  // As duas folhas abrem em V a partir do caule, curvando para fora. As pontas
  // param a ~5px da borda: encostar na moldura faz a planta parecer cortada
  // quando o Android aplica a máscara circular.
  folha(r, 14, 14, 25, 7, 2.8, COR.grama, -1.6);
  folha(r, 15, 16, 6, 10, 2.4, COR.grama, 1.4);

  // Caule, levemente fora do centro para a planta não parecer um poste.
  r.retangulo(14, 11, 15, 26, COR.gramaEscura);
  r.elipse(14.5, 11, 1.5, 1.5, COR.gramaEscura);

  // Nervura clara em cada folha, seguindo o mesmo eixo da folha.
  folha(r, 15, 14, 23, 8, 1.2, COR.gramaClara, -1.6);
  folha(r, 15, 16, 8, 11, 1.0, COR.gramaClara, 1.4);

  r.contornar(COR.contorno);
  return r;
}

/** Montinho de terra, com a superfície irregular. */
function desenharTerra(r) {
  const perfil = [26, 26, 25, 25, 24, 24, 24, 24, 25, 25, 24, 24, 23, 23, 23, 23,
                  23, 23, 24, 24, 24, 24, 25, 25, 24, 24, 25, 25, 26, 26, 26, 26];

  for (let x = 0; x < GRADE; x += 1) {
    const topo = perfil[x];
    // Duas fileiras de superfície mais clara: é a luz batendo no topo da terra.
    r.retangulo(x, topo, x + 1, topo + 1, COR.terra);
    r.retangulo(x, topo + 2, x + 1, GRADE - 1, COR.terraEscura);
  }
}

/** Ícone cheio: fundo pergaminho, terra, broto e contorno na borda. */
function desenharIcone() {
  const r = new Raster(GRADE, GRADE);
  r.retangulo(0, 0, GRADE - 1, GRADE - 1, COR.pergaminho);

  // Céu/fundo em dois tons: a faixa de baixo dá profundidade sem gradiente.
  r.retangulo(0, 20, GRADE - 1, GRADE - 1, COR.pergaminhoEscuro);

  desenharTerra(r);
  r.colar(desenharBroto(), 0, 0);

  // Borda do ícone por último, para ficar acima de tudo.
  r.retangulo(0, 0, GRADE - 1, 1, COR.contorno);
  r.retangulo(0, GRADE - 2, GRADE - 1, GRADE - 1, COR.contorno);
  r.retangulo(0, 0, 1, GRADE - 1, COR.contorno);
  r.retangulo(GRADE - 2, 0, GRADE - 1, GRADE - 1, COR.contorno);

  return r;
}

/**
 * Frente do adaptive icon do Android.
 *
 * O sistema recorta o ícone em círculo/squircle e aplica uma máscara que pode
 * comer as bordas: só os 66% centrais são garantidos. Por isso a arte é
 * reduzida e centralizada nessa zona segura, em vez de ocupar a grade inteira.
 */
function desenharFrenteAndroid() {
  const r = new Raster(GRADE, GRADE);
  const broto = desenharBroto();

  // A arte do broto ocupa ~22 colunas; centralizar basta para caber nos 66%.
  r.colar(broto, 0, 1);
  return r;
}

/** Fundo do adaptive icon: terra chapada, sem detalhe que a máscara corte. */
function desenharFundoAndroid() {
  const r = new Raster(GRADE, GRADE);
  r.retangulo(0, 0, GRADE - 1, GRADE - 1, COR.terra);
  return r;
}

/**
 * Versão monocromática (ícones temáticos do Android 13+): o sistema recolore
 * tudo, então só a silhueta importa — qualquer cor aqui é descartada.
 */
function desenharMonocromatico() {
  const r = new Raster(GRADE, GRADE);
  const broto = desenharBroto();

  for (let y = 0; y < GRADE; y += 1) {
    for (let x = 0; x < GRADE; x += 1) {
      if (broto.opaco(x, y)) r.pintar(x, y + 1, COR.branco);
    }
  }
  return r;
}

/**
 * Splash: só o broto, em fundo transparente.
 *
 * Sem a faixa de terra de propósito — a Expo centraliza esta imagem sobre a
 * `backgroundColor`, então a terra viraria um retângulo escuro flutuando no
 * meio da tela, com bordas retas à esquerda e à direita.
 */
function desenharSplash() {
  const r = new Raster(GRADE, GRADE);
  r.colar(desenharBroto(), 0, 0);
  return r;
}

const SAIDAS = [
  // 1024 = 32 x 32: o tamanho que a Expo pede para o ícone da loja.
  { arquivo: 'icon.png', arte: desenharIcone, lado: 1024 },
  { arquivo: 'splash-icon.png', arte: desenharSplash, lado: 1024 },
  { arquivo: 'android-icon-foreground.png', arte: desenharFrenteAndroid, lado: 1024 },
  { arquivo: 'android-icon-background.png', arte: desenharFundoAndroid, lado: 1024 },
  { arquivo: 'android-icon-monochrome.png', arte: desenharMonocromatico, lado: 1024 },
  // Favicon menor: 256 = 32 x 8, ainda replicação inteira.
  { arquivo: 'favicon.png', arte: desenharIcone, lado: 256 },
];

const gerados = [];

for (const { arquivo, arte, lado } of SAIDAS) {
  const base = arte();

  if (base.largura !== GRADE || base.altura !== GRADE) {
    throw new Error(`${arquivo}: arte saiu ${base.largura}x${base.altura}, esperava ${GRADE}`);
  }
  if (lado % GRADE !== 0) {
    throw new Error(`${arquivo}: ${lado} não é múltiplo de ${GRADE} — a ampliação borraria`);
  }

  const png = base.ampliar(lado / GRADE).paraPNG();
  const destino = join(ASSETS, arquivo);
  writeFileSync(destino, png);
  gerados.push(destino);
  console.log(`  ${arquivo.padEnd(32)} ${lado}x${lado}  ${(png.length / 1024).toFixed(1)} KB`);
}

/**
 * O `deflateSync` da stdlib não chega perto do que um otimizador dedicado faz
 * em arte chapada — aqui a diferença é ~7x. `oxipng` só recomprime: não
 * reamostra, não altera cor e não mexe no alfa, então é seguro para pixel art.
 *
 * Opcional de propósito: sem o binário no PATH os PNGs continuam válidos, só
 * maiores. Ele vem no devShell do flake.
 */
const oxipng = spawnSync('oxipng', ['-o', '4', '--strip', 'safe', ...gerados], {
  encoding: 'utf8',
});

if (oxipng.error) {
  console.log('\noxipng não encontrado — PNGs ficam sem recompressão.');
} else if (oxipng.status !== 0) {
  console.error(`\noxipng falhou:\n${oxipng.stderr}`);
  process.exit(1);
} else {
  console.log('\nRecomprimidos com oxipng.');
}

console.log('Ícones gerados em assets/.');
