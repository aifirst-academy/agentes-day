---
description: Põe o app no ar - primeiro no dev, depois em produção
argument-hint: "dev | prod"
---
Quero publicar no ambiente: $ARGUMENTS (se eu não disse, pergunte; recomende **dev**).

1. Confira que existem `.env.dev`/`.env.prod`, `firebase.json` e `.firebaserc` com os apelidos `dev` e `prod`. Se faltar, pare e me diga para rodar `/aifa:last-day`.
2. Se for **prod**: pergunte se o dev já passou no roteiro de conferência. Sem isso, não publique em produção.
3. Confira que há um ponto de retorno salvo com tudo (`git status` limpo). Se não, salve um.
4. Rode `npm run publicar:dev` ou `npm run publicar:prod`. Testes vermelhos: pare e me mostre o que falhou.
5. Erro: explique em português o que aconteceu e o próximo passo. Não tente outro caminho de publicação.
6. Deu certo: o link e o roteiro (abrir no celular, criar conta, cadastrar algo, sair, entrar com outra conta e ver que está vazio).
