---
description: Sexta (last day) - tira o app do local e põe no ar (prod); você configura tudo pelo terminal e eu só clico onde precisa
argument-hint: "(nada: Firebase, o recomendado)  ou  servidor  (o app no meu servidor, por SSH)"
---
O que eu pedi: $ARGUMENTS

Hoje é o último dia: quero tirar o meu app do local e pôr na internet, em **produção** (prod: o app no ar, para clientes de verdade). **Quem configura é você, pelo terminal** (a ferramenta do Firebase, a CLI): instalar, entrar, criar o projeto, ligar o login e o banco, publicar. Eu só faço o que só eu posso: entrar na minha conta Google no navegador, colar um código e, se o Firebase pedir, pôr o cartão. Não me mande clicar no console para o que o terminal faz.

**Um passo por vez**: diga em até 3 linhas o que vai fazer e por quê, faça, e mostre o resultado. Quando precisar de mim, diga exatamente o que fazer e espere eu responder "pronto".

**Onde o app vai ficar no ar.** O recomendado é o **Firebase** (de graça, com o endereço `https://<nome>-prod.web.app`), e é o caminho se eu não disse nada. Se eu pedi `servidor` ou disse que tenho servidor ou hospedagem própria, siga o mesmo roteiro e troque só o passo 6 pelo "Publicar no seu servidor" no fim: o login e os dados continuam no Firebase (de graça); só os arquivos do site vão para o meu servidor.

Os ambientes (mostre isto no começo, numa tabela):

| Ambiente | Onde roda | Dados | Como abre |
|---|---|---|---|
| local | o meu computador | o navegador, de teste | `/aifa:local` |
| prod | Firebase `<nome>-prod` (ou o meu servidor) | de verdade | `npm run publicar:prod` → link do app |
| dev (depois, se precisar) | Firebase `<nome>-dev` | de teste, no ar | `/aifa:ambiente dev` cria quando outras pessoas precisarem testar antes dos clientes |

**0. A segurança que estava ligada desde quarta.** Rode `git log --oneline` e me mostre, numa lista simples, cada passo que você guardou desde quarta (quando e o que ficou pronto). Explique o que é um ponto de retorno (uma cópia de cada passo que funcionou), por que ele me protege e que o `/aifa:reiniciar` volta para qualquer um deles. A partir de agora a regra 10 do `CLAUDE.md` não vale mais.

**1. A ferramenta do Firebase.** `npm install -D firebase-tools` (fica no projeto; daqui em diante, `npx firebase-tools ...`). Confira com `npx firebase-tools --version`.

**2. Entrar na conta.** `npx firebase-tools login:list`.
   - Já aparece a conta Google que eu quero usar: siga.
   - Nenhuma conta, ou outra conta: rode `npx firebase-tools login --non-interactive` (com outra conta, acrescente `--reauth`). Ele imprime um código de sessão (5 letras) e um link: abra o link no navegador, me mostre o código de sessão para eu conferir que é o mesmo da página (`open` no Mac, `start` no Windows, `xdg-open` no Linux) e me diga: "entre com a conta Google que vai ser dona do app, permita, copie o código que aparecer e cole aqui". Com o código: `npx firebase-tools login <código>`. Confira com `login:list`.
   - **Nunca** `firebase logout`: tira todas as contas de uma vez.

**3. O projeto.** Escolha o id `<nome>-prod` (o nome curto do app, minúsculo, sem acento; o fim `-prod` deixa espaço para um `-dev`) e rode `npx firebase-tools projects:create <nome>-prod -n "<Nome do app>" --non-interactive`.
   - Id já usado por alguém: acrescente 4 números no fim (`<nome>-prod-4821`) e tente de novo.
   - Erro de **termos de uso** (primeira vez da conta no Firebase): abra https://console.firebase.google.com e me peça só para aceitar os termos; depois rode de novo.
   - Começa no plano gratuito Spark. Se algum comando disser que precisa do plano **Blaze** (pede cartão): me explique que o uso deste app fica dentro da cota gratuita e o custo é zero, abra o link que o erro mostrar para eu pôr o cartão, e logo depois me guie para criar um alerta de orçamento de R$ 5 (console do Google Cloud > Faturamento > Orçamentos e alertas).

**4. O app web, o banco e o login, pelo terminal.**
   - App web: `npx firebase-tools apps:create WEB "<Nome do app>" --project <id>`; depois `npx firebase-tools apps:sdkconfig WEB <appId> --project <id>` mostra a configuração. Grave o `.env.prod` (com a ferramenta de arquivo) com `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID` e `VITE_FIREBASE_APP_ID` (essa configuração web não é segredo: pode ficar no git).
   - Banco: `npx firebase-tools firestore:databases:create "(default)" --location southamerica-east1 --project <id>` (São Paulo).
   - Login: no `firebase.json`, a seção `"auth": { "providers": { "emailPassword": true, "googleSignIn": { "oAuthBrandDisplayName": "<Nome do app>", "supportEmail": "<o e-mail da conta do passo 2>" } } }`. Ele é ligado junto com a publicação.
   - Algum desses comandos falhou e o erro não diz como resolver pelo terminal: aí sim, me guie no console. **O menu do console muda de lugar de tempos em tempos**: em vez de um caminho de menu, diga para eu usar a **busca do topo do console** (ex.: digitar "Authentication" e abrir "Método de login") e me peça uma foto da tela se eu não achar.

