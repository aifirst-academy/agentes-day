---
description: Volta o projeto para um ponto de retorno que funcionava
argument-hint: "[o que deu errado, ou o ponto para onde voltar]"
---
Quero voltar a um ponto de retorno. $ARGUMENTS

1. Rode `git status` e `git log --oneline -15` e me mostre os pontos de retorno numa lista simples: número, quando e o que ficou pronto.
2. Se há mudanças ainda não salvas, me diga quais arquivos e pergunte se jogo fora ou guardo como um ponto de retorno antes.
3. Pergunte para qual ponto voltar (recomende o último em que os testes passavam). Se eu já disse, confirme em uma linha.
4. Volte sem apagar a história: use `git revert --no-edit <ponto>..HEAD` (cria um ponto novo que desfaz os de depois). Nunca `git reset --hard` nem `git clean`.
5. Rode `npm test` e me diga o que o app tem agora e como conferir na tela.
