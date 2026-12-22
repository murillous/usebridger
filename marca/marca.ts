// Geometria e cores da marca Bridger: fonte única dos arquivos gerados por exportar.ts.
// Grade em módulos de 10. Haste = 42, altura de x = 140, linha de base em y = 200.

export const COR = {
  zarcao: '#FF5A1F',
  vinho: '#3B0A2A',
  rosa: '#FFB8D9',
  ceu: '#8FD3FF',
  ipe: '#FFD23F',
  branco: '#FFFFFF',
} as const;

/** Vão em arco de ponte: é o olho do bot e o miolo de todas as letras fechadas. */
export function arco(x: number, base: number, largura: number, altura: number): string {
  const r = largura / 2;
  return `M${x} ${base}V${base - altura + r}A${r} ${r} 0 0 1 ${x + largura} ${base - altura + r}V${base}Z`;
}

export const CORPO = 'M0 0H42V60H108A70 70 0 0 1 108 200H0Z';

export const OLHOS = `${arco(42, 152, 40, 54)}${arco(106, 152, 40, 54)}`;

/** O símbolo. `abertura` vai de 0 (olhos fechados) a 1. */
export function simbolo(abertura = 1): string {
  const altura = 26 + 28 * abertura;
  const olho = (x: number) =>
    abertura < 0.15 ? `M${x} 142H${x + 40}V152H${x}Z` : arco(x, 152, 40, altura);
  return `${CORPO}${olho(42)}${olho(106)}`;
}
export const SIMBOLO_LARGURA = 178;

const R = 'M0 200V130A70 70 0 0 1 70 60H86V102H70A28 28 0 0 0 42 130V200Z';
const D = `M175 0V200H70A70 70 0 0 1 70 60H133V0Z${arco(42, 160, 91, 60)}`;
const G = `M175 60V200A62 62 0 0 1 113 262H24V222H111A22 22 0 0 0 133 200H70A70 70 0 0 1 70 60Z${arco(42, 160, 91, 60)}`;
const E =
  'M75 60A75 75 0 0 1 150 135V149H44A31 31 0 0 0 73 164H140V200H75A70 70 0 0 1 75 60Z' +
  arco(42, 126, 66, 33);

/** Balão de mensagem: canto vivo embaixo à esquerda, do lado de quem fala. */
export function balao(largura: number, altura: number): string {
  const r = altura / 2;
  return `M${r} 0H${largura - r}A${r} ${r} 0 0 1 ${largura - r} ${altura}H0V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
}

export interface Letra {
  readonly d: string;
  readonly x: number;
}
/** "ridger", o que vem depois do símbolo; o pingo do i fica à parte porque tem cor própria. */
export const LETRAS: readonly Letra[] = [
  { d: R, x: 196 },
  { d: 'M0 60H42V200H0Z', x: 300 },
  { d: D, x: 360 },
  { d: G, x: 553 },
  { d: E, x: 746 },
  { d: R, x: 914 },
];
export const PINGO = { d: balao(46, 42), x: 300 } as const;
export const NOME = { largura: 1000, altura: 262 } as const;

export function nome(tinta: string, pingo: string): string {
  const letras = LETRAS.map(({ d, x }) => `<path transform="translate(${x})" d="${d}"/>`).join('');
  return (
    `<g fill="${tinta}" fill-rule="evenodd"><path d="${simbolo()}"/>${letras}</g>` +
    `<path fill="${pingo}" transform="translate(${PINGO.x})" d="${PINGO.d}"/>`
  );
}

export function svg(conteudo: string, largura: number, altura: number, titulo = 'Bridger'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" role="img" aria-label="${titulo}">${conteudo}</svg>\n`;
}

/** Ícone quadrado de 1000. O sistema do aparelho corta os cantos; `raio` arredonda onde não corta. */
export function icone(raio = 0): string {
  const e = 2.9;
  // +14: o peso da haste puxa o símbolo para a esquerda.
  const x = (1000 - SIMBOLO_LARGURA * e) / 2 + 14;
  const y = (1000 - 200 * e) / 2;
  return svg(
    `<rect width="1000" height="1000" rx="${raio}" fill="${COR.zarcao}"/>` +
      `<g transform="translate(${x} ${y}) scale(${e})"><path fill="${COR.branco}" d="${CORPO}"/>` +
      // Olhos em Vinho, e não vazados: em 16 px o contraste com o Zarcão some.
      `<path fill="${COR.vinho}" d="${OLHOS}"/></g>`,
    1000,
    1000,
  );
}
