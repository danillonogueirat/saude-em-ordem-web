import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ProvedorTema } from "@/providers/ProvedorTema";
import { ProvedorQuery } from "@/providers/ProvedorQuery";
import { NOME_SISTEMA } from "@/versao";

export const metadata: Metadata = {
  title: NOME_SISTEMA,
  description: "Painel de saúde da família: consultas, remédios, exames, retornos e gastos.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icones/icone-192.png",
    apple: "/icones/icone-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1b7f6b",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <ProvedorTema>
          <ProvedorQuery>{children}</ProvedorQuery>
        </ProvedorTema>
      </body>
    </html>
  );
}
