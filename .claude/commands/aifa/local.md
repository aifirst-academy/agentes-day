---
description: Abre o app no seu computador (e no celular, na mesma rede) - liga o servidor local e abre o navegador
---
Quero ver o meu app funcionando aqui no computador.

1. Se ainda não existe `package.json`, diga: "o app ainda não existe; ele nasce no primeiro `/aifa:implementar`" e pare.
2. Se falta `node_modules`, rode `npm install`.
3. Se você já ligou o app nesta conversa (um `npm run dev` seu ainda rodando em segundo plano), use os endereços que ele mostrou e pule para o passo 5. Não confie na porta 5173: outro projeto pode estar usando.
4. Ligue o app EM SEGUNDO PLANO (a ferramenta de terminal com execução em segundo plano), para eu continuar conversando com você: `npm run dev -- --host`. Espere aparecer a linha `Local:` e use os endereços que ELE mostrar (se a 5173 estiver ocupada, ele escolhe outra porta, como 5174): `Local` (este computador) e `Network` (o celular).
5. Abra o endereço `Local` no navegador: no Mac `open <endereço>`; no Windows `Start-Process <endereço>` (PowerShell) ou `start <endereço>`; no Linux `xdg-open <endereço>`.
6. Responda em até 4 linhas, sem jargão:
   - "Seu app está aberto no navegador: <endereço Local>";
   - "No celular, ligado no mesmo Wi-Fi: <endereço Network>" (se não aparecer Network, omita);
   - "Ele fica ligado enquanto esta janela do Claude estiver aberta. Se fechar o Claude, abra de novo e rode `/aifa:local`."
   - "Mudou algo e a tela não acompanhou? Aperte F5."

Não mude nenhum arquivo do app neste comando.
