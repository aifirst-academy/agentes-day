---
description: Põe a versão nova do app no ar - no prod, ou primeiro no dev se você tiver um
argument-hint: "(nada) | dev | prod"
---
Quero publicar. O que eu disse: $ARGUMENTS

1. **Quais ambientes eu tenho**: leia a seção "## Ambientes" do `CLAUDE.md` e confira na pasta (`.env.prod`, `.env.dev`, os apelidos do `.firebaserc`, os scripts `publicar:*`). Sem `.env.prod`, pare e diga: "o app ainda não está no ar: rode `/aifa:last-day`".
2. **Para onde**:
   - **tenho dev**: se eu não disse, é **dev**. Para **prod**, pergunte se o dev já passou no roteiro de conferência; sem isso, não publique em produção (**local → dev → prod, nunca pular**);
   - **não tenho dev**: é **prod**. Se eu pedi dev, diga que ele ainda não existe e que o `/aifa:ambiente dev` cria.
3. **Merece um dev?** Só sem dev, e só se o prod já tem clientes usando e a mudança mexe nos dados guardados (campo renomeado, coleção nova, conta que muda valores antigos) ou nas regras de quem vê o quê: avise em uma linha, "essa mudança mexe nos dados de quem já usa: um dev deixa testar antes (`/aifa:ambiente dev`)", e pergunte se publico assim mesmo (recomendado: criar o dev). Mudança só de tela: publique sem perguntar.
4. Confira que há um ponto de retorno salvo com tudo (`git status` limpo). Se não, salve um.
5. Rode `npm run publicar:dev` ou `npm run publicar:prod`. Testes vermelhos: pare e me mostre o que falhou.
6. Erro: explique em português o que aconteceu e o próximo passo. Não tente outro caminho de publicação.
7. Deu certo: o link e o roteiro (abrir no celular, criar conta, cadastrar algo, sair, entrar com outra conta e ver que está vazio). No dev, termine com: "passou? `/aifa:publicar prod`".
