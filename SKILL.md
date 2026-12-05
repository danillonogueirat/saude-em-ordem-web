# SKILL.md — método das rodadas

## Papéis

- **Dono (Danillo):** decide, testa, aprova.
- **Arquiteto (Claude, chat):** escreve os prompts e valida os retornos. Não edita código.
- **Agente (Claude Code, neste repositório):** executa o prompt, prova, documenta, commita e faz push quando tudo está verde.

## Ciclo

1. O arquiteto grava o prompt em `OneDrive\Aplicativo Saude em Ordem\prompts\AAAA-MM-DD_web-<assunto>.md`.
2. O dono diz ao agente: `execute o prompt <caminho completo do .md>`.
3. O agente:
   1. confere cada item de **"O que eu afirmo"**; se divergir, **não obedece** e explica no retorno;
   2. executa o "O que fazer" numerado, respeitando as Regras;
   3. roda a verificação completa (typecheck, lint, test, migrate, test:migrations, test:control, build);
   4. tudo verde → commit nominal + push na `main` (se o prompt autorizar); qualquer falha → não commita nem faz push;
   5. grava o retorno em `OneDrive\Aplicativo Saude em Ordem\retornos\` com **o mesmo nome** do prompt.
4. O arquiteto valida começando por "o que não bateu". Prompt corrigido ganha nome novo.

## Formato do retorno (sempre nesta ordem)

1. O que não bateu (afirmações e pedidos).
2. O que foi feito, arquivo por arquivo.
3. Como provou (saídas dos comandos).
4. O que assumiu.
5. O que ficou para depois.
6. Ordem de publicação.
7. Commit (hash), saída do push e o que o dono deve conferir.

## Migrations

- Nome: `NNNN_<assunto>.sql` + `NNNN_<assunto>.teste.sql`.
- Cabeçalho obrigatório (comentário ASCII): número, assunto, data, autor, `Idempotente: sim`, o que cria/altera.
- Idempotente: `create ... if not exists`, `create or replace function`, `drop policy if exists` antes de `create policy`.
- RLS ligada em **toda** tabela.
- Teste: uma consulta que devolve `(caso, veredito, detalhe)` com `OK`/`FALHA`; a **última linha** é `CONTROLE_DEVE_FALHAR`, que devolve `FALHA` de propósito.
- `npm run migrate` aplica; `npm run test:migrations` confere; `npm run test:control` prova que o teste é capaz de reprovar.