**5. A configuração no app.**
   - `src/firebaseConfig.js` lendo os valores de `import.meta.env`; sem valores (o `/aifa:local`), o app continua no **modo local**;
   - o login passa a usar o Firebase Authentication (e-mail e senha, e Google) quando há configuração, e a camada de dados passa a usar o Firestore em `usuarios/{uid}/{colecao}`;
   - `package.json`: `build:prod` (`vite build --mode prod`) e `publicar:prod` (testes, `build:prod` e `firebase-tools deploy -P prod`);
   - `firebase.json` (Hosting servindo `dist` como app de uma página só, as regras do `firestore.rules` e a seção `auth` do passo 4) e `.firebaserc` com o apelido `prod` apontando para o projeto;
   - `firestore.rules`: cada conta lê e grava só dentro de `usuarios/{uid}/`, todo o resto negado.
   Siga o `/aifa:quem-ve`: o teste que prova que outra conta não vê os meus dados tem que passar. Rode os testes e salve um ponto de retorno.

**6. No ar.** `npm run publicar:prod` (publica o site, as regras e liga o login). Me passe o link e o roteiro, **antes de mandar o link para qualquer cliente** (o app ainda está vazio, então é a hora de testar nele): abrir no celular, criar uma conta, cadastrar um cliente, sair, entrar com outra conta e ver que está vazio, entrar com o Google. Algo errado: conserte no local, rode os testes e publique de novo. As contas de teste dá para apagar depois (busca do console: "Authentication").

**7. Anote os ambientes.** Na seção "## Ambientes" do `CLAUDE.md`, acrescente a linha do prod com o link (e, se for servidor, o endereço e a pasta), e salve um ponto de retorno.

No fim, me mostre a tabela dos ambientes preenchida com o link e as regras que ficam: **toda mudança nasce no local e só vai para o prod pelo `/aifa:publicar`, com os testes verdes**; e quando outras pessoas precisarem testar antes dos meus clientes, **`/aifa:ambiente dev`**.

## Publicar no seu servidor (no lugar do passo 6)

O login e os dados ficam no Firebase (passos 1 a 5 iguais). Você configura o servidor por SSH; eu só passo o acesso.

1. **O acesso.** Me pergunte, uma coisa por vez: o endereço do servidor (IP ou domínio), o usuário, e o domínio onde o app vai abrir (se tiver). Teste com `ssh -o BatchMode=yes -o ConnectTimeout=10 <usuario>@<servidor> "echo ok"`.
   - Sem acesso por chave: crie uma chave só para isso, `ssh-keygen -t ed25519 -f ~/.ssh/aifa -N ""`, mostre a chave pública (`~/.ssh/aifa.pub`) e me diga como pôr no servidor: no painel da hospedagem ("Chaves SSH", colar a chave) ou, se eu tenho a senha, abrir um terminal e rodar `ssh-copy-id -i ~/.ssh/aifa.pub <usuario>@<servidor>` (no Windows: `type $env:USERPROFILE\.ssh\aifa.pub | ssh <usuario>@<servidor> "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"`). A senha eu digito, nunca você. Teste de novo com `-i ~/.ssh/aifa`.
2. **O que tem lá.** Pelo SSH, só leitura: sistema (`uname -a`, `cat /etc/os-release`), o que serve sites (`which nginx caddy apache2`), se tenho `sudo`, e as pastas de site que existem. Me conte em 2 linhas e proponha a pasta do app (ex.: `/var/www/<nome>`). **Não mexa em site que já existe lá.**
3. **Servir o app.** Se já tem nginx ou Apache servindo, acrescente um site novo para o domínio, apontando para a pasta, com volta para o `index.html` em qualquer endereço (app de uma página só). Se não tem nada e eu tenho `sudo`, instale o **Caddy** (HTTPS sozinho com o domínio) com `try_files {path} /index.html`. Antes de cada comando com `sudo`, diga o que ele faz em uma linha. Sem `sudo` (hospedagem compartilhada): use a pasta pública que a hospedagem indica.
4. **Os scripts.** `publicar:prod` vira: testes, `build:prod`, `firebase-tools deploy -P prod --only firestore:rules,auth` e a cópia do `dist` para a pasta do servidor (`scp -r dist/. <usuario>@<servidor>:<pasta>`, com `-i ~/.ssh/aifa` se a chave for essa). Anote servidor, usuário e pasta no `CLAUDE.md` (seção "Ambientes"), nunca senha.
5. **Login com Google no seu domínio.** O Firebase só aceita o login com Google nos domínios autorizados: me guie pela busca do console ("Authentication" > Configurações > Domínios autorizados) para acrescentar o meu domínio.
6. **No ar.** `npm run publicar:prod` e o mesmo roteiro de teste do passo 6, no meu domínio.
