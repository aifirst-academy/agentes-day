# Projeto do AI First Day

<!-- O /aifa:comecar escreve acima desta linha: o que é o projeto do aluno e a REGRA DE OURO dele. -->

Esta pasta começa **vazia**: só tem o `.claude/` (os comandos `/aifa:` e as travas). Todo o app é construído aqui, ao vivo, por alguém que nunca programou, em 3 noites, pedindo com as próprias palavras e seguindo o loop do `/aifa:implementar`. Fale em português simples, sem jargão. Explique o que mudou NA TELA, não no código.

## Stack (decidida: não pergunte)

Vite + React (JavaScript, sem TypeScript), ícones `lucide-react`, fonte Inter. Login e dados no Firebase (Authentication com e-mail e senha, e Google; Cloud Firestore), publicado no Firebase Hosting. Começa no plano gratuito Spark; se o Firebase pedir o plano Blaze (pede cartão), pode subir: o uso deste app fica dentro da cota gratuita e o custo é zero, com um alerta de orçamento de R$ 5 (o `/aifa:last-day` e o `/aifa:ambiente dev` guiam). **Sem Cloud Functions**, mesmo no Blaze.

**O Firebase só é ligado na sexta, pelo `/aifa:last-day`**, que põe o app no ar em **prod** (veja "Ambientes"). Até lá, o app roda em **modo local**: login e dados no navegador (localStorage), atrás da mesma camada de dados que depois fala com o Firebase. Testes: Vitest para as contas (`tests/unit`) e Playwright para a tela (`tests/e2e`), sempre no modo local.

## Ambientes

Quais ambientes este projeto tem. **Leia antes de publicar ou mexer na nuvem.** Quem acrescenta linhas é o `/aifa:last-day` (prod) e o `/aifa:ambiente dev` (dev).

| Ambiente | Onde roda | Dados | Link |
|---|---|---|---|
| local | o computador do aluno | o navegador, de teste | `/aifa:local` |

- Começa só com o **local**. O `/aifa:last-day` põe o app no ar em **prod** (clientes de verdade). O **dev** (uma cópia no ar, separada, para outras pessoas testarem antes dos clientes) só existe quando o aluno pedir, pelo `/aifa:ambiente dev`.
- Toda mudança nasce no local e segue: local → dev (se existir) → prod, pelo `/aifa:publicar`. Nunca pular um ambiente que existe.
- Quando o aluno falar em outras pessoas testarem antes dos clientes (sócio, cliente piloto, "mostrar antes de liberar"), ou quando o prod já tem clientes e a mudança mexe nos dados guardados ou em quem vê o quê, sugira em uma linha: "isso pede um dev: `/aifa:ambiente dev`". Não crie o dev sem ele pedir.

## A primeira tarefa cria o app

Se ainda não existe `package.json`, o primeiro `/aifa:implementar` monta a base junto com o que foi pedido (normalmente a tela de Clientes):

- **antes de tudo**, se ainda não tem ponto de retorno, salve um com o `.claude/` e o que já existe (`DESIGN.md`, `PLANO.md`);
- o projeto Vite + React nesta pasta, **escrito arquivo por arquivo com as ferramentas de arquivo** (`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`…) e depois `npm install`. **Nunca `npm create`, `npm init`, `create-vite` nem `--overwrite`**: eles esvaziam a pasta e apagam o `.claude/`. Dependências: `react`, `react-dom`, `lucide-react`, `firebase`; para desenvolver, `vite`, `@vitejs/plugin-react`, `vitest`, `jsdom`, `@testing-library/react`, `@playwright/test` (depois `npx playwright install chromium`; no Linux, `npx playwright install --with-deps chromium`);
- os scripts: `npm run dev` (abre o app), `npm test` (contas), `npm run test:tela` (tela, a 1440 e 430 de largura) e `npm run build`;
- `src/servicos/`: a camada de dados. As telas usam só `colecao('nome')` e `useColecao('nome', uid)` (antes do login, `uid` é `'local'`; quando o login chegar, os dados da conta passam a ficar separados por conta). Sem configuração do Firebase, ela usa o navegador; com configuração, usa o Firestore em `usuarios/{uid}/{colecao}`;
- `src/firebaseConfig.js` com os valores vazios (preenchidos no `/aifa:ligar-nuvem`);
- **sem login ainda**: o app abre direto na primeira tela. O login entra quando o aluno pedir (na aula, é o último pedido da noite 1): simulado no navegador, e-mail e senha, cada conta vendo só os seus dados;
- `src/regras.js`: as contas e decisões, só funções puras, cada uma com teste;
- `.gitignore` com `node_modules`, `dist`, `test-results`, `.firebase` e `.aifa-update`.

