# @usebridger/storage-sqlite

## 0.3.7

### Patch Changes

- 3f39bfb: O repositório mudou para `thera-org/usebridger` e o site para `thera-org.github.io/usebridger`. A API e a licença não mudam.
- Updated dependencies [3f39bfb]
  - @usebridger/core@0.13.1

## 0.3.6

### Patch Changes

- Updated dependencies [3cc9d56]
- Updated dependencies [b25b437]
  - @usebridger/core@0.13.0

## 0.3.5

### Patch Changes

- Updated dependencies [dc96111]
  - @usebridger/core@0.12.0

## 0.3.4

### Patch Changes

- Updated dependencies [649f774]
- Updated dependencies [817c473]
- Updated dependencies [38d3cbe]
  - @usebridger/core@0.11.0

## 0.3.3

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

## 0.3.2

### Patch Changes

- Updated dependencies [f707794]
- Updated dependencies [c26a895]
- Updated dependencies [201c06a]
- Updated dependencies [c095ec7]
- Updated dependencies [5ef42f6]
- Updated dependencies [a784db1]
  - @usebridger/core@0.9.0

## 0.3.1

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

## 0.3.0

### Minor Changes

- 8649550: `Collection.increment(where, field, by?, { insert }?)`: contador atômico, sem a corrida ler-alterar-gravar. Soma ao campo numérico dos documentos que casam; com `insert`, cria o documento quando nenhum casa, sem duplicar sob concorrência. O core exporta `normalizeIncrement` e `incrementedValue` em `@usebridger/core/adapter` para os adapters. Adapter de storage de terceiros precisa implementar `Collection.increment`.

### Patch Changes

- Updated dependencies [8649550]
- Updated dependencies [51a6342]
- Updated dependencies [2f4d6d6]
  - @usebridger/core@0.7.0

## 0.2.6

### Patch Changes

- 1fcc0c3: A pasta `docs/` de cada pacote passa a entrar no tarball do npm (#91), para a documentação viajar
  com a versão instalada. Sem mudança de API.
- Updated dependencies [1fcc0c3]
  - @usebridger/core@0.6.1

## 0.2.5

### Patch Changes

- Updated dependencies [1f67b49]
  - @usebridger/core@0.6.0

## 0.2.4

### Patch Changes

- Updated dependencies [513051d]
  - @usebridger/core@0.5.0

## 0.2.3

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

## 0.2.2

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

- d991415: Trava de sessão entre processos (ADR 0070). Dois processos com a mesma sessão sobre o mesmo banco
  deixam de rodar juntos: o `start()` trava a sessão no storage e, com ela ocupada, espera até 30 s
  (o tempo para vencer a trava de um processo que caiu) e rejeita com `BotConfigError` antes de
  conectar. A trava é renovada a cada 10 s, liberada no `stop()`, e um bot que a perde para outro
  processo para. O `StoragePort` ganha `acquireLease?`/`releaseLease?`, opcionais só para storage
  de um processo (memória). A suíte de contrato as exige, a menos que se passe `processLocal: true`.
  O `@usebridger/storage-sqlite` as implementa numa tabela nova (`leases`, schema 2), criada sozinha
  no boot.
- 0173df1: Novo pacote: `sqlite({ path })` (#109). É o adapter de storage padrão e implementa KV, coleções e
  auth state sobre o `node:sqlite`, sem addon nativo. O banco abre em WAL, e as migrations do
  adapter rodam no boot. Passa na suíte de contrato do core, inclusive na persistência ao reabrir.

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
