# Decisões e pendências

Copiado de `contexto.md` (OneDrive, seção 5) em 2026-12-05. Fonte da verdade: o `contexto.md` do arquiteto. Texto vencido se risca com data.

## Decisões

| Nº | Decisão | Data |
|---|---|---|
| D1 | Áudio da consulta: transcrição por serviço de fala→texto (a escolher na fundação: OpenAI Whisper/gpt-4o-transcribe ou Gemini) + resumo estruturado (orientações, remédios, exames, retorno, observações) pela API da Anthropic. Chaves só no `.env` do servidor. | 2026-12-05 |
| D2 | Processamento assíncrono: app sobe o áudio no Storage → grava job na tabela → Edge Function do Supabase (ou rota do Next em background) transcreve, resume e preenche o resultado → app/web mostram "resumo pronto". Tabela de jobs com status. | 2026-12-05 |
| D3 | Receita: foto vai direto ao modelo com visão (sem OCR separado), que devolve JSON de medicamentos. **Tela de conferência obrigatória** antes de gerar a agenda. | 2026-12-05 |
| D4 | Lembretes com notificações **locais** (expo-notifications): remédio, retorno, consulta, exame. "Insistente" = reagendar diário até marcar como feito. Push remoto só se precisar. | 2026-12-05 |
| D5 | PDF do quadro de medicação: no app, expo-print (HTML→PDF) + expo-sharing (WhatsApp); no web, página de impressão. | 2026-12-05 |
| D6 | Dois perfis de uso no app (pessoa acompanhada × gestor), layout adaptado, padrão de papéis de aparelho. | 2026-12-05 |
| D7 | Modelo conta → pessoas → logins. Cada pessoa com login no Supabase Auth, vinculada a uma conta. RLS filtra pela conta; gestor vê todas as pessoas, pessoa vê só o dela. Tudo que o app gera sincroniza; o gestor nunca precisa pegar o celular de ninguém. | 2026-12-05 |

Adiado (avaliar depois): tela de aviso/consentimento de gravação ao médico; publicação em loja; outras famílias.

## Pendências

- [ ] D1: escolher o serviço de transcrição (fica com o dono/arquiteto).
- [ ] D7 x 0001: a policy `pessoa_select` deixa **toda pessoa da conta** ver todas as pessoas da conta (como pedido no prompt de fundação). D7 diz "pessoa vê só o dela" — refinar para dados de saúde nas próximas tabelas (filtro por `pessoa_id` para perfil `acompanhada`).
- [ ] Ligar o projeto na Vercel (dono) e cadastrar as variáveis de ambiente lá.
- [ ] `npm audit`: 7 avisos moderados vindos de `uuid` antigo dentro de `exceljs@4` (sem correção sem quebra). Reavaliar quando o exceljs atualizar.
