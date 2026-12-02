---
description: Transforma os critérios de aceite (CRITERIOS.md) em testes automáticos e roda
---
Leia o `CRITERIOS.md` e transforme cada critério em teste automático.

1. Os critérios que são conta ou regra viram testes **Vitest** em `tests/unit/criterios.test.js`, testando as funções de `src/regras.js`. Datas e valores fixos, nunca a data de hoje.
2. O nome de cada teste é o próprio critério, em português.
3. Um teste de tela (Playwright, modo local) do caminho mais importante do app, do começo ao fim.
4. Rode `npm test` e `npm run test:tela` e me mostre uma tabela: critério | passou ou falhou.
5. Se algum falhar, NÃO mude o app nem o teste sozinho: diga em uma frase se o problema parece estar no app ou no teste e pergunte o que eu prefiro.

Não mexa nos testes que já existem.
