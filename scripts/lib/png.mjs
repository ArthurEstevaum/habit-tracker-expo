/**
 * Codificador PNG mínimo (RGBA, 8 bits) e um raster de pixels.
 *
 * Por que não usar `sharp`/`jimp`: toda biblioteca de imagem reamostra por
 * padrão, e reamostragem é exatamente o que destrói pixel art. Aqui cada pixel
 * do arquivo final é uma cópia exata de um pixel da arte — a ampliação é
 * replicação inteira, nearest-neighbor por construção.
 */
import { deflateSync } from 'node:zlib';

const TABELA_CRC = (() => {
  const tabela = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    tabela[n] = c >>> 0;
  }
  return tabela;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = TABELA_CRC[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(tipo, dados) {
  const tamanho = Buffer.alloc(4);
  tamanho.writeUInt32BE(dados.length);
  const corpo = Buffer.concat([Buffer.from(tipo, 'ascii'), dados]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(corpo));
  return Buffer.concat([tamanho, corpo, crc]);
}

/** Raster RGBA. Fora dos limites é ignorado, não dá erro. */
export class Raster {
  constructor(largura, altura) {
    this.largura = largura;
    this.altura = altura;
    this.dados = new Uint8Array(largura * altura * 4);
  }

  pintar(x, y, [r, g, b, a = 255]) {
    if (x < 0 || y < 0 || x >= this.largura || y >= this.altura) return;
    const i = (y * this.largura + x) * 4;
    this.dados[i] = r;
    this.dados[i + 1] = g;
    this.dados[i + 2] = b;
    this.dados[i + 3] = a;
  }

  opaco(x, y) {
    if (x < 0 || y < 0 || x >= this.largura || y >= this.altura) return false;
    return this.dados[(y * this.largura + x) * 4 + 3] > 0;
  }

  retangulo(x0, y0, x1, y1, cor) {
    for (let y = y0; y <= y1; y += 1) for (let x = x0; x <= x1; x += 1) this.pintar(x, y, cor);
  }

  /** Elipse cheia pelo centro, em pixels inteiros. */
  elipse(cx, cy, rx, ry, cor) {
    for (let y = Math.ceil(cy - ry); y <= Math.floor(cy + ry); y += 1) {
      for (let x = Math.ceil(cx - rx); x <= Math.floor(cx + rx); x += 1) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        if (dx * dx + dy * dy <= 1) this.pintar(x, y, cor);
      }
    }
  }

  /**
   * Contorno por dilatação: pinta todo pixel transparente que toca um opaco.
   * É como se desenha contorno em pixel art — e garante espessura uniforme,
   * coisa que traçar à mão quase nunca acerta.
   */
  contornar(cor, vizinhancaDiagonal = false) {
    const mascara = [];
    for (let y = 0; y < this.altura; y += 1) {
      for (let x = 0; x < this.largura; x += 1) {
        if (this.opaco(x, y)) continue;
        const vizinhos = vizinhancaDiagonal
          ? [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]]
          : [[0, -1], [-1, 0], [1, 0], [0, 1]];
        if (vizinhos.some(([dx, dy]) => this.opaco(x + dx, y + dy))) mascara.push([x, y]);
      }
    }
    for (const [x, y] of mascara) this.pintar(x, y, cor);
  }

  /** Cola outro raster por cima, respeitando transparência. */
  colar(outro, offsetX, offsetY) {
    for (let y = 0; y < outro.altura; y += 1) {
      for (let x = 0; x < outro.largura; x += 1) {
        const i = (y * outro.largura + x) * 4;
        if (outro.dados[i + 3] === 0) continue;
        this.pintar(offsetX + x, offsetY + y, [
          outro.dados[i],
          outro.dados[i + 1],
          outro.dados[i + 2],
          outro.dados[i + 3],
        ]);
      }
    }
  }

  /** Ampliação por replicação inteira. Nenhuma interpolação, nenhum blur. */
  ampliar(fator) {
    if (!Number.isInteger(fator) || fator < 1) {
      throw new Error(`fator de ampliação precisa ser inteiro >= 1, recebi ${fator}`);
    }
    const saida = new Raster(this.largura * fator, this.altura * fator);
    for (let y = 0; y < this.altura; y += 1) {
      for (let x = 0; x < this.largura; x += 1) {
        const i = (y * this.largura + x) * 4;
        const cor = [this.dados[i], this.dados[i + 1], this.dados[i + 2], this.dados[i + 3]];
        for (let dy = 0; dy < fator; dy += 1) {
          for (let dx = 0; dx < fator; dx += 1) {
            saida.pintar(x * fator + dx, y * fator + dy, cor);
          }
        }
      }
    }
    return saida;
  }

  paraPNG() {
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(this.largura, 0);
    ihdr.writeUInt32BE(this.altura, 4);
    ihdr[8] = 8; // bits por canal
    ihdr[9] = 6; // RGBA
    // 10..12 = compressão/filtro/entrelaçamento, todos 0

    // Uma linha por scanline, cada uma prefixada pelo byte de filtro 0 (none):
    // filtro só ajudaria a compressão, e aqui o ganho é irrelevante.
    const linhas = Buffer.alloc(this.altura * (1 + this.largura * 4));
    for (let y = 0; y < this.altura; y += 1) {
      const destino = y * (1 + this.largura * 4);
      linhas[destino] = 0;
      Buffer.from(
        this.dados.buffer,
        y * this.largura * 4,
        this.largura * 4,
      ).copy(linhas, destino + 1);
    }

    return Buffer.concat([
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      chunk('IHDR', ihdr),
      chunk('IDAT', deflateSync(linhas, { level: 9 })),
      chunk('IEND', Buffer.alloc(0)),
    ]);
  }
}
