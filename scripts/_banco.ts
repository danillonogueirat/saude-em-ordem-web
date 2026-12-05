// Conexao com o banco para scripts utilitarios.
// Le SUPABASE_DB_URL do .env.local. Nunca imprime a URL nem partes dela.
import { config } from "dotenv";
import path from "node:path";
import { Client } from "pg";

config({ path: path.resolve(process.cwd(), ".env.local"), quiet: true });

let segredos: string[] = [];

export function ocultar(texto: string): string {
  let saida = texto;
  for (const s of segredos) {
    if (s && s.length >= 3) saida = saida.split(s).join("***");
  }
  return saida;
}

export async function conectar(): Promise<Client> {
  const bruta = process.env.SUPABASE_DB_URL;
  if (!bruta) throw new Error("SUPABASE_DB_URL ausente no .env.local.");
  const url = new URL(bruta);
  segredos = [bruta, url.password, decodeURIComponent(url.password), url.username, url.hostname, url.host]
    .filter((s) => s.length > 0)
    .sort((a, b) => b.length - a.length);
  // sslmode da URL sobrescreveria a config de ssl; removemos e usamos TLS sem validar a CA.
  url.searchParams.delete("sslmode");
  const cliente = new Client({ connectionString: url.toString(), ssl: { rejectUnauthorized: false } });
  await cliente.connect();
  return cliente;
}

export function erroSeguro(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  return ocultar(msg);
}
