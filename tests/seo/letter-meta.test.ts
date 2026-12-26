// Search titles and descriptions of the Spanish and Portuguese letter pages (lib/seo/letter-meta.ts).
import { describe, expect, it } from "vitest";
import { spanishLetters } from "@/lib/letters-es";
import { portugueseLetters } from "@/lib/letters-pt";
import { letterMetaEs, letterMetaPt } from "@/lib/seo/letter-meta";
import { MAX_DESCRIPTION, MAX_TITLE, fitTitle } from "@/lib/social-metadata";

const sets = [
  ["es", spanishLetters.map(letterMetaEs), 27, /para niños/, /juegos y fichas para imprimir gratis/],
  ["pt", portugueseLetters.map(letterMetaPt), 27, /para crianças/, /jogos e atividades para imprimir grátis/],
] as const;

describe.each(sets)("letter page metadata (%s)", (_locale, metas, count, audience, offer) => {
  it("fits Google's limits and says who the page is for and what is on it", () => {
    expect(metas).toHaveLength(count);
    for (const { title, description } of metas) {
      expect(fitTitle(title).length, title).toBeLessThanOrEqual(MAX_TITLE);
      expect(description.length, description).toBeLessThanOrEqual(MAX_DESCRIPTION);
      expect(description.length, description).toBeGreaterThanOrEqual(70);
      expect(title).toMatch(audience);
      expect(description).toMatch(offer);
      expect(title + description).not.toMatch(/undefined|null|%s|[{}]/);
    }
  });

  it("is different for every letter", () => {
    expect(new Set(metas.map((m) => m.title)).size).toBe(count);
    expect(new Set(metas.map((m) => m.description)).size).toBe(count);
  });
});

it("writes Spanish 'e' before an i sound", () => {
  expect(letterMetaEs(spanishLetters.find((l) => l.slug === "i")!).description).toContain("iguana e isla");
  expect(letterMetaEs(spanishLetters.find((l) => l.slug === "h")!).description).toContain("helado y huevo");
});