## O desenho e o plano

- `DESIGN.md`: as cores, a fonte, os componentes e **o link do desenho** que o aluno aprovou (o `/aifa:design` escreve). Antes de construir uma tela, abra a tela no desenho (link do claude.ai: pelas ferramentas de artifact) e implemente direto, em componentes; a tela é **100% o desenho** (mesmas peças, ordem, medidas, textos e estados; nada inventado, nada a mais), com o teste de fidelidade `tests/e2e/fiel-<tela>.spec.js` provando isso (o `/aifa:implementar` diz como). **Duas visões de verdade**: computador com barra lateral fixa e conteúdo em várias colunas; celular com navegação embaixo e cartões empilhados. Nunca a coluna do celular centralizada no computador. Sem `DESIGN.md`, faça um visual limpo e avise o aluno.
- `PLANO.md`: as decisões do planejamento, o modelo de dados e as tarefas em ordem. O `/aifa:planejar` escreve. Pedido "implementa a tarefa N" = a tarefa N do PLANO, nada além.

## Ideia nova no meio do caminho

Quando eu trouxer uma ideia que não está no `PLANO.md` (no meio da conversa, sem comando, ou dentro de um `/aifa:implementar`), não saia construindo: **planeje antes, como manda o `/aifa:planejar` no modo "ideia nova"** (`.claude/commands/aifa/planejar.md`). Ele decide com você se a ideia é:
- **tela nova**: entra no plano como tarefa nova e precisa de desenho (`/aifa:design`);
- **mudança numa tela que existe**: atualiza a tarefa no plano e, se muda a cara da tela, o desenho;
- **só código** (uma regra, um campo, um botão, uma conta): atualiza o plano e segue direto para o `/aifa:implementar`.
O que é só ajuste de visual de algo pronto vai para o `/aifa:repaginar`; o que quebrou vai para o `/aifa:quebrou`. Nenhum dos dois é ideia nova. Outras pessoas testarem antes dos clientes é **ambiente**, não ideia nova: `/aifa:ambiente dev`.

## Componentes (React)

O app é feito de peças pequenas que se repetem, como no desenho:
- `src/componentes/`: as peças de interface reutilizáveis que o desenho repete (Botao, Cartao, Campo, Etiqueta, Menu, EstadoVazio, Confirmar...). Cada uma num arquivo, nome em PascalCase, recebe tudo por props e não busca dados.
- `src/telas/`: uma tela por arquivo, que só **monta** componentes e liga os dados pelos hooks (`useColecao` e os de `src/hooks/`). Pedaço de tela que cresce ou se repete vira componente.
- `src/regras.js`: contas e decisões (funções puras, com teste). Nada de conta ou regra de negócio dentro do JSX.
- `src/hooks/`: os hooks próprios (`useAlgumaCoisa`), um por arquivo. A lógica de estado de uma tela (filtro, busca, formulário, semana atual, carregar e salvar) sai da tela e vira hook: `useFiltroClientes`, `useFormCliente`, `useSemana`. A tela chama o hook e recebe pronto o que mostra e as ações (`const { lista, busca, setBusca } = useFiltroClientes(clientes)`). O hook usa `useColecao` e as funções de `src/regras.js`, sem JSX. Mais de 3 `useState`/`useEffect` numa tela, ou a mesma lógica em duas telas, é sinal de hook. **Todo hook tem teste** em `tests/unit/hooks/`, com `renderHook` e `act` do `@testing-library/react` no Vitest: chama o hook com dados fixos, dispara as ações e confere o que ele devolve, sem abrir a tela nem o navegador. É isso que deixa o app profissional e fácil de testar: a tela fica só desenho, e a lógica fica num lugar testado.
- Cores, fonte e espaçamentos do `DESIGN.md` viram variáveis CSS num lugar só (`src/estilo.css`, `:root`); componentes usam as variáveis, nunca a cor escrita na mão. Sem `style={{...}}`, salvo valor que muda em tempo de execução.
- Boas práticas: componente de função com hooks (os do React e os de `src/hooks/`); estado no menor lugar que precisa dele (sem copiar em dois lugares o que dá para calcular); `key` estável nas listas (o id, nunca o índice); efeito só para falar com fora (dados, navegador); formulário controlado; acessível (botão é `<button>`, campo tem `<label>`, ícone sozinho tem `aria-label`). Arquivo passando de ~150 linhas é sinal para dividir.
- Antes de criar uma peça, veja se ela já existe em `src/componentes/`: reutilize, não duplique.
- Nunca deixe texto de exemplo na tela ("[Sua Agência]", "Lorem"): o nome do app e do negócio vêm do `DESIGN.md` e do `CONTEXT.md`.

