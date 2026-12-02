---
description: Sexta (last day) - liga o app do local para a nuvem, em dev e em produção, configurando tudo com você passo a passo
---
Hoje é o último dia: quero tirar o meu app do local e pôr na internet, com **dois ambientes na nuvem**: **dev** (para testar) e **produção** (para clientes de verdade). Configuro tudo eu mesmo, com você me guiando. **Um passo por vez**: explique o passo em até 3 linhas, me diga exatamente onde clicar e espere eu responder "pronto" antes do próximo. Se eu travar, me ajude só naquele passo.

O plano dos ambientes (mostre isto no começo, numa tabela):

| Ambiente | Onde roda | Dados | Como abre |
|---|---|---|---|
| local | o meu computador | o navegador | `npm run dev` |
| dev | Firebase `<nome>-dev` | de teste | `npm run publicar:dev` → link do dev |
| produção | Firebase `<nome>-prod` | de verdade | `npm run publicar:prod` → link de produção |

**0. A segurança que estava ligada desde quarta.** Rode `git log --oneline` e me mostre, numa lista simples, cada passo que você guardou desde quarta (quando e o que ficou pronto). Explique o que é um ponto de retorno (uma cópia de cada passo que funcionou), por que ele me protege e que o `/aifa:reiniciar` volta para qualquer um deles. A partir de agora a regra 10 do `CLAUDE.md` não vale mais.

**1. Conta.** Abra https://console.firebase.google.com (`open` no Mac, `start` no Windows). Peça para eu conferir no canto de cima qual conta Google está ativa e trocar se não for a que eu quero usar.

**2. Os dois projetos.** Para cada um, `<nome>-dev` e depois `<nome>-prod` (o mesmo nome curto, só muda o fim): "Criar projeto", **sem** Google Analytics, plano gratuito Spark (se pedir cartão, pare). E em cada um:
   - Authentication > Começar > ative **E-mail/senha** e **Google**;
   - Firestore Database > Criar banco de dados > região **southamerica-east1 (São Paulo)**, modo **produção**;
   - engrenagem > Configurações do projeto > Seus apps > `</>` > um apelido, **sem** marcar Hosting > me peça para colar o bloco `firebaseConfig`.

**3. A configuração no app.** Com os dois blocos colados:
   - `.env.dev` e `.env.prod` com `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID` e `VITE_FIREBASE_APP_ID` (essa configuração web não é segredo: pode ficar no git);
   - `src/firebaseConfig.js` lendo esses valores de `import.meta.env`; sem valores (o `npm run dev`), o app continua no **modo local**;
   - o login passa a usar o Firebase Authentication (e-mail e senha, e Google) quando há configuração, e a camada de dados passa a usar o Firestore em `usuarios/{uid}/{colecao}`;
   - `package.json`: `build:dev` (`vite build --mode dev`), `build:prod` (`vite build --mode prod`), `publicar:dev` (testes, `build:dev` e `firebase-tools deploy -P dev`) e `publicar:prod` (o mesmo com `prod`);
   - `firebase.json` (Hosting servindo `dist` como app de uma página só, e as regras do `firestore.rules`) e `.firebaserc` com os apelidos `dev` e `prod` apontando para os dois projetos;
   - `firestore.rules`: cada conta lê e grava só dentro de `usuarios/{uid}/`, todo o resto negado.
   Rode os testes e salve um ponto de retorno.

**4. O terminal entra no Firebase.** `npx firebase-tools login:list`. Sem nenhuma conta: `npx firebase-tools login`. Já tem outra conta e eu quero usar uma nova: `npx firebase-tools login:add` e confirme que os dois projetos aparecem em `npx firebase-tools projects:list`. **Nunca** `firebase logout`: tira todas as contas de uma vez.

**5. Quem vê o quê.** Siga o `/aifa:quem-ve`: o teste que prova que outra conta não vê os meus dados tem que passar.

**6. Primeiro o dev.** `npm run publicar:dev`. Me passe o link do dev e o roteiro: abrir no celular, criar uma conta, cadastrar um cliente, sair, entrar com outra conta e ver que está vazio, entrar com o Google.

**7. Só depois, produção.** Pergunte se o dev passou no roteiro. Se sim, `npm run publicar:prod` e me passe o link de produção. Se não, conserte no local, publique no dev de novo e só então produção.

No fim, me mostre a tabela dos três ambientes preenchida com os links, e a regra que fica: **local → dev → produção, nunca pular**.
