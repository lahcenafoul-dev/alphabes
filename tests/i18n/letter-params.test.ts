import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "fs";
import { englishLetterParams } from "@/app/[locale]/alphabet/[letter]/letter-en";
import { frenchLetterParams } from "@/lib/letters-fr";
import { spanishLetterParams } from "@/lib/letters-es";
import { portugueseLetterParams } from "@/lib/letters-pt";
import { ACCENTS_SLUG } from "@/lib/letters-fr";

// On a case-insensitive disk (Windows) "/fr/alphabet/A" and "/fr/alphabet/a"
// are one file: the build kept one of each pair at random and 23 French
// letter pages 404ed on Cloudflare (2026-12-09). Every generated letter param
// must be lowercase, and no two may differ only by case.
function expectSafe(name: string, params: string[]) {
  expect(params.length, name).toBeGreaterThan(0);
  for (const p of params) expect(p, `${name}: ${p}`).toBe(p.toLowerCase());
  const lower = params.map((p) => p.toLowerCase());
  expect(new Set(lower).size, `${name}: params that differ only by case`).toBe(lower.length);
}

describe("letter params are lowercase and unique ignoring case", () => {
  it.each([
    ["en", englishLetterParams()],
    ["fr", [...frenchLetterParams(), ACCENTS_SLUG]],
    ["es", spanishLetterParams()],
    ["pt", portugueseLetterParams()],
  ] as const)("%s", (name, params) => expectSafe(name, [...params]));

  it("still lists every French letter page", () => {
    const fr = frenchLetterParams();
    for (const l of "abcdefghijklmnopqrstuvwxyz") expect(fr, l).toContain(l);
    for (const s of ["e-accent-aigu", "e-accent-grave", "e-accent-circonflexe", "c-cedille"]) expect(fr, s).toContain(s);
  });

  it("letter routes build their params only from these lists (no case variants added)", () => {
    for (const file of ["app/[locale]/alphabet/[letter]/page.tsx", "app/[locale]/alphabet/[letter]/worksheet/page.tsx"]) {
      const src = readFileSync(file, "utf8");
      const gsp = src.slice(src.indexOf("export function generateStaticParams"));
      expect(gsp.slice(0, gsp.indexOf("\n}")), file).not.toMatch(/toUpperCase|\.upper\b/);
    }
  });
});

// After `npm run build`: no prerendered letter route may differ from another only by case.
const MANIFEST = ".next/prerender-manifest.json";
describe.skipIf(!existsSync(MANIFEST))("built letter routes", () => {
  it("prerenders letter pages in lowercase only", () => {
    const routes = Object.keys(JSON.parse(readFileSync(MANIFEST, "utf8")).routes as Record<string, unknown>);
    const letterRoutes = routes.filter((r) => /^\/\w\w\/alphabet\//.test(r));
    expect(letterRoutes.length).toBeGreaterThan(100);
    expect(letterRoutes.filter((r) => r !== r.toLowerCase())).toEqual([]);
    const lower = routes.map((r) => r.toLowerCase());
    expect(new Set(lower).size, "routes that differ only by case").toBe(routes.length);
  });
});
