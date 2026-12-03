# Agentes do AI First Day

Os comandos /aifa: e as travas que o Claude Code usa para construir um sistema do zero com quem nunca programou. Não tem nenhum código de app aqui: o app nasce na sua pasta, ao vivo, pedido por pedido.

## Instalar (pedindo ao próprio Claude)

1. Crie uma pasta vazia para o seu projeto (ex.: `meu-crm`) e abra o terminal dentro dela.
2. Rode `claude` e responda **Yes, proceed**.
3. Cole este pedido:

```
Instale os agentes do AI First Day nesta pasta: baixe https://github.com/aifirst-academy/agentes-day e copie a pasta .claude dele para cá, sem apagar nada que já exista aqui. Depois me diga para sair (/exit) e abrir o claude de novo.
```

4. Ele vai pedir licença para gravar na pasta `.claude`: responda **Yes**.
5. Saia (`/exit`), abra `claude` de novo e rode `/aifa:setup`.

### Instalar à mão

```bash
git clone --depth 1 https://github.com/aifirst-academy/agentes-day /tmp/agentes-day
cp -R /tmp/agentes-day/.claude .
```

## A ordem

| Passo | Comando |
|---|---|
| Preparar o computador: confere e instala o que faltar (Node, Git) | `/aifa:setup` |
| Preparar o projeto: o que é e a regra de ouro | `/aifa:comecar` |
| Planejar com o seu negócio | `/aifa:planejar <o que você quer>` |
| Desenho: monta o pedido para o Design do Claude e depois traz o desenho aprovado | `/aifa:design` (logo depois do planejar), depois `/aifa:design <link do desenho>` |
| Construir, uma tarefa por vez | `/aifa:implementar <o que você quer>` |
| Abrir o app no computador e no celular | `/aifa:local` |
| Atualizar os agentes para a versão mais nova (sem perder o que é seu) | `/aifa:update` |
| Voltar a um ponto que funcionava | `/aifa:reiniciar` |
| Algo quebrou | `/aifa:quebrou <o que aconteceu>` |
| A tela não mudou | `/aifa:nao-mudou` |
| Critérios e testes | `/aifa:criterios`, `/aifa:testes` |
| Último dia: ligar o local na nuvem, com dev e produção, e pôr no ar | `/aifa:last-day` |
| Publicar de novo depois (sempre dev antes de produção) | `/aifa:publicar dev`, `/aifa:publicar prod` |

## O loop do /aifa:implementar

Entender → combinar o pronto → testar antes → construir → conferir → salvar → resumir. Toda tarefa termina com um resumo: **PRONTO**, **PAROU NO MEIO** ou **PRECISA DE VOCÊ**.

## As travas

O Claude não apaga dados, não manda o código para fora (`git push`), não cria projeto por cima da pasta e não publica sem ponto de retorno e sem o teste que prova que uma conta não vê os dados da outra.

---
AI First Academy · AI First Day
