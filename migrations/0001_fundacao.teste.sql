-- =============================================================================
-- Teste     : 0001_fundacao
-- Data      : 2026-12-05
-- Autor     : Claude Code (agente), rodada web-fundacao
-- Idempotente: sim (somente leitura)
-- Confere   : tabelas, RLS, policies, funcoes, ausencia de grant para anon.
-- Saida     : (caso, veredito, detalhe); veredito OK ou FALHA.
--             A ultima linha (CONTROLE_DEVE_FALHAR) devolve FALHA de proposito.
-- =============================================================================
with
tabelas(nome) as (values ('_migracoes'), ('conta'), ('pessoa')),
policies(tabela, nome, cmd) as (
  values ('conta',  'conta_select',  'SELECT'),
         ('pessoa', 'pessoa_select', 'SELECT'),
         ('pessoa', 'pessoa_insert', 'INSERT'),
         ('pessoa', 'pessoa_update', 'UPDATE'),
         ('pessoa', 'pessoa_delete', 'DELETE')
),
funcoes(nome) as (values ('conta_do_usuario'), ('usuario_e_gestor')),
casos(ordem, caso, veredito, detalhe) as (
  -- 1. tabelas existem
  select 1, 'tabela_existe:' || t.nome,
         case when c.oid is not null then 'OK' else 'FALHA' end,
         coalesce('public.' || c.relname, 'nao encontrada')
    from tabelas t
    left join pg_class c
      on c.relname = t.nome and c.relkind = 'r'
     and c.relnamespace = 'public'::regnamespace
  union all
  -- 2. RLS ligada
  select 2, 'rls_ligada:' || t.nome,
         case when c.relrowsecurity then 'OK' else 'FALHA' end,
         'relrowsecurity=' || coalesce(c.relrowsecurity::text, 'n/a')
    from tabelas t
    left join pg_class c
      on c.relname = t.nome and c.relkind = 'r'
     and c.relnamespace = 'public'::regnamespace
  union all
  -- 3. policies existem com o comando certo
  select 3, 'policy_existe:' || p.nome,
         case when pp.policyname is not null and pp.cmd = p.cmd then 'OK' else 'FALHA' end,
         coalesce(pp.tablename || ' ' || pp.cmd || ' ' || array_to_string(pp.roles, ','), 'nao encontrada')
    from policies p
    left join pg_policies pp
      on pp.schemaname = 'public' and pp.tablename = p.tabela and pp.policyname = p.nome
  union all
  -- 4. _migracoes sem nenhuma policy
  select 4, 'sem_policy:_migracoes',
         case when count(*) = 0 then 'OK' else 'FALHA' end,
         count(*) || ' policy(s)'
    from pg_policies where schemaname = 'public' and tablename = '_migracoes'
  union all
  -- 5. funcoes existem e sao security definer
  select 5, 'funcao_existe:' || f.nome,
         case when pr.oid is not null and pr.prosecdef then 'OK' else 'FALHA' end,
         case when pr.oid is null then 'nao encontrada'
              else 'security_definer=' || pr.prosecdef || ' volatil=' || pr.provolatile::text end
    from funcoes f
    left join pg_proc pr
      on pr.proname = f.nome and pr.pronamespace = 'public'::regnamespace
  union all
  -- 6. nenhum privilegio de tabela para anon
  select 6, 'anon_sem_grant:' || t.nome,
         case when has_table_privilege('anon', 'public.' || quote_ident(t.nome), 'SELECT,INSERT,UPDATE,DELETE')
              then 'FALHA' else 'OK' end,
         'anon tem algum privilegio=' || has_table_privilege('anon', 'public.' || quote_ident(t.nome), 'SELECT,INSERT,UPDATE,DELETE')
    from tabelas t
    where to_regclass('public.' || quote_ident(t.nome)) is not null
  union all
  -- 7. _migracoes sem acesso para authenticated
  select 7, 'authenticated_sem_grant:_migracoes',
         case when to_regclass('public._migracoes') is not null
               and not has_table_privilege('authenticated', 'public._migracoes', 'SELECT,INSERT,UPDATE,DELETE')
              then 'OK' else 'FALHA' end,
         'sem acesso pela API'
  union all
  -- 99. controle: deve falhar sempre
  select 99, 'CONTROLE_DEVE_FALHAR', 'FALHA', 'linha de controle: reprova de proposito'
)
select caso, veredito, detalhe
  from casos
 order by ordem, caso;
