# Marca do Bridger

![Bridger](bridger.gif)

O símbolo é um "b" que também é um bot: a haste e o corpo são a letra, o canto vivo embaixo é o do
balão de conversa, e os olhos são dois arcos de ponte. O mesmo arco abre todas as letras fechadas
do nome.

## Arquivos

| Arquivo | Onde usar |
| --- | --- |
| `icone/icone.svg` e `icone-1024.png`, `-512`, `-192`, `-180` | Ícone de app. Quadrado cheio: o sistema corta os cantos |
| `icone/icone.ico` | Ícone de janela no Windows, 48 px, já com cantos redondos |
| `logo/bridger-clara.svg` | Nome sobre fundo claro |
| `logo/bridger-escura.svg` | Nome sobre fundo escuro |
| `logo/bridger-sobre-zarcao.svg` | Nome sobre Zarcão |
| `logo/bridger-simbolo.svg` | Só o símbolo, sem fundo |
| `bridger.gif` | README e apresentações |

## Cores

Zarcão é a tinta laranja que protege o ferro de pontes e portões antes da pintura.

| Nome | Hex | Papel |
| --- | --- | --- |
| Zarcão | `#FF5A1F` | A cor do Bridger. Core, pacotes e referência |
| Vinho | `#3B0A2A` | Texto, fundos escuros e código. Fica no lugar do preto |
| Céu | `#8FD3FF` | Mensagem que chega. Transport, conceitos |
| Rosa | `#FFB8D9` | Resposta que sai. Plugin, guias |
| Ipê | `#FFD23F` | Storage, começando |

Texto sobre as quatro cores claras é sempre Vinho: branco sobre Zarcão não passa em AA e fica só
para a logo.

## Tipografia

**Gabarito** nos títulos, **Onest** no texto e **JetBrains Mono** no código. As três são livres
(SIL OFL).

## Mudar

A geometria e as cores vivem em `marca.ts`, e o gif em `animacao.ts`. Depois de mudar, gere tudo de
novo, inclusive as cópias em `site/`:

```sh
node marca/exportar.ts
```

Precisa do Chrome, do ffmpeg e do `pnpm install` feito. As cores do site ficam em
`site/src/styles/tema.css`, e um teste confere se batem com `marca.ts` e se o contraste passa em AA.
