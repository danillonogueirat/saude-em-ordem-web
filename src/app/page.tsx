import { Container, Stack, Typography } from "@mui/material";
import { LinkInterno } from "@/componentes/LinkInterno";
import { NOME_SISTEMA } from "@/versao";

export default function PaginaInicial() {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Stack spacing={2}>
        <Typography variant="h3" component="h1">
          {NOME_SISTEMA}
        </Typography>
        <Typography color="text.secondary">Painel em construção.</Typography>
        <LinkInterno href="/sobre">
          Sobre
        </LinkInterno>
      </Stack>
    </Container>
  );
}
