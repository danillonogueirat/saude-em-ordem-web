-- =============================================================================
-- Migration : 0001
-- Assunto   : fundacao
-- Data      : 2026-12-05
-- Autor     : Claude Code (agente), rodada web-fundacao
-- Idempotente: sim
-- Cria      : tabelas _migracoes, conta, pessoa; indice pessoa_conta_id_idx;
--             funcoes public.conta_do_usuario() e public.usuario_e_gestor();
--             RLS ligada em _migracoes, conta e pessoa; policies de conta e pessoa.
-- Altera    : revoga acesso de anon/authenticated a _migracoes; revoga anon de conta/pessoa.
-- =============================================================================

-- Controle de migrations (sem acesso pela API) --------------------------------
create table if not exists public._migracoes (
  numero      int primary key,
  nome        text,
  aplicada_em timestamptz default now()
);
alter table public._migracoes enable row level security;
revoke all on table public._migracoes from anon, authenticated;

-- Conta (familia) -------------------------------------------------------------
create table if not exists public.conta (
  id        uuid primary key default gen_random_uuid(),
  nome      text not null,
  criado_em timestamptz not null default now()
);

-- Pessoa ----------------------------------------------------------------------
create table if not exists public.pessoa (
  id           uuid primary key default gen_random_uuid(),
  conta_id     uuid not null references public.conta(id),
  nome         text not null,
  perfil       text not null check (perfil in ('gestor', 'acompanhada')),
  auth_user_id uuid unique null,
  nascimento   date null,
  ativo        boolean not null default true,
  criado_em    timestamptz not null default now()
);
create index if not exists pessoa_conta_id_idx on public.pessoa (conta_id);

-- Funcoes auxiliares de RLS ---------------------------------------------------
-- security definer: leem pessoa sem passar pela RLS (evita recursao nas policies).
create or replace function public.conta_do_usuario()
returns uuid
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select p.conta_id
    from public.pessoa p
   where p.auth_user_id = auth.uid()
   limit 1
$$;

create or replace function public.usuario_e_gestor()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select coalesce(
    (select p.perfil = 'gestor'
       from public.pessoa p
      where p.auth_user_id = auth.uid()
      limit 1),
    false)
$$;

revoke all on function public.conta_do_usuario() from public, anon;
revoke all on function public.usuario_e_gestor() from public, anon;
grant execute on function public.conta_do_usuario() to authenticated;
grant execute on function public.usuario_e_gestor() to authenticated;

-- RLS -------------------------------------------------------------------------
alter table public.conta  enable row level security;
alter table public.pessoa enable row level security;

revoke all on table public.conta  from anon;
revoke all on table public.pessoa from anon;

drop policy if exists conta_select on public.conta;
create policy conta_select on public.conta
  for select to authenticated
  using (id = public.conta_do_usuario());

drop policy if exists pessoa_select on public.pessoa;
create policy pessoa_select on public.pessoa
  for select to authenticated
  using (conta_id = public.conta_do_usuario());

drop policy if exists pessoa_insert on public.pessoa;
create policy pessoa_insert on public.pessoa
  for insert to authenticated
  with check (conta_id = public.conta_do_usuario() and public.usuario_e_gestor());

drop policy if exists pessoa_update on public.pessoa;
create policy pessoa_update on public.pessoa
  for update to authenticated
  using (conta_id = public.conta_do_usuario() and public.usuario_e_gestor())
  with check (conta_id = public.conta_do_usuario() and public.usuario_e_gestor());

drop policy if exists pessoa_delete on public.pessoa;
create policy pessoa_delete on public.pessoa
  for delete to authenticated
  using (conta_id = public.conta_do_usuario() and public.usuario_e_gestor());
