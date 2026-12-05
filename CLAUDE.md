# CLAUDE.md — Saúde em Ordem (painel web)

Lido pelo agente (Claude Code) em toda sessão neste repositório. Texto vencido se **risca com data**, nunca se apaga.

Instruções do Next.js para agentes: ver `AGENTS.md` (gerado pelo Next 16; ler os guias em `node_modules/next/dist/docs/` antes de usar API nova).

## Regras invioláveis

| Nº | Regra | Desde | Por quê |
|---|---|---|---|
| R1 | Senhas, tokens e URLs de conexão **nunca** no chat, no retorno ou em arquivo versionado. Conferência só pelo **nome** da variável. Não ler, imprimir nem copiar `.env.local`. | 2026-12-05 | Repositório e retornos circulam; segredo vazado exige troca de chave em todos os ambientes. |
| R2 | Dado real de pessoas (nomes, saúde) nunca em arquivo versionado nem no retorno. Não inserir linhas de exemplo com dado real. | 2026-12-05 | Dado de saúde é sensível (LGPD) e o histórico do Git é permanente. |
| R3 | Git: `git fetch` antes; `git add` **nominal** (nunca `-A`, `.` ou `-u`); nunca `push --force`, `reset --hard` ou `rm -rf`. | 2026-12-05 | Evita versionar arquivo indevido (ex.: `.env.local`) e perder trabalho. |
| R4 | Arquivos em UTF-8 sem BOM, fim de linha LF (`.editorconfig`, `.gitattributes`). Comentários de código e SQL em ASCII. Textos de tela podem ter acento. Conferir mojibake nos `.md`. | 2026-12-05 | Windows + PowerShell estragam acento e fim de linha com facilidade. |
| R5 | Nada de Tailwind, CSS utilitário, Jest ou Vitest. Estilo com MUI + Emotion; testes com `node:test` via `tsx`. | 2026-12-05 | Mesma stack dos projetos irmãos (Finanças em Ordem, Carro em Ordem). |
| R6 | Mudança de esquema **só por migration** em `migrations/`. Nunca pela interface do Supabase. | 2026-12-05 | Banco reproduzível e auditável; a interface não deixa rastro. |
| R7 | Documentação muda na mesma rodada do código. | 2026-12-05 | Documento atrasado engana a próxima rodada. |
| R8 | `src/lib/supabase/servidor.ts` (service role) só em código de servidor; protegido por `server-only`. | 2026-12-05 | A service role ignora RLS; no navegador seria acesso total ao banco. |

## Mapa das pastas

```
src/
  app/            rotas (App Router): / e /sobre
  componentes/    componentes reutilizáveis (cliente)
  lib/supabase/   cliente.ts (anon, navegador) e servidor.ts (service role, só servidor)
  providers/      ProvedorTema (Emotion RSC + MUI) e ProvedorQuery (TanStack Query)
  tema/           tema MUI
  versao.ts       VERSAO em CalVer (AAAA.MM.N)
migrations/       NNNN_assunto.sql + NNNN_assunto.teste.sql
scripts/          migrar.ts, testar-migracoes.ts, testar-controle.ts (tsx + pg)
docs/             arquitetura, dicionário de dados, decisões, plano
public/           manifest.webmanifest, ícones
local/            fora do Git (rascunhos, dado real)
```

## Comandos de verificação

```
npm run typecheck        # tsc --noEmit
npm run lint             # eslint .
npm test                 # node:test em src/**/*.test.ts
npm run test:migrations  # todos OK + CONTROLE_DEVE_FALHAR = FALHA
npm run test:control     # prova que o teste reprova
npm run build
```

## Migrations

- **Só este repositório** tem migrations (o app mobile não tem).
- Aplicar com `npm run migrate` (lê `SUPABASE_DB_URL` do `.env.local`; nunca imprime a URL).
- Convenção, cabeçalho e teste: ver `SKILL.md` e `docs/dicionario_de_dados.md`.
