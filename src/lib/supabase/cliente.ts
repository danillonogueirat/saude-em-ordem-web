"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Cliente do navegador: usa somente a chave anon (sujeita a RLS).
let instancia: SupabaseClient | null = null;

export function supabaseNavegador(): SupabaseClient {
  if (instancia) return instancia;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL ou NEXT_PUBLIC_SUPABASE_ANON_KEY ausente.");
  }
  instancia = createClient(url, anon);
  return instancia;
}
