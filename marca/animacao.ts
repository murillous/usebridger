import { balao, COR, LETRAS, NOME, PINGO, SIMBOLO_LARGURA, simbolo } from '#marca';

// O gif do README, quadro a quadro: o nome se recolhe no "b", a ponte sobe, um `!ping` chega, o
// `pong` sai, e o nome volta. Começa e termina na logo inteira: o laço não tem corte, e quem
// desliga animações vê a logo parada.
export const LARGURA = 960;
export const ALTURA = 480;
export const QPS = 25;
export const QUADROS = 160;

const DECK = 330;
const ESCALA = 0.72;
const NOME_X = (LARGURA - NOME.largura * ESCALA) / 2;
const NOME_Y = 146;
const ESCALA_PONTE = 1.2;
const BOT_X = (LARGURA - SIMBOLO_LARGURA * ESCALA_PONTE) / 2;
const BALAO = { largura: 236, altura: 112 } as const;

/** Progresso de 0 a 1 entre `de` e `ate` (segundos), com aceleração suave nas pontas. */
export function trecho(t: number, de: number, ate: number): number {
  const p = Math.min(1, Math.max(0, (t - de) / (ate - de)));
  return p * p * (3 - 2 * p);
}
const entre = (a: number, b: number, p: number) => a + (b - a) * p;
/** Sobe e volta a zero: pulo, piscada. */
const pulso = (t: number, de: number, ate: number) =>
  t <= de || t >= ate ? 0 : Math.sin((Math.PI * (t - de)) / (ate - de));

function ponte(descida: number): string {
  let vaos = '';
  for (let x = -70; x < LARGURA; x += 160) vaos += `M${x} 500V435A60 60 0 0 1 ${x + 120} 435V500Z`;
  return (
    `<g transform="translate(0 ${descida * (ALTURA - DECK + 10)})">` +
    `<path fill="${COR.vinho}" d="M0 ${DECK}H${LARGURA}V500H0Z"/><path fill="${COR.zarcao}" d="${vaos}"/></g>`
  );
}

/** Balão apoiado na ponte; encolhe na direção de `pivo`, o lado do bot. */
function mensagem(texto: string, cor: string, x: number, pivo: number, escala: number): string {
  if (escala <= 0.01) return '';
  const { largura, altura } = BALAO;
  return (
    `<g transform="translate(${x + pivo} ${DECK}) scale(${escala}) translate(${-pivo} ${-altura})">` +
    `<path fill="${cor}" d="${balao(largura, altura)}"/>` +
    `<text x="${largura / 2}" y="75" text-anchor="middle" font-family="Gabarito Variable" font-weight="700" font-size="58" fill="${COR.vinho}">${texto}</text></g>`
  );
}

export function quadro(indice: number): string {
  const t = indice / QPS;
  // Nome aberto (0) ou recolhido no símbolo (1).
  const recolhe = (i: number) =>
    trecho(t, 1.1 + (5 - i) * 0.05, 1.5 + (5 - i) * 0.05) -
    trecho(t, 5 + i * 0.06, 5.45 + i * 0.06);
  const centro = trecho(t, 1.3, 1.9) - trecho(t, 4.75, 5.25);

  const letras = LETRAS.map(({ d, x }, i) => {
    const p = recolhe(i);
    // Some atrás da linha de base, como quem entra embaixo da ponte.
    return `<path transform="translate(${x} ${p * 290})" d="${d}"/>`;
  }).join('');
  const pingo = trecho(t, 1.1, 1.4) - trecho(t, 5.45, 5.8);

  const chega = trecho(t, 2, 2.8);
  const absorve = trecho(t, 2.8, 3);
  const sai = trecho(t, 3.25, 3.45);
  const parte = trecho(t, 3.7, 4.6);

  const pulo = pulso(t, 2.95, 3.3) * 34 + pulso(t, 5.55, 5.8) * 12;
  const piscada = Math.max(pulso(t, 0.5, 0.7), pulso(t, 2.3, 2.5), pulso(t, 3.9, 4.1));
  const x = entre(NOME_X, BOT_X, centro);
  const y = entre(NOME_Y, DECK - 200 * ESCALA_PONTE, centro) - pulo;

  const escala = entre(ESCALA, ESCALA_PONTE, centro);

  return (
    `<rect width="${LARGURA}" height="${ALTURA}" fill="${COR.zarcao}"/>` +
    ponte(1 - centro) +
    `<svg x="0" y="0" width="${LARGURA}" height="${NOME_Y + 200 * ESCALA + 50}">` +
    `<g transform="translate(${NOME_X} ${NOME_Y}) scale(${ESCALA})" fill="${COR.branco}" fill-rule="evenodd">${centro < 1 ? letras : ''}</g></svg>` +
    `<path fill="${COR.ceu}" transform="translate(${NOME_X + PINGO.x * ESCALA} ${NOME_Y - pingo * 260}) scale(${ESCALA})" d="${PINGO.d}"/>` +
    mensagem('!ping', COR.ceu, entre(-250, 114, chega), BALAO.largura, 1 - absorve) +
    mensagem('pong', COR.rosa, entre(610, 1000, parte), 0, sai) +
    `<path fill="${COR.branco}" fill-rule="evenodd" transform="translate(${x} ${y}) scale(${escala})" d="${simbolo(1 - piscada)}"/>`
  );
}
