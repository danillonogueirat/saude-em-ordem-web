import { test } from "node:test";
import assert from "node:assert/strict";
import { VERSAO } from "./versao";

test("VERSAO segue o formato CalVer AAAA.MM.N", () => {
  const m = /^(\d{4})\.(\d{2})\.(\d+)$/.exec(VERSAO);
  assert.ok(m, `formato invalido: ${VERSAO}`);
  const mes = Number(m[2]);
  assert.ok(mes >= 1 && mes <= 12, `mes invalido: ${m[2]}`);
  assert.ok(Number(m[3]) >= 1, "N deve comecar em 1");
});
