# ADR 0143 — LumaBot na `thera-org`

**Status:** Aceito (2026-12-22) · Substitui o endereço do LumaBot no
[ADR 0080](0080-repositorios-separados.md) e no [ADR 0142](0142-repositorio-na-thera-org.md)

## Contexto

O ADR 0142 levou o Bridger para a `thera-org` e deixou o LumaBot, o app de referência, na conta
pessoal. Os dois passaram a ter donos diferentes sem motivo.

## Decisão

- O LumaBot vive em **`thera-org/LumaBot`**, público e sob Apache-2.0. Nome, stars e forks não mudam.
- A parte paga da Luma fica num repositório privado da `thera-org`, sobre o LumaBot, como o ADR 0026
  faz com o Bridger.

## Consequências

- O GitHub redireciona os links antigos. Criar outro repositório ou fork em `murillous/LumaBot`
  apagaria os redirecionamentos.
- ADRs e mensagens de commit antigos continuam citando `murillous/LumaBot`.
