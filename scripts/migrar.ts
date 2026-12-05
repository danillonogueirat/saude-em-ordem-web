// Aplica, em ordem, as migrations de migrations/*.sql ainda nao registradas em _migracoes.
// Cada migration roda em transacao propria junto com o registro em _migracoes.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { conectar, erroSeguro } from "./_banco";

const PASTA = path.resolve(process.cwd(), "migrations");
const PADRAO = /^(\d{4})_([a-z0-9_]+)\.sql$/;

async function principal(): Promise<number> {
  const arquivos = (await readdir(PASTA))
    .filter((f) => f.endsWith(".sql") && !f.endsWith(".teste.sql"))
    .sort();

  const banco = await conectar();
  try {
    await banco.query(`create table if not exists public._migracoes (
      numero int primary key, nome text, aplicada_em timestamptz default now())`);
    const { rows } = await banco.query<{ numero: number }>("select numero from public._migracoes");
    const aplicadas = new Set(rows.map((r) => r.numero));

    for (const arquivo of arquivos) {
      const m = PADRAO.exec(arquivo);
      if (!m) {
        console.error(`nome fora da convencao NNNN_assunto.sql: ${arquivo}`);
        return 1;
      }
      const numero = Number(m[1]);
      const nome = m[2];
      if (aplicadas.has(numero)) {
        console.log(`${m[1]}  ${nome}  ja aplicada`);
        continue;
      }
      const sql = await readFile(path.join(PASTA, arquivo), "utf8");
      try {
        await banco.query("begin");
        await banco.query(sql);
        await banco.query("insert into public._migracoes (numero, nome) values ($1, $2)", [numero, nome]);
        await banco.query("commit");
        console.log(`${m[1]}  ${nome}  aplicada`);
      } catch (e) {
        await banco.query("rollback");
        console.error(`${m[1]}  ${nome}  ERRO: ${erroSeguro(e)}`);
        return 1;
      }
    }
    return 0;
  } finally {
    await banco.end();
  }
}

principal()
  .then((codigo) => process.exit(codigo))
  .catch((e) => {
    console.error(`ERRO: ${erroSeguro(e)}`);
    process.exit(1);
  });
