import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Cliente de servidor com service role (ignora RLS).
// NUNCA importar em componente cliente: o pacote server-only quebra o build se isso acontecer.
export function supabaseServidor(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !chave) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY ausente.");
  }
  return createClient(url, chave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
