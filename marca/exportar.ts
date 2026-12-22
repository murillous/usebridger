// Gera os arquivos da marca (SVG, PNG, ICO e o gif do README) e as cópias que o site usa.
// Uso: node marca/exportar.ts [caminho do Chrome]. Precisa do Chrome e do ffmpeg no PATH, e de
// `pnpm install` feito (a fonte do gif vem de site/node_modules).
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { ALTURA, LARGURA, QPS, QUADROS, quadro } from '#animacao';
import { COR, CORPO, icone, NOME, nome, OLHOS, SIMBOLO_LARGURA, simbolo, svg } from '#marca';

const executa = promisify(execFile);
const CHROMES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const chrome = process.argv[2] ?? CHROMES.find((c) => existsSync(c));
if (!chrome) throw new Error('Chrome não encontrado: passe o caminho como argumento');

const aqui = import.meta.dirname;
const site = join(aqui, '..', 'site');
const tmp = mkdtempSync(join(tmpdir(), 'bridger-marca-'));
for (const dir of ['logo', 'icone']) mkdirSync(join(aqui, dir), { recursive: true });
for (const dir of ['public', 'src/assets']) mkdirSync(join(site, dir), { recursive: true });

async function fotografa(id: string, html: string, w: number, h: number, saida: string) {
  const pagina = join(tmp, `${id}.html`);
  writeFileSync(
    pagina,
    `<!doctype html><meta charset="utf-8"><style>*{margin:0}svg{display:block}</style>${html}`,
  );
  await executa(chrome as string, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--default-background-color=00000000',
    '--virtual-time-budget=2000',
    // Perfil próprio: as fotos rodam em paralelo e um perfil dividido trava.
    `--user-data-dir=${join(tmp, `perfil-${id}`)}`,
    `--window-size=${w},${h}`,
    `--screenshot=${saida}`,
    pathToFileURL(pagina).href,
  ]);
  if (!existsSync(saida)) throw new Error(`o Chrome não gerou ${saida}`);
}

async function exportaLogos() {
  const versoes = {
    clara: nome(COR.vinho, COR.zarcao),
    escura: nome(COR.branco, COR.zarcao),
    'sobre-zarcao': nome(COR.branco, COR.ceu),
  };
  for (const [v, conteudo] of Object.entries(versoes)) {
    writeFileSync(join(aqui, 'logo', `bridger-${v}.svg`), svg(conteudo, NOME.largura, NOME.altura));
  }
  const b = `<path fill="${COR.zarcao}" fill-rule="evenodd" d="${simbolo()}"/>`;
  writeFileSync(join(aqui, 'logo', 'bridger-simbolo.svg'), svg(b, SIMBOLO_LARGURA, 200));
  writeFileSync(
    join(site, 'src/assets/bridger-sobre-zarcao.svg'),
    svg(versoes['sobre-zarcao'], NOME.largura, NOME.altura),
  );
  // Olhos num path à parte, para a home poder piscar; a cor vem do CSS.
  writeFileSync(
    join(site, 'src/assets/bridger-bot.svg'),
    svg(
      `<path fill="currentColor" d="${CORPO}"/><path class="olhos" fill="${COR.zarcao}" d="${OLHOS}"/>`,
      SIMBOLO_LARGURA,
      200,
    ),
  );
}

async function exportaIcones() {
  const quadrado = icone();
  writeFileSync(join(aqui, 'icone', 'icone.svg'), quadrado);
  writeFileSync(join(site, 'public', 'favicon.svg'), icone(220));
  // O Chrome no Windows não abre janela menor que ~500 px: fotografa em 1024 e o ffmpeg reduz.
  const mestre = join(aqui, 'icone', 'icone-1024.png');
  const redondo = join(tmp, 'redondo.png');
  const cheio = (s: string) => s.replace('<svg ', '<svg width="1024" height="1024" ');
  await Promise.all([
    fotografa('icone', cheio(quadrado), 1024, 1024, mestre),
    fotografa('redondo', cheio(icone(220)), 1024, 1024, redondo),
  ]);
  const reduz = (de: string, lado: number, para: string) =>
    executa('ffmpeg', ['-v', 'error', '-y', '-i', de, '-vf', `scale=${lado}:-1:flags=area`, para]);
  await Promise.all([
    ...[512, 192, 180].map((l) => reduz(mestre, l, join(aqui, 'icone', `icone-${l}.png`))),
    reduz(redondo, 48, join(aqui, 'icone', 'icone.ico')),
    reduz(redondo, 48, join(site, 'public', 'favicon.ico')),
    reduz(mestre, 180, join(site, 'public', 'apple-touch-icon.png')),
  ]);
}

async function exportaGif() {
  const fonte = readFileSync(
    join(site, 'node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2'),
  ).toString('base64');
  const estilo = `<style>@font-face{font-family:"Gabarito Variable";font-weight:400 900;src:url(data:font/woff2;base64,${fonte})}</style>`;
  // Várias folhas com os quadros empilhados: abrir o Chrome uma vez por quadro levaria minutos.
  // 32 quadros por folha respeitam o limite de 16384 px de altura de uma imagem no Chrome.
  const porFolha = 32;
  const folhas = Array.from({ length: Math.ceil(QUADROS / porFolha) }, (_, f) => f);
  await Promise.all(
    folhas.map((f) => {
      const quadros = Array.from(
        { length: porFolha },
        (_, i) =>
          `<svg width="${LARGURA}" height="${ALTURA}" style="overflow:hidden">${quadro(f * porFolha + i)}</svg>`,
      );
      const saida = join(tmp, `folha-${f}.png`);
      return fotografa(`f${f}`, estilo + quadros.join(''), LARGURA, ALTURA * porFolha, saida);
    }),
  );
  await executa('ffmpeg', [
    ...['-v', 'error', '-y', '-framerate', '1', '-i', join(tmp, 'folha-%d.png')],
    '-filter_complex',
    // Sem pontilhado: a marca é cor chapada, e o pontilhado triplicaria o arquivo.
    `untile=1x${porFolha},setpts=N/(${QPS}*TB),split[a][b];[a]palettegen=max_colors=64:reserve_transparent=0[p];[b][p]paletteuse=dither=none`,
    ...['-r', String(QPS), '-loop', '0', join(aqui, 'bridger.gif')],
  ]);
}

try {
  await Promise.all([exportaLogos(), exportaIcones(), exportaGif()]);
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
