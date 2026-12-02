---
description: Prova que outra conta não vê nem grava os seus dados, antes de publicar
---
Quero ter certeza de quem vê o quê no meu app antes de publicar.

1. Se ainda não existe `firestore.rules`, crie: cada conta lê e grava só dentro de `usuarios/{uid}/`, e todo o resto é negado. Se existe, leia.
2. Me explique em 3 linhas, em português, quem pode ler e gravar o quê. Confira que TODAS as coleções do `PLANO.md` ficam dentro de `usuarios/{uid}/`. Se alguma estiver fora, me avise antes de mudar.
3. Confira que existe um teste de tela em `tests/e2e` (modo local) onde a conta B entra e **não vê** os dados da conta A, com "outra conta não vê" no nome. Se não existir, crie e rode.
4. Termine com: o que está provado, o que não está, e se eu posso publicar.
