import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

function keysOf(segment: string): Set<string> {
  return new Set([...segment.matchAll(/"([a-z_]+)":/g)].map((m) => m[1]));
}
test("page has EN/PT/ES selector and saved preference", () => {
  for (const want of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1537-lang"])
    assert.ok(PAGE.includes(want), want);
});
test("i18n dictionaries have the same keys", () => {
  const [beforePt, afterPt] = PAGE.split('"pt": {');
  const [ptSeg, esSeg] = afterPt.split('"es": {');
  const en = keysOf(beforePt), pt = keysOf(ptSeg), es = keysOf(esSeg);
  for (const k of en) {
    if (["en", "pt", "es"].includes(k)) continue;
    assert.ok(pt.has(k), "pt missing " + k);
    assert.ok(es.has(k), "es missing " + k);
  }
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(text.includes(link), f + " missing " + link);
  }
});
