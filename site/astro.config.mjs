import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc';
import { renderIndex } from './scripts/llms.ts';
import { BASE } from './scripts/sync-content.ts';
import { estiloDeCodigo, temaDeCodigo } from './src/styles/codigo.ts';

const SITE = 'https://thera-org.github.io';

// Astro só lê a config como `export default` (por isso a exceção no biome.json).
export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [
    starlight({
      title: 'Bridger',
      description: 'Framework de bots de mensageria: transports, storage e plugins.',
      logo: { src: './src/assets/bridger-sobre-zarcao.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      head: [
        // Para navegador que não lê favicon em SVG.
        {
          tag: 'link',
          attrs: { rel: 'icon', href: `${BASE}/favicon.ico`, sizes: '48x48' },
        },
        {
          tag: 'link',
          attrs: { rel: 'apple-touch-icon', href: `${BASE}/apple-touch-icon.png` },
        },
      ],
      customCss: [
        '@fontsource-variable/gabarito',
        '@fontsource-variable/onest',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/tema.css',
      ],
      components: {
        Footer: './src/components/Footer.astro',
        Hero: './src/components/Hero.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
      // Um tema só: o código fica sobre Vinho no claro e no escuro.
      expressiveCode: {
        themes: [temaDeCodigo],
        useStarlightUiThemeColors: false,
        styleOverrides: estiloDeCodigo,
      },
      defaultLocale: 'root',
      locales: {
        root: { label: 'Português', lang: 'pt-BR' },
        en: { label: 'English', lang: 'en' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/thera-org/usebridger' },
      ],
      // Link quebrado (rota ou âncora) falha o build.
      plugins: [
        starlightLinksValidator(),
        // Gera /llms.txt, /llms-full.txt e /llms-small.txt. A API gerada (que inflaria o full) sai
        // do full/small e fica só como conjunto à parte listado no índice.
        // O `exclude` valer também para o full depende de patches/ (o plugin só o aplica ao small).
        // O `details` é o mapa de conjuntos por tópico e por pacote; os conjuntos saem por rota
        // própria (src/pages/llms/), porque o `customSets` não aponta para os relacionados.
        starlightLlmsTxt({
          projectName: 'Bridger',
          description:
            'Framework de bots de mensageria em TypeScript: core, transports, storages e plugins.',
          details: renderIndex(new URL(`${BASE}/`, SITE).href),
          exclude: ['api/**'],
          // O link de âncora dos títulos viraria "[Seção intitulada …](#…)" sob cada título, aqui
          // e no `.md` de cada página (src/pages/[...slug].md.ts), que usa a mesma conversão.
          customSelectors: { all: ['.sl-anchor-link'] },
          customSets: [
            {
              label: 'Referência da API',
              paths: ['api/**'],
              description: 'tipos e funções públicas de cada pacote, gerada do código',
            },
          ],
        }),
        // Entradas públicas dos pacotes: o plugin local nomeia cada módulo
        // pelo import público e o treatWarningsAsErrors falha o build se a lista divergir dos exports.
        starlightTypeDoc({
          entryPoints: [
            '../packages/core/src/index.ts',
            '../packages/core/src/adapter.ts',
            '../packages/core/src/storage/contract/index.ts',
            '../packages/core/src/zod.ts',
            '../packages/storage-sqlite/src/index.ts',
            '../packages/storage-postgres/src/index.ts',
            '../packages/plugin-metrics/src/index.ts',
            '../packages/transport-baileys/src/index.ts',
            '../packages/transport-web/src/index.ts',
            '../packages/transport-web/src/client.ts',
            '../packages/transport-telegram/src/index.ts',
            '../packages/testing/src/index.ts',
            '../packages/testing/src/bot.ts',
          ],
          tsconfig: './tsconfig.typedoc.json',
          output: 'api',
          typeDoc: {
            entryPointStrategy: 'resolve',
            plugin: ['./module-names.js'],
            readme: 'none',
            // Starlight só trata `index` como índice da pasta; com o `README` padrão os links quebram.
            entryFileName: 'index',
            treatWarningsAsErrors: true,
            // O zod reexportado em core/zod não é nosso: sem isso o TypeDoc expande milhares de páginas.
            excludeExternals: true,
            externalPattern: ['**/node_modules/**'],
            // Uma página por entrada pública, com os símbolos como seções: uma por símbolo dava
            // ~350 páginas e uma sidebar ilegível; a busca acha o símbolo dentro da página.
            outputFileStrategy: 'modules',
            // Com tudo numa página, nomes repetidos ganham sufixo (`#botconfig-1`) que o slug do
            // Starlight não reproduz; âncoras HTML explícitas mantêm os links do TypeDoc válidos.
            useHTMLAnchors: true,
          },
        }),
      ],
      // Páginas sincronizadas trazem `editUrl` próprio apontando para o Markdown de origem; esta
      // base vale só para as escritas à mão em site/. Edita-se na develop: os PRs vão para ela
      // (ADR 0081), e a main só recebe o release.
      editLink: { baseUrl: 'https://github.com/thera-org/usebridger/edit/develop/site/' },
      sidebar: [
        { label: 'Começando', items: [{ autogenerate: { directory: 'comecando' } }] },
        { label: 'Guias', items: [{ autogenerate: { directory: 'guias' } }] },
        // Lista explícita: as páginas vêm de docs/conceitos/ sem frontmatter de ordem, e a ordem
        // alfabética espalharia a trilha de leitura.
        {
          label: 'Conceitos',
          items: [
            'conceitos',
            'conceitos/visao-geral',
            'conceitos/bot-e-sessao',
            'conceitos/mensagem',
            'conceitos/plugins',
            'conceitos/distribuicao',
            'conceitos/configuracao',
            'conceitos/testes',
            'conceitos/operacao',
            'conceitos/contribuindo',
            'conceitos/perguntas',
          ],
        },
        {
          label: 'Referência',
          items: [
            { autogenerate: { directory: 'pacotes', collapsed: true } },
            // Página fora do Starlight (src/pages/openapi.astro); o Starlight põe o base no link.
            { label: 'API HTTP (OpenAPI)', link: '/openapi/' },
            { ...typeDocSidebarGroup, label: 'API', collapsed: true },
          ],
        },
        { label: 'Contribuindo', items: [{ autogenerate: { directory: 'contribuindo' } }] },
      ],
    }),
  ],
});
