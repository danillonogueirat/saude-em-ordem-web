# Saúde em Ordem — painel web

Painel web para organizar a saúde da família: consultas, remédios, exames, retornos e gastos. Parte do projeto Saúde em Ordem (app Android + painel web), sobre Supabase (sa-east-1) e Vercel.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · MUI 9 + Emotion · TanStack Query 5 · Supabase · Node 22.17.0.

## Como rodar

1. Node 22.17.0 (`nvm use` lê o `.nvmrc`).
2. Copie `.env.example` para `.env.local` e preencha os valores (nunca versionar).
3. `npm install`
4. `npm run dev` e abra http://localhost:3000 (`/` e `/sobre`).

## Verificações

```
npm run typecheck
npm run lint
npm test
npm run build
```

## Migrations

As migrations do produto vivem **só neste repositório**, em `migrations/`.

```
npm run migrate          # aplica as pendentes, em ordem, cada uma em transação
npm run test:migrations  # confere esquema, RLS, policies e funções
npm run test:control     # prova que o teste reprova quando deve
```

Nunca altere o esquema pela interface do Supabase. Detalhes em `SKILL.md` e `docs/`.
