---
'@usebridger/transport-baileys': patch
---

Atualiza o Baileys para a 7.2.4. Com mais de 100 itens pendentes na reconexão, a versão anterior pedia só o primeiro lote e o WhatsApp segurava o resto, inclusive as mensagens novas: o bot ficava conectado sem receber nada, com `Buffer timeout reached` no log. Agora os lotes são pedidos até a fila acabar.
