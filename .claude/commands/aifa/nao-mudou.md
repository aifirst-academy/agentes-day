---
description: A tela não mudou depois do pedido? Descobre por quê
---
Eu pedi uma mudança, mas a tela continua igual (ou ficou em branco).

1. Rode `npm run build` e veja se tem erro. Se tiver, conserte o erro (só ele) e me diga o que era.
2. Se compilar sem erro, o código está certo e o problema é o servidor ou o navegador. Me diga, nesta ordem:
   - aperte F5 no navegador;
   - se continuar igual: vá no terminal onde está o `npm run dev`, aperte Ctrl+C, rode `npm run dev` de novo e abra o endereço que ele mostrar;
   - confira se o endereço do navegador é o mesmo que o terminal mostrou (a porta pode ter mudado: 5173, 5174...).
3. Não rode `npm run dev` você mesmo e não refaça o pedido anterior.
