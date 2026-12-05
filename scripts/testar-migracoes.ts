// Passa quando todos os casos sao OK, exceto CONTROLE_DEVE_FALHAR, que tem que ser FALHA.
import { erroSeguro } from "./_banco";
import { rodarTestes } from "./_testes";

rodarTestes({ ignorarControle: false })
  .then((codigo) => process.exit(codigo))
  .catch((e) => {
    console.error(`ERRO: ${erroSeguro(e)}`);
    process.exit(1);
  });
