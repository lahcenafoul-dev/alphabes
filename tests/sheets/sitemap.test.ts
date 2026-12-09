// The listing page of each worksheet type (lib/sheets/catalog.ts) is in the
// sitemap in the four languages, with its hreflang twins. The single sheets
// are noindex and left out (lib/seo/thin-pages.ts, adsense-trim 2026-12-09).
import { describe, expect, it } from "vitest";
import { absoluteUrl } from "@/lib/i18n/routes";
import { SHEETS, SHEET_KINDS } from "@/lib/sheets/catalog";
import { SHEET_LOCALES } from "@/lib/sheets/types";

const { sitemapEntries } = await import("@/lib/sitemap");
const entries = await sitemapEntries();
const byUrl = new Map(entries.map((e) => [e.url, e]));

describe("worksheet types in the sitemap", () => {
  it("lists every listing page in every language, with hreflang", () => {
    for (const l of SHEET_LOCALES) {
      for (const kind of SHEET_KINDS) {
        const url = absoluteUrl(l, "/worksheets/[category]", { category: kind.slug[l] });
        const entry = byUrl.get(url);
        expect(entry, url).toBeDefined();
        expect(Object.keys(entry!.alternates?.languages ?? {}).sort(), url).toEqual(["en", "es", "fr", "pt", "x-default"]);
      }
    }
  });

  it("lists no single sheet", () => {
    for (const l of SHEET_LOCALES) {
      for (const sheet of SHEETS) expect(byUrl.has(absoluteUrl(l, "/worksheets/[category]", { category: sheet.slug[l] }))).toBe(false);
    }
  });
});
