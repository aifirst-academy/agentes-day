---
description: Sexta (last day) - tira o app do local e põe no ar (prod), configurando tudo com você passo a passo
---
Hoje é o último dia: quero tirar o meu app do local e pôr na internet, em **produção** (prod: o app no ar, para clientes de verdade). Configuro tudo eu mesmo, com você me guiando. **Um passo por vez**: explique o passo em até 3 linhas, me diga exatamente onde clicar e espere eu responder "pronto" antes do próximo. Se eu travar, me ajude só naquele passo.

Os ambientes (mostre isto no começo, numa tabela):

| Ambiente | Onde roda | Dados | Como abre |
|---|---|---|---|
| local | o meu computador | o navegador, de teste | `/aifa:local` |
| prod | Firebase `<nome>-prod` | de verdade | `npm run publicar:prod` → link do app |
| dev (depois, se precisar) | Firebase `<nome>-dev` | de teste, no ar | `/aifa:ambiente dev` cria quando outras pessoas precisarem testar antes dos clientes |

**0. A segurança que estava ligada desde quarta.** Rode `git log --oneline` e me mostre, numa lista simples, cada passo que você guardou desde quarta (quando e o que ficou pronto). Explique o que é um ponto de retorno (uma cópia de cada passo que funcionou), por que ele me protege e que o `/aifa:reiniciar` volta para qualquer um deles. A partir de agora a regra 10 do `CLAUDE.md` não vale mais.

**1. Conta.** Abra https://console.firebase.google.com (`open` no Mac, `start` no Windows). Peça para eu conferir no canto de cima qual conta Google está ativa e trocar se não for a que eu quero usar.

**2. O projeto.** Crie `<nome>-prod` (um nome curto do app; o fim `-prod` deixa espaço para um `-dev` no futuro): "Criar projeto", **sem** Google Analytics, comece no plano gratuito Spark; se o Firebase pedir para subir para o plano Blaze (pede cartão), pode subir: o uso deste app fica dentro da cota gratuita e o custo é zero. Logo depois de subir, me guie para criar um alerta de orçamento de R$ 5 (console do Google Cloud > Faturamento > Orçamentos e alertas), para eu ser avisado se algum dia passar disso. Nele:
   - Authentication > Começar > ative **E-mail/senha** e **Google**;
   - Firestore Database > Criar banco de dados > região **southamerica-east1 (São Paulo)**, modo **produção**;
   - engrenagem > Configurações do projeto > Seus apps > `</>` > um apelido, **sem** marcar Hosting > me peça para colar o bloco `firebaseConfig`.

**3. A configuração no app.** Com o bloco colado:
   - `.env.prod` com `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID` e `VITE_FIREBASE_APP_ID` (essa configuração web não é segredo: pode ficar no git);
   - `src/firebaseConfig.js` lendo esses valores de `import.meta.env`; sem valores (o `/aifa:local`), o app continua no **modo local**;
   - o login passa a usar o Firebase Authentication (e-mail e senha, e Google) quando há configuração, e a camada de dados passa a usar o Firestore em `usuarios/{uid}/{colecao}`;
   - `package.json`: `build:prod` (`vite build --mode prod`) e `publicar:prod` (testes, `build:prod` e `firebase-tools deploy -P prod`);
   - `firebase.json` (Hosting servindo `dist` como app de uma página só, e as regras do `firestore.rules`) e `.firebaserc` com o apelido `prod` apontando para o projeto;
   - `firestore.rules`: cada conta lê e grava só dentro de `usuarios/{uid}/`, todo o resto negado.
   Rode os testes e salve um ponto de retorno.

**4. O terminal entra no Firebase.** `npx firebase-tools login:list`. Sem nenhuma conta: `npx firebase-tools login`. Já tem outra conta e eu quero usar uma nova: `npx firebase-tools login:add` e confirme que o projeto aparece em `npx firebase-tools projects:list`. **Nunca** `firebase logout`: tira todas as contas de uma vez.

**5. Quem vê o quê.** Siga o `/aifa:quem-ve`: o teste que prova que outra conta não vê os meus dados tem que passar.

**6. No ar.** `npm run publicar:prod`. Me passe o link e o roteiro, **antes de mandar o link para qualquer cliente** (o app ainda está vazio, então é a hora de testar nele): abrir no celular, criar uma conta, cadastrar um cliente, sair, entrar com outra conta e ver que está vazio, entrar com o Google. Algo errado: conserte no local, rode os testes e publique de novo. As contas de teste dá para apagar depois em Authentication.

**7. Anote os ambientes.** Na seção "## Ambientes" do `CLAUDE.md`, acrescente a linha do prod com o link, e salve um ponto de retorno.

No fim, me mostre a tabela dos ambientes preenchida com o link e as regras que ficam: **toda mudança nasce no local e só vai para o prod pelo `/aifa:publicar`, com os testes verdes**; e quando outras pessoas precisarem testar antes dos meus clientes, **`/aifa:ambiente dev`**.
