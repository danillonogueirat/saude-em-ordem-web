# CONTEXTO.md — instruções permanentes (web)

Numeradas, com data. Instrução vencida se **risca com data**, nunca se apaga.

| Nº | Instrução | Data |
|---|---|---|
| I1 | Node fixo em **22.17.0** (`.nvmrc` e `engines` do `package.json`). | 2026-12-05 |
| I2 | **RLS em toda tabela.** Acesso limitado pela conta (`conta_do_usuario()`); escrita em `pessoa` só pelo gestor (`usuario_e_gestor()`). `anon` não acessa nada. | 2026-12-05 |
| I3 | O agente aplica a migration (`npm run migrate`) e testa (`test:migrations` + `test:control`) na mesma rodada em que a cria, quando o prompt autorizar. | 2026-12-05 |
| I4 | Versão CalVer `AAAA.MM.N` em `src/versao.ts` (constante `VERSAO`), visível em `/sobre`. Não usar o campo `version` do `package.json`. | 2026-12-05 |
| I5 | Dado real nunca versionado. Rascunhos e extrações vão para `local/` (fora do Git). | 2026-12-05 |
| I6 | Cliente Supabase com service role só no servidor (`src/lib/supabase/servidor.ts`, `server-only`). Navegador usa só a chave anon. | 2026-12-05 |
| I7 | Componente de servidor não passa função/componente como prop para componente cliente (ex.: `component={Link}` do MUI): usar wrapper cliente como `LinkInterno`. | 2026-12-05 |
