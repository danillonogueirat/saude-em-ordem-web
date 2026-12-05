import type { Metadata } from "next";
import { Container, Stack, Typography } from "@mui/material";
import { LinkInterno } from "@/componentes/LinkInterno";
import { NOME_SISTEMA, VERSAO } from "@/versao";

export const metadata: Metadata = { title: `Sobre — ${NOME_SISTEMA}` };

export default function PaginaSobre() {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Stack spacing={2}>
        <Typography variant="h4" component="h1">
          {NOME_SISTEMA}
        </Typography>
        <Typography>
          Versão <strong>{VERSAO}</strong>
        </Typography>
        <LinkInterno href="/">
          Voltar ao início
        </LinkInterno>
      </Stack>
    </Container>
  );
}
