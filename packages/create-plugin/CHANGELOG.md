# create-bridger-plugin

## 0.4.2

### Patch Changes

- 3f39bfb: O repositório mudou para `thera-org/usebridger` e o site para `thera-org.github.io/usebridger`. A API e a licença não mudam.

## 0.4.1

### Patch Changes

- a8d1e79: Docs e template sem o `plugin-dashboard` (ADR 0138): o Bridger deixa de publicar dashboard, e cada app monta o seu painel sobre a API HTTP do core e a spec em `GET /openapi.json`. O `@usebridger/plugin-dashboard` fica `deprecated` no npm, nas versões já publicadas.

## 0.4.0

### Minor Changes

- 87041b4: O template conta as saudações do `!ola` e as expõe na API do core pelo `api.resources`
  (`GET /api/resources/<plugin>/saudacoes`), com teste.

### Patch Changes

- a36bc23: Documentação revisada contra o código: páginas e comentários da API sem referências internas de decisão, mais exemplos e as lacunas preenchidas (Telegram, referência de mídia, rotas da API, eventos de log).
- a0beb63: O projeto gerado traz `@types/node` e `"types": ["node"]` no `tsconfig`: o teste do recurso de
  exemplo usa `fetch`, e o `pnpm typecheck` do projeto novo falhava com `Cannot find name 'fetch'`.

## 0.3.2

### Patch Changes

- 1fcc0c3: A pasta `docs/` de cada pacote passa a entrar no tarball do npm (#91), para a documentação viajar
  com a versão instalada. Sem mudança de API.

## 0.3.1

### Patch Changes

- 1f67b49: Plugin incompatível ou com `setup` falho derruba o boot (ADR 0098, #117). **Breaking:**
  `bot.start()` (e `createTestBot`) rejeita com `PluginBootError` quando um plugin não carrega por
  `engine`, `transport`, `capabilities`, `dependency-missing`, `dependency-version`,
  `dependency-skipped` ou `setup-failed` (inclusive config inválida e timeout), em vez de subir sem
  ele. O erro traz `failures` (todas as falhas, na ordem de carga), `plugin`, `version` e `reason` da
  primeira, e `cause` em `setup-failed`; a mensagem lista `nome@versão: motivo` de cada uma. As
  incompatibilidades são checadas antes de qualquer `setup`; com `setup` falho, quem já subiu
  desce, e o transport não conecta. A falha de `setup` no boot não emite mais `plugin.error`.
  
  Continua sem derrubar: plugin em `disabledPlugins`, `requires`/`services` por comando, e
  `reload`/`disable`/`enable` em runtime. Para subir sem um plugin de propósito (ex.: um que só
  existe em outro transport), liste-o em `disabledPlugins`, junto com quem depende dele por
  `dependsOn`. O conflito de nome de comando, papel ou serviço continua saindo com o próprio erro.

## 0.3.0

### Minor Changes

- 834fec4: O projeto gerado traz um `AGENTS.md` com as convenções do plugin para agentes de código (`requires` mínimo, `teardown` e `ctx.signal`, helpers de formatação, `ctx.unsafe`, `z` de `@usebridger/core/zod`, teste em todos os perfis, versão em sincronia) e onde achar a documentação (os guias da `main`, a branch do release), e um `CLAUDE.md` que o importa para o Claude Code.

## 0.2.1

### Patch Changes

- 4e846ec: README na raiz do pacote, para a página do npm mostrar descrição, instalação, um exemplo e os links da documentação.

## 0.2.0

### Minor Changes

- e190d3e: Release de teste do fluxo `develop` → `main` com Trusted Publishing (ADR 0081), sem mudança de API em relação à 0.1.0.

## 0.1.0

### Minor Changes

- 12e4af5: Primeira versão do `create-bridger-plugin` (ADR 0077): `npm create bridger-plugin <pacote>` cria
  um plugin na forma curta, com teste no `@usebridger/testing` nos quatro perfis de plataforma, README,
  `tsconfig` com `isolatedDeclarations`, build pelo `tsdown` e changesets configurado.

### Patch Changes

- 5c864c2: O projeto se chama Bridger, com os pacotes no escopo `@usebridger/*` e o scaffold `create-bridger-plugin` (ADR 0079). A config de plugin lê variáveis com prefixo `BRIDGER_`, a anotação de campo não editável por override é `x-bridger-override`, plugins seguem o prefixo `bridger-plugin-` e o schema Postgres padrão é `bridger`. O repositório passa a ser `murillous/usebridger`.
- a8482ee: Metadados de publicação no `package.json`: `repository` (com a pasta do pacote), `homepage`, `bugs` e acesso público. As dependências entre pacotes `@usebridger/*` passam a sair como `^<versão>` em vez da versão exata.
