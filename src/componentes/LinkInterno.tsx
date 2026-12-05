"use client";

import Link from "next/link";
import { Link as MuiLink } from "@mui/material";
import type { ReactNode } from "react";

// Link do MUI com navegacao do Next (component={Link} so pode ser passado no cliente).
export function LinkInterno({ href, children }: { href: string; children: ReactNode }) {
  return (
    <MuiLink component={Link} href={href}>
      {children}
    </MuiLink>
  );
}
