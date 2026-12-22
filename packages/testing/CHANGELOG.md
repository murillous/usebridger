# @usebridger/testing

## 0.8.1

### Patch Changes

- 3f39bfb: O repositório mudou para `thera-org/usebridger` e o site para `thera-org.github.io/usebridger`. A API e a licença não mudam.
- Updated dependencies [3f39bfb]
  - @usebridger/core@0.13.1

## 0.8.0

### Minor Changes

- b25b437: Capability `send.sticker.audio`: a figurinha com `audio` passa a exigi-la, e o transport que não a declara recusa o envio com `UnsupportedError` em vez de mandar a figurinha muda. O `reply.sticker` agora repassa `audioMimetype` e `audioSeconds`, e a figurinha com áudio no Baileys leva as menções. O perfil `whatsapp` do `@usebridger/testing` declara a capability.

### Patch Changes

- Updated dependencies [3cc9d56]
- Updated dependencies [b25b437]
  - @usebridger/core@0.13.0

## 0.7.2

### Patch Changes

- Updated dependencies [dc96111]
  - @usebridger/core@0.12.0

## 0.7.1

### Patch Changes

- Updated dependencies [649f774]
- Updated dependencies [817c473]
- Updated dependencies [38d3cbe]
  - @usebridger/core@0.11.0

## 0.7.0

### Minor Changes

