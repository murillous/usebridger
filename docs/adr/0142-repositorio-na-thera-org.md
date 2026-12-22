# ADR 0142 — Repositório na `thera-org`, com a licença mantida

**Status:** Aceito (2026-12-22) · Substitui o dono do repositório no
[ADR 0080](0080-repositorios-separados.md) e o endereço do site no
[ADR 0099](0099-site-de-documentacao.md) · Mantém o [ADR 0025](0025-licenca-apache-2.md) e o
[ADR 0026](0026-open-core-repo-privado.md) · Endereço do LumaBot: substituído pelo
[ADR 0143](0143-lumabot-na-thera-org.md)

## Contexto

O Bridger passou a ser produto da Thera, e o código não podia continuar numa conta pessoal. A
transferência também reabriu a licença: trocar a Apache-2.0 por uma que proíba concorrer.

Alternativas consideradas: FSL-1.1 (código visível, uso concorrente proibido, vira Apache-2.0
depois de dois anos).

## Decisão

- O repositório vive em **`thera-org/usebridger`** e o site em
  **`https://thera-org.github.io/usebridger/`**. Nomes e versões dos pacotes não mudam.
- O Bridger **continua open source, sob Apache-2.0**. O que é pago fica num repositório privado da
  `thera-org`, sobre os pacotes públicos, como já dizia o ADR 0026.
- O LumaBot continua em `murillous/LumaBot`.

## Consequências

- O GitHub redireciona os links do repositório, mas não os do site antigo, que dão 404. Criar
  outro repositório ou fork em `murillous/usebridger` apagaria os redirecionamentos.
- A provenance do npm exige que o `repository` do pacote seja o repositório do workflow: os
  `package.json` e o Trusted Publisher de cada pacote apontam para a `thera-org`.
- ADRs e changelogs antigos continuam citando `murillous/usebridger`.
