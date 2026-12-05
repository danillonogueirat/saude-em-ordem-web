// Prova que os testes sao capazes de reprovar: sem a excecao do controle,
// o resultado TEM que ser falha (codigo 1). Se passar, e erro.
import { erroSeguro } from "./_banco";
import { rodarTestes } from "./_testes";

async function principal(): Promise<number> {
  console.log("Rodando testes SEM a excecao do controle (esperado: FALHA)...");
  const codigo = await rodarTestes({ ignorarControle: true });
  if (codigo === 1) {
    console.log("\nCONTROLE OK: o teste reprovou como esperado.");
    return 0;
  }
  console.error("\nCONTROLE FALHOU: o teste passou mesmo com o controle valendo. O teste nao reprova.");
  return 1;
}

principal()
  .then((codigo) => process.exit(codigo))
  .catch((e) => {
    console.error(`ERRO: ${erroSeguro(e)}`);
    process.exit(1);
  });
