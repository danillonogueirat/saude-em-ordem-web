# Dicionário de dados

Atualizado em 2026-12-05 (migration 0001).

## Tabelas

### `_migracoes` — controle de migrations (0001)

| Coluna | Tipo | Regra |
|---|---|---|
| `numero` | int | PK; número da migration |
| `nome` | text | assunto |
| `aplicada_em` | timestamptz | default `now()` |

Sem acesso pela API: sem grant para `anon`/`authenticated`; RLS ligada **sem** policy. Só `npm run migrate` escreve.

### `conta` — família (0001)

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | uuid | PK, default `gen_random_uuid()` |
| `nome` | text | not null |
| `criado_em` | timestamptz | not null, default `now()` |

### `pessoa` — membro da conta (0001)

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | uuid | PK, default `gen_random_uuid()` |
| `conta_id` | uuid | not null, FK `conta(id)`; índice `pessoa_conta_id_idx` |
| `nome` | text | not null |
| `perfil` | text | not null, `gestor` ou `acompanhada` |
| `auth_user_id` | uuid | unique, nulo (pessoa sem login) |
| `nascimento` | date | nulo |
| `ativo` | boolean | not null, default `true` |
| `criado_em` | timestamptz | not null, default `now()` |

## Funções

| Função | Retorno | Detalhe |
|---|---|---|
| `public.conta_do_usuario()` | uuid | `conta_id` da `pessoa` com `auth_user_id = auth.uid()`. `security definer`, `stable`, `search_path` fixo. Execução só para `authenticated`. |
| `public.usuario_e_gestor()` | boolean | true se a pessoa do usuário logado tem `perfil = 'gestor'`; false se não houver pessoa. Mesmas propriedades. |

## Policies (RLS)

| Tabela | Policy | Comando | Papel | Condição |
|---|---|---|---|---|
| `conta` | `conta_select` | SELECT | authenticated | `id = conta_do_usuario()` |
| `pessoa` | `pessoa_select` | SELECT | authenticated | `conta_id = conta_do_usuario()` |
| `pessoa` | `pessoa_insert` | INSERT | authenticated | `conta_id = conta_do_usuario() and usuario_e_gestor()` |
| `pessoa` | `pessoa_update` | UPDATE | authenticated | idem (using e with check) |
| `pessoa` | `pessoa_delete` | DELETE | authenticated | idem |
| `_migracoes` | — | — | — | nenhuma (bloqueio total pela API) |

`anon`: sem grant em `conta`, `pessoa` e `_migracoes`. Inserção/alteração de `conta` pela API não tem policy (só servidor com service role).
