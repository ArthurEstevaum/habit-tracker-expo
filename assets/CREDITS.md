# Créditos de assets

Registro de origem e licença de tudo que não foi produzido no projeto.
Trabalho acadêmico — Desenvolvimento Mobile (2026.2.DM), CESAR School.

## Fontes

| Fonte | Uso | Origem | Licença |
|---|---|---|---|
| Pixelify Sans (400, 700) | corpo de texto | Google Fonts, via `@expo-google-fonts/pixelify-sans` | OFL-1.1 |
| Silkscreen (400, 700) | títulos e rótulos | Google Fonts, via `@expo-google-fonts/silkscreen` | OFL-1.1 |

Ambas foram verificadas para cobertura de acentos do português (`á ã â é ê í ó õ ú ç`,
maiúsculas incluídas) antes da escolha.

## Ícones

| Conjunto | Uso | Origem | Licença |
|---|---|---|---|
| pixelarticons 2.4.2 | ícones de categoria, ações e métricas | npm `pixelarticons` | MIT |

Os paths usados são extraídos para `src/components/pixel/icones.gerado.ts` por
`scripts/gerar-icones.mjs` — só os ícones listados nesse script entram no bundle.

## Arte própria

- `src/components/pixel/sprites.ts` — gota, marca de confirmação e coração,
  desenhados pixel a pixel como mapas de bits.
- Paletas em `src/theme/cores.ts` — diurna (madeira e pergaminho) e noturna
  (índigo e lamparina), inspiradas na direção de arte de Stardew Valley, sem
  reuso de nenhum asset do jogo. `npm run contraste` verifica que todo par de
  texto/superfície das duas paletas passa WCAG AA.

## Ícones do app

Todos gerados por `scripts/gerar-icones-app.mjs` (`npm run icones-app`), que
desenha o broto numa grade de 32x32 e amplia por replicação inteira — nenhum
pixel é interpolado. Arte própria, nas cores da paleta diurna.

| Arquivo | Tamanho | Uso |
|---|---|---|
| `icon.png` | 1024 | ícone da loja / iOS |
| `android-icon-foreground.png` | 1024 | frente do adaptive icon (zona segura de 66%) |
| `android-icon-background.png` | 1024 | fundo do adaptive icon |
| `android-icon-monochrome.png` | 1024 | ícone temático do Android 13+ |
| `splash-icon.png` | 1024 | splash, sobre `#8B5A2B` |
| `favicon.png` | 256 | web |

O codificador PNG em `scripts/lib/png.mjs` é próprio, sem dependência externa:
toda biblioteca de imagem reamostra por padrão, e reamostragem é exatamente o
que destrói pixel art.
