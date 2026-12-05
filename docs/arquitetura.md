# Arquitetura — painel web

Criado em 2026-12-05 (rodada de fundação).

## Visão geral

```
Navegador ──> Next.js 16 (Vercel, gru1) ──> Supabase (sa-east-1)
                 │  RSC + rotas de servidor        PostgreSQL (RLS)
                 │  cliente anon no navegador      Auth (um login por pessoa)
                 └─ service role só no servidor    Storage (áudio, fotos, anexos)
App Android ──────────────────────────────────────> mesmo Supabase
```

## Camadas

- **Rotas (`src/app/`)**: App Router, componentes de servidor por padrão. `cacheComponents` e `partialPrefetching` ligados (padrão do Next 16.5).
- **Providers (`src/providers/`)**: `ProvedorTema` (registro do Emotion para RSC via `AppRouterCacheProvider`, `ThemeProvider`, `CssBaseline`) e `ProvedorQuery` (TanStack Query).
- **Tema (`src/tema/`)**: tema MUI base.
- **Supabase (`src/lib/supabase/`)**: `cliente.ts` (anon, navegador, sujeito a RLS) e `servidor.ts` (service role, `server-only`).
- **Versão (`src/versao.ts`)**: CalVer `AAAA.MM.N`.
- **PWA**: `public/manifest.webmanifest` referenciado em `layout.tsx` via `metadata.manifest`.

## Dados e acesso

- Modelo conta → pessoas → logins (D7). Cada `pessoa` pode ter `auth_user_id` (Supabase Auth).
- RLS em toda tabela; as funções `conta_do_usuario()` e `usuario_e_gestor()` (security definer) resolvem o vínculo do usuário logado sem recursão de policy.
- Esquema só por migration (`migrations/`, `npm run migrate`).

## Acesso ao painel (próxima rodada)

Login ainda não existe. Previsto: jose (JWT assinado), bcryptjs e middleware do Next.
