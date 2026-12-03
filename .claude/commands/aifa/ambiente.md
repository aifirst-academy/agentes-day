---
description: Ambientes do app (local, prod e, quando precisar, dev) - mostra os que você tem e cria o dev passo a passo
argument-hint: "(nada: mostra)  ou  dev  (cria o ambiente de teste)"
---
O que eu pedi: $ARGUMENTS

Ambiente é **onde o app roda e de onde vêm os dados**. Fale disso sem jargão.

Leia a seção "## Ambientes" do `CLAUDE.md` (a tabela de quais ambientes este projeto tem) e confira com o que existe na pasta: `.env.prod`, `.env.dev`, `.firebaserc` (apelidos `prod` e `dev`) e os scripts `publicar:*` do `package.json`. Se a tabela e a pasta discordarem, acredite na pasta e corrija a tabela.

## Sem nada: mostrar

Responda com a tabela dos ambientes que eu tenho (com os links), mais uma linha para cada um, nesta ordem:

| Ambiente | Para que serve | Quando usar |
|---|---|---|
| **local** | o app no meu computador, com dados de teste no navegador | sempre: tudo nasce e é testado aqui (`/aifa:local`) |
| **prod** | o app no ar, com os meus clientes de verdade | depois do `/aifa:last-day`; toda mudança chega aqui pelo `/aifa:publicar` |
| **dev** | uma cópia no ar, separada, para outras pessoas testarem antes dos clientes | quando um sócio, um cliente piloto ou alguém da equipe precisa testar no celular dele antes de eu liberar, ou quando vou mexer nos dados de quem já usa o prod |

Marque os que eu já tenho. Termine com o próximo passo em uma linha: sem prod, "`/aifa:last-day` põe o app no ar"; com prod e sem dev, "quando outras pessoas precisarem testar antes dos clientes: `/aifa:ambiente dev`"; com os três, "caminho de cada mudança: local → dev → prod (`/aifa:publicar dev`, depois `/aifa:publicar prod`)".

## `dev`: criar o ambiente de teste

Sem `.env.prod` (o app ainda não está no ar), diga: "primeiro o `/aifa:last-day`, que põe o app no ar" e pare. Se o dev já existe, mostre a tabela e pare.

Mesmo jeito do `/aifa:last-day`: **um passo por vez**, até 3 linhas, onde clicar, e espere eu responder "pronto".

1. **O projeto.** Abra https://console.firebase.google.com (com a mesma conta do prod) e crie `<nome>-dev` (o mesmo nome curto do prod, só muda o fim): **sem** Google Analytics, comece no plano gratuito Spark; se o Firebase pedir para subir para o plano Blaze (pede cartão), pode subir: o uso deste app fica dentro da cota gratuita e o custo é zero. Logo depois de subir, me guie para criar um alerta de orçamento de R$ 5 (console do Google Cloud > Faturamento > Orçamentos e alertas), para eu ser avisado se algum dia passar disso. Nele: Authentication > ative **E-mail/senha** e **Google**; Firestore > região **southamerica-east1 (São Paulo)**, modo **produção**; engrenagem > Seus apps > `</>` > um apelido, **sem** Hosting > me peça para colar o bloco `firebaseConfig`.
2. **A configuração.** Grave `.env.dev` com os mesmos nomes do `.env.prod`. Acrescente no `package.json` `build:dev` (`vite build --mode dev`) e `publicar:dev` (testes, `build:dev` e `firebase-tools deploy -P dev`), e o apelido `dev` no `.firebaserc`. As regras (`firestore.rules`) são as mesmas do prod. Rode os testes e salve um ponto de retorno.
3. **O terminal vê o projeto novo**: `npx firebase-tools projects:list` mostra o `<nome>-dev`. Se não, `npx firebase-tools login:list` e confira a conta. **Nunca** `firebase logout`.
4. **Publicar no dev**: `npm run publicar:dev`. Me passe o link e o roteiro: abrir no celular, criar uma conta, cadastrar algo, sair, entrar com outra conta e ver que está vazio. Diga que posso mandar esse link para quem vai testar: **os dados do dev não são os do prod**.
5. **Anote**: acrescente a linha do dev na tabela "## Ambientes" do `CLAUDE.md`, com o link, e salve um ponto de retorno.

Termine com a tabela dos ambientes preenchida e a regra que fica: **local → dev → prod, nunca pular** (`/aifa:publicar dev`, e só depois `/aifa:publicar prod`).
