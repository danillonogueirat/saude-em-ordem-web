// Executa migrations/*.teste.sql e avalia os vereditos.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { conectar } from "./_banco";

export const CASO_CONTROLE = "CONTROLE_DEVE_FALHAR";

type Linha = { caso: string; veredito: string; detalhe: string };

// ignorarControle = true: o controle deixa de ser excecao e conta como falha normal.
export async function rodarTestes(opcoes: { ignorarControle: boolean }): Promise<number> {
  const pasta = path.resolve(process.cwd(), "migrations");
  const arquivos = (await readdir(pasta)).filter((f) => f.endsWith(".teste.sql")).sort();
  if (arquivos.length === 0) {
    console.error("nenhum arquivo .teste.sql encontrado");
    return 1;
  }

  let reprovou = false;
  const banco = await conectar();
  try {
    for (const arquivo of arquivos) {
      const sql = await readFile(path.join(pasta, arquivo), "utf8");
      const { rows } = await banco.query<Linha>(sql);
      console.log(`\n== ${arquivo}`);
      console.table(rows.map((r) => ({ caso: r.caso, veredito: r.veredito, detalhe: r.detalhe })));

      const controle = rows.filter((r) => r.caso === CASO_CONTROLE);
      if (rows.length === 0 || rows[rows.length - 1].caso !== CASO_CONTROLE || controle.length !== 1) {
        console.error(`  ${arquivo}: a ultima linha deve ser o unico caso ${CASO_CONTROLE}`);
        reprovou = true;
      }
      for (const r of rows) {
        const esperado = r.caso === CASO_CONTROLE && !opcoes.ignorarControle ? "FALHA" : "OK";
        if (r.veredito !== esperado) {
          console.error(`  reprovado: ${r.caso} (veredito ${r.veredito}, esperado ${esperado})`);
          reprovou = true;
        }
      }
    }
  } finally {
    await banco.end();
  }
  console.log(reprovou ? "\nRESULTADO: FALHA" : "\nRESULTADO: OK");
  return reprovou ? 1 : 0;
}
