import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const site = join(import.meta.dirname, '..');
const css = readFileSync(join(site, 'src/styles/tema.css'), 'utf8');
const marca = readFileSync(join(site, '..', 'marca/marca.ts'), 'utf8');

function variaveis(bloco: string): Map<string, string> {
  return new Map(
    [...bloco.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1] ?? '', m[2] ?? '']),
  );
}
const [escuroCss = '', claroCss = ''] = [...css.matchAll(/^:root[^{]*\{([\s\S]*?)^\}/gm)].map(
  (m) => m[1] ?? '',
);
const escuro = variaveis(escuroCss);
const claro = new Map([...escuro, ...variaveis(claroCss)]);

function hex(tema: Map<string, string>, nome: string): string {
  const valor = tema.get(nome) ?? '';
  const ref = /^var\(--([\w-]+)\)$/.exec(valor)?.[1];
  return ref ? hex(tema, ref) : valor;
}

function luminancia(cor: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map((i) => Number.parseInt(cor.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a: string, b: string): number {
  const [x, y] = [luminancia(a), luminancia(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

describe('tema do site', () => {
  it('usa as cores do guia de marca', () => {
    for (const nome of ['zarcao', 'vinho', 'rosa', 'ceu', 'ipe']) {
      const oficial = new RegExp(`${nome}: '(#\\w{6})'`).exec(marca)?.[1];
      expect(hex(escuro, nome), nome).toBe(oficial?.toLowerCase());
    }
  });

  it.each(['zarcao', 'rosa', 'ceu', 'ipe'])('texto em Vinho passa em AA sobre %s', (fundo) => {
    expect(contraste(hex(escuro, 'vinho'), hex(escuro, fundo))).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ['escuro', escuro, 'sl-color-accent-high'],
    ['claro', claro, 'sl-color-text-accent'],
  ] as const)('texto, texto secundário e link passam em AA no tema %s', (_, tema, link) => {
    for (const fundo of ['sl-color-black', 'sl-color-bg-sidebar', 'sl-color-gray-6']) {
      for (const texto of ['sl-color-gray-2', 'sl-color-gray-3', link]) {
        expect(
          contraste(hex(tema, texto), hex(tema, fundo)),
          `${texto} sobre ${fundo}`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
    expect(contraste(hex(tema, 'item-atual'), hex(tema, 'item-atual-texto'))).toBeGreaterThan(4.5);
  });
});