- abc53c7: Referência de mídia serializável (ADR 0136, #297): `ctx.media.ref(media)` devolve um `MediaRef`
  JSON para guardar no storage, e `ctx.media.fromRef(ref)` devolve uma `Media` lazy que baixa
  depois, mesmo após um restart. Capability nova `media.ref`, com o método opcional
  `Transport.mediaFromRef(data)` (tipo `MediaLoader` no `@usebridger/core/adapter`) e o
  `MediaSource.ref` para o transport dar o dado da referência. A mídia que a plataforma não tem
  mais rejeita o download com `MediaExpiredError`.
  
  O Baileys declara `media.ref`: a referência leva a chave da mensagem, a `mediaKey`, o
  `directPath` e a `url`, e o download pede o reenvio ao celular da conta do bot quando a mídia saiu do CDN. A
  `mediaKey` decifra o arquivo: trate a referência como segredo. O `FakeTransport` e o perfil
  `whatsapp` do kit de testes também declaram `media.ref`.
- 8d802ea: `FakeTransport` com `requestPairingCode(phone)` e `logout()` (ADR 0129), registrados em
  `pairingRequests` e `logouts`, para testar o pareamento e o logout pela API sem rede.
- b6f1f79: Janela de atendimento no `FakeTransport` (opção `window: { enabled, ttlMs }`, ADR 0124): o envio
  livre sem janela aberta rejeita com `ConversationWindowError` e `window(chatId)` devolve o estado.
  Novo matcher `toContainTemplate(name?)`, e `describeSent` mostra template como `<template "nome">`.

### Patch Changes

- a36bc23: Documentação revisada contra o código: páginas e comentários da API sem referências internas de decisão, mais exemplos e as lacunas preenchidas (Telegram, referência de mídia, rotas da API, eventos de log).
- Updated dependencies [9a3a657]
- Updated dependencies [f4316ad]
- Updated dependencies [1d4cb96]
- Updated dependencies [aabf039]
- Updated dependencies [227bd98]
- Updated dependencies [184c8cb]
- Updated dependencies [87041b4]
- Updated dependencies [0b340df]
- Updated dependencies [18c56f3]
- Updated dependencies [cc35cbb]
- Updated dependencies [ede77ef]
- Updated dependencies [ae1e2b9]
- Updated dependencies [1c176d8]
- Updated dependencies [f7f5501]
- Updated dependencies [14c3f0c]
- Updated dependencies [b8b6b6e]
- Updated dependencies [6ab377b]
- Updated dependencies [0889b0c]
- Updated dependencies [a36bc23]
- Updated dependencies [48d7580]
- Updated dependencies [0a4c8cd]
- Updated dependencies [3cc14d5]
- Updated dependencies [abc53c7]
- Updated dependencies [48ceea9]
- Updated dependencies [e0bcb8b]
- Updated dependencies [ab54782]
- Updated dependencies [25b0caa]
- Updated dependencies [b7359b5]
- Updated dependencies [6681792]
- Updated dependencies [925a198]
  - @usebridger/core@0.10.0

## 0.6.4

### Patch Changes

- Updated dependencies [f707794]
- Updated dependencies [c26a895]
- Updated dependencies [201c06a]
- Updated dependencies [c095ec7]
- Updated dependencies [5ef42f6]
- Updated dependencies [a784db1]
  - @usebridger/core@0.9.0

## 0.6.3

### Patch Changes

- Updated dependencies [d79e8af]
- Updated dependencies [bf58cef]
- Updated dependencies [59f6646]
- Updated dependencies [9ad8550]
- Updated dependencies [740fed1]
- Updated dependencies [f65c4fa]
- Updated dependencies [97642b6]
- Updated dependencies [8232a57]
- Updated dependencies [36a9796]
  - @usebridger/core@0.8.0

## 0.6.2

### Patch Changes

- 2f4d6d6: `ctx.scheduler.every(rule, job, payload?)` agenda jobs recorrentes, por intervalo (`{ everyMs }`, mínimo 60 s) ou por horário no fuso (`{ time: 'HH:mm', days?, timeZone }`, com horário de verão). `cancel(seriesId)` encerra a série, `next(id)` devolve a próxima ocorrência, e o handler recebe `scheduledAt` e `seriesId` no `JobContext`.
- Updated dependencies [8649550]
- Updated dependencies [51a6342]
- Updated dependencies [2f4d6d6]
  - @usebridger/core@0.7.0

## 0.6.1

### Patch Changes

- 1fcc0c3: A pasta `docs/` de cada pacote passa a entrar no tarball do npm (#91), para a documentação viajar
  com a versão instalada. Sem mudança de API.
- Updated dependencies [1fcc0c3]
  - @usebridger/core@0.6.1

## 0.6.0

### Minor Changes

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

### Patch Changes

- Updated dependencies [1f67b49]
  - @usebridger/core@0.6.0

## 0.5.0

### Minor Changes

- 513051d: `Mention` (`Contact` mais `tag`, o trecho literal da menção em `text`) e o helper `textWithMentionNames`, que troca o `tag` de cada menção por `@nome`. No WhatsApp o texto traz `@859302458` e não o nome; o helper entrega ao plugin de IA um texto legível. O `IncomingMessage` do kit de testes aceita `tag` em `mentions`.

### Patch Changes

- Updated dependencies [513051d]
  - @usebridger/core@0.5.0

## 0.4.0

### Minor Changes

- 0cc4cab: Esperas do `expectReply` que sobrevivem a restart: `ctx.conversations.define(step, handler, { persist: true })` grava cada espera do passo no storage do bot (coleção `waits` do namespace `$conversations`), e o boot seguinte a restaura depois do `setup` de todos os plugins. A mensagem segue lendo a espera da memória; o storage é a cópia. O vencimento gravado é absoluto: a espera que venceu durante o restart expira no boot (e roda o `onExpire` do passo, se houver), e a de passo que não existe mais é descartada com `warn`. Um reload do plugin mantém as esperas persistidas, e as de plugin cujo `setup` falhou ficam guardadas até ele subir; `disable`, plugin removido ou passo renomeado as removem. Sem `persist`, nada muda.
  
  No kit, `TestBot.restart(overrides?)` para o bot e sobe outro sobre o mesmo storage, para testar o que sobrevive a um deploy. O storage em memória agora é criado pelo kit e fechado no `stop()` do último bot.

### Patch Changes

- Updated dependencies [c6d3256]
- Updated dependencies [193f283]
- Updated dependencies [2ca908b]
- Updated dependencies [81535a0]
- Updated dependencies [f637749]
- Updated dependencies [be082f9]
- Updated dependencies [0cc4cab]
- Updated dependencies [5b2d55e]
- Updated dependencies [175cb4a]
- Updated dependencies [5c68c87]
  - @usebridger/core@0.4.0

## 0.3.0

### Minor Changes

- dcb2470: Matchers `toContainVideo()`, `toContainAudio()` e `toContainDocument({ fileName?, mimetype? })`; `bot.sentMedia(type)` devolve os envios de mídia do tipo com os bytes (`null` para mídia por URL); fixtures `animatedSticker()` (WebP animado 512×512) e `gif()`.

### Patch Changes

- Updated dependencies [3cd9b93]
- Updated dependencies [f5c2517]
- Updated dependencies [8ec8937]
- Updated dependencies [a4268bd]
- Updated dependencies [ac67f62]
- Updated dependencies [92e35c0]
- Updated dependencies [e094a23]
- Updated dependencies [b00d09a]
  - @usebridger/core@0.3.0

## 0.2.1

### Patch Changes

- 4e846ec: README na raiz do pacote, para a página do npm mostrar descrição, instalação, um exemplo e os links da documentação.
- Updated dependencies [4e846ec]
  - @usebridger/core@0.2.1

## 0.2.0

### Minor Changes

- e190d3e: Release de teste do fluxo `develop` → `main` com Trusted Publishing (ADR 0081), sem mudança de API em relação à 0.1.0.

### Patch Changes

- Updated dependencies [e190d3e]
  - @usebridger/core@0.2.0

## 0.1.0

### Minor Changes

- 5eb7203: Botões no kit (ADR 0058): o `FakeTransport` declara a capability `actions` por padrão e registra
  os botões em `SentMessage.actions`, e o `TestBot` ganha `click(sent, label, options?)`, que clica
  num botão pelo rótulo e espera o bot assentar.
- ad2d61a: Entry `@usebridger/testing/bot` (#117): exporta o mesmo kit (`createTestBot`, `FakeTransport`,
  `fixtures`) sem registrar os matchers e sem carregar o Vitest. Serve para subir o bot de teste
  fora de um teste, como no benchmark, onde o Vitest somava ~6 MB de RSS à medida.
- 0e21b32: Fixtures de mídia (#114): `fixtures.image()`, `video()`, `audio()`, `voice()`, `sticker()` e
  `document()` devolvem `{ data, mimetype }` com uma mídia pequena e válida de cada tipo, pronta
  para o `bot.receive()`. Um plugin que decodifica a mídia (sharp, ffmpeg) agora pode ser testado
  sem arquivos próprios.
- 39e7242: O `FakeTransport` segue o contrato de grupos multiplataforma do core (ADR 0055): o
  `updateGroupParticipants` cobra `groups.add`, `groups.remove` ou `groups.promote` conforme a ação,
  e não mais `groups.admin`. O grupo registrado com `setGroup` ou `groups` usa `title` no lugar de
  `subject`.
- 611d90d: Novo pacote: kit de testes para autores de plugin (#113). `createTestBot({ plugins })` sobe um
  bot real sobre o `FakeTransport`, sem rede. `bot.receive({ text, image, quoted... })` entrega uma
  mensagem e resolve depois que o bot terminou de processá-la, e `bot.sent` guarda os envios na
  ordem. Importar o pacote registra os matchers do Vitest `toContainText`, `toContainSticker`,
  `toContainImage` e `toHaveReplied`.
- 2db7d00: O `FakeTransport` implementa `raw()` e ganha `setRaw(source, raw)`, e o `receive()` (também na
  citada descrita) e o `click()` aceitam `raw`, para testar plugin que lê o objeto bruto com
  `ctx.unsafe.raw()` (ADR 0062). Sem `raw`, o `ctx.unsafe.raw()` devolve `undefined`.
- dc81875: O perfil `web` passa a declarar o que o `@usebridger/transport-web` declara (ADR 0073): ganha
  `send.video`, `send.audio`, `quoted`, `message.edit` e `message.delete`. Um teste no transport
  confere os dois. Um teste de plugin no perfil `web` que contava com a resposta sem citação passa a
  vê-la citando a mensagem.
- 1438c41: Perfis de plataforma no kit (ADR 0069): `new FakeTransport({ profile })` e
  `createTestBot({ profile })` com `whatsapp`, `telegram`, `discord` e `web`. Cada perfil declara as
  capabilities, os limites de tamanho e os contatos (`self` e remetente padrão do `receive()` e do
  `click()`) da plataforma: sem telefone no Telegram, no Discord e no web. `PROFILES` e
  `PROFILE_NAMES` permitem rodar o mesmo teste em todos os perfis com `describe.each`. Sem perfil,
  nada muda. Os IDs gerados pelo `receive()` passam a recomeçar em cada `TestBot`, sem contador de
  módulo.
- e557209: `FakeTransport` aceita `limits`, para testar a divisão de texto longo, e registra em `edits` a
  árvore (`formatted`) da edição com texto formatado (ADR 0057).
- 7b8ab13: O `FakeTransport` segue o contrato de capabilities do core (ADR 0066): `sendTyping(chatId, kind)`
  no lugar de `sendPresence`, com as chamadas gravadas em `typing` (`{ chatId, kind }`) no lugar de
  `presences`, e cobra a capability `typing`.
- 55bda98: O `receive()` aceita `attachments` depois da mídia principal, com o tipo novo `IncomingAttachment`
  (os bytes, ou os bytes com `mimetype` e `fileName`), para testar mensagens com vários anexos
  (ADR 0061).

### Patch Changes

- 5c864c2: O projeto se chama Bridger, com os pacotes no escopo `@usebridger/*` e o scaffold `create-bridger-plugin` (ADR 0079). A config de plugin lê variáveis com prefixo `BRIDGER_`, a anotação de campo não editável por override é `x-bridger-override`, plugins seguem o prefixo `bridger-plugin-` e o schema Postgres padrão é `bridger`. O repositório passa a ser `murillous/usebridger`.
- a8482ee: Metadados de publicação no `package.json`: `repository` (com a pasta do pacote), `homepage`, `bugs` e acesso público. As dependências entre pacotes `@usebridger/*` passam a sair como `^<versão>` em vez da versão exata.
- Updated dependencies [b7eb3a7]
- Updated dependencies [70220de]
- Updated dependencies [5eb7203]
- Updated dependencies [1d16c73]
- Updated dependencies [852e5f3]
- Updated dependencies [75de529]
- Updated dependencies [e8353c5]
- Updated dependencies [80a15c2]
- Updated dependencies [7b8ab13]
- Updated dependencies [a57530d]
- Updated dependencies [d0654e8]
- Updated dependencies [ec3cdc7]
- Updated dependencies [2bc4478]
- Updated dependencies [9b513b5]
- Updated dependencies [aed50f6]
- Updated dependencies [446b644]
- Updated dependencies [ae2e207]
- Updated dependencies [4b1919a]
- Updated dependencies [88a9c22]
- Updated dependencies [fe9f458]
- Updated dependencies [9e55135]
- Updated dependencies [fdee994]
- Updated dependencies [994259f]
- Updated dependencies [304d0ab]
- Updated dependencies [4ec2ad2]
- Updated dependencies [98cbf9c]
- Updated dependencies [b2acde9]
- Updated dependencies [53baf51]
- Updated dependencies [95a58e7]
- Updated dependencies [285dff9]
- Updated dependencies [3cfe33c]
- Updated dependencies [2fca36a]
- Updated dependencies [ac48966]
- Updated dependencies [39e7242]
- Updated dependencies [54ecf98]
- Updated dependencies [38de373]
- Updated dependencies [166a1fe]
- Updated dependencies [5b45d43]
- Updated dependencies [b79e308]
- Updated dependencies [d6fc723]
- Updated dependencies [b8d950d]
- Updated dependencies [2db7d00]
- Updated dependencies [5ed0705]
- Updated dependencies [ad23521]
- Updated dependencies [5b4dbbe]
- Updated dependencies [46718de]
- Updated dependencies [76e85c0]
- Updated dependencies [4300338]
- Updated dependencies [70489eb]
- Updated dependencies [5934191]
- Updated dependencies [2e58666]
- Updated dependencies [7c8ca66]
- Updated dependencies [bfafe25]
- Updated dependencies [7b76631]
- Updated dependencies [7602730]
- Updated dependencies [02a2650]
- Updated dependencies [96b55e1]
- Updated dependencies [6cbaffe]
- Updated dependencies [431bed1]
- Updated dependencies [05b9d9c]
- Updated dependencies [1a9a88f]
- Updated dependencies [74b61e1]
- Updated dependencies [9536946]
- Updated dependencies [c235aea]
- Updated dependencies [8e847ab]
- Updated dependencies [e557209]
- Updated dependencies [a821a90]
- Updated dependencies [106f17d]
- Updated dependencies [6a17ed4]
- Updated dependencies [d991415]
- Updated dependencies [929c946]
- Updated dependencies [e54996b]
- Updated dependencies [55bda98]
- Updated dependencies [fdd868d]
- Updated dependencies [91fec63]
- Updated dependencies [5c864c2]
- Updated dependencies [a8482ee]
  - @usebridger/core@0.1.0