## Como se constrói

Toda tarefa de construção segue o loop do `/aifa:implementar` (`.claude/commands/aifa/implementar.md`), mesmo quando o pedido vem sem o comando ("implementa a tarefa 2"): leia esse arquivo e siga: entender, combinar o pronto, testar antes, construir, conferir, salvar, resumir. Os critérios do aluno ficam no `CRITERIOS.md`.

## Modelo de dados

Decidido no planejamento e escrito no `PLANO.md`. Use exatamente os nomes de lá. Datas são texto `"AAAA-MM-DD"`. Valores em dinheiro são CENTAVOS (número inteiro). Na nuvem, tudo fica em `usuarios/{uid}/{colecao}`, e o `firestore.rules` só deixa cada conta ler e gravar o que é dela.

## Regras

1. Português do Brasil em tudo: telas, mensagens, nomes dos testes e respostas.
2. Não apagar dados. Nunca limpe o localStorage, nunca apague coleções, `CRITERIOS.md`, `PLANO.md` ou `src/firebaseConfig.js`. Apagar na tela pede confirmação. Nada de `firebase logout`, `rm -rf` ou `git reset --hard`.
3. Depois de mudar uma regra ou uma conta (`src/regras.js`), rode `npm test` e mostre o que passou.
4. Para criar ou mudar arquivo do app, use sempre as ferramentas de criar e editar arquivo (um arquivo por vez). Nunca grave arquivo pelo terminal (cat, echo, heredoc, sed, python ou script). A exceção é o `npm install`. Nunca `npm create`, `npm init` ou `--overwrite`: apagam a pasta.
5. Quem liga o app para o aluno ver é o `/aifa:local` (servidor em segundo plano, abre o navegador). Fora dele, não rode `npm run dev`. Para conferir a tela, rode o teste de tela. Se a tela do aluno não mudar, diga: "aperte F5; se continuar igual, rode `/aifa:local`".
6. Pedido pequeno, mudança pequena. Não reescreva o que funciona e não acrescente o que não foi pedido.
7. **Git só desta pasta.** Antes de qualquer `git commit`, confira com `git rev-parse --show-toplevel`: se a resposta não for esta pasta, NÃO faça commit lá; rode `git init` aqui dentro primeiro. Nunca `git push`.
8. Nada que custe dinheiro: sem Cloud Functions e sem API paga de WhatsApp. O plano Blaze só quando o Firebase pedir, com o uso dentro da cota gratuita (custo zero) e o alerta de orçamento de R$ 5 criado logo depois. WhatsApp é sempre um link `wa.me` com a mensagem pronta.
9. Termine em até 4 linhas: o que mudou e como conferir na tela. No comando `/aifa:implementar`, o fim é o bloco de resumo dela.
10. **A segurança (git) trabalha calada até a sexta.** Salve os pontos de retorno sempre, como o loop manda, mas sem explicar git, commit ou ponto de retorno ao aluno: no resumo, só "Salvo: sim". O assunto é apresentado na sexta. Se ele perguntar antes, responda em uma frase ("eu guardo uma cópia de cada passo que funcionou, para a gente poder voltar") e siga.
11. **Tela com desenho se constrói lendo o arquivo da tela no desenho** (a receita está no passo 4 do `/aifa:implementar`). Nunca construa uma tela de cabeça ou só pelo texto do `DESIGN.md`. Nunca diga "não consegui" sem ter tentado o que a mensagem sugeriu, e conte sempre o que de fato aconteceu (o que tentou e o que voltou): no resumo, `Desenho: NÃO conferido` nunca vem com `PRONTO`.
