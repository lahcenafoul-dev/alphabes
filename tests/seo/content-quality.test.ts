import { describe, expect, it } from "vitest";
import { routing } from "@/i18n/routing";
import { storiesV2 } from "@/prisma/stories-v2";
import { STORY_SUMMARIES } from "@/prisma/stories-v2/summaries";
import { storiesFor, storyExtras } from "@/lib/stories";
import { LETTER_TEACHING_EN } from "@/lib/letter-teaching-en";
import { LETTER_TEACHING_ES, LETTER_TEACHING_FR, LETTER_TEACHING_PT } from "@/lib/letter-teaching";
import { frenchLetterParams } from "@/lib/letters-fr";
import { spanishLetterParams } from "@/lib/letters-es";
import { portugueseLetterParams } from "@/lib/letters-pt";
import { PARENT_GUIDE } from "@/lib/parent-guide";
import { ABOUT_MORE, CONTACT_MORE } from "@/lib/about-more";
import { blocksText } from "@/lib/guide-blocks";
import { isAvailable } from "@/lib/i18n/routes";
import { isThinBundle, isThinWorksheet } from "@/lib/seo/thin-pages";
import { sitemapEntries } from "@/lib/sitemap";

// content-quality branch (AdSense "low-value content", 2026-12-09).
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

describe("letter pages teach each letter", () => {
  it("has English teaching text for a to z", () => {
    for (const c of "abcdefghijklmnopqrstuvwxyz") {
      expect(LETTER_TEACHING_EN[c]?.say, c).toBeTruthy();
      expect(LETTER_TEACHING_EN[c]?.play, c).toBeTruthy();
    }
  });

  it.each([
    ["fr", LETTER_TEACHING_FR, frenchLetterParams],
    ["es", LETTER_TEACHING_ES, spanishLetterParams],
    ["pt", LETTER_TEACHING_PT, portugueseLetterParams],
  ] as const)("has %s teaching text for every single-letter page", (_l, data, params) => {
    const slugs = params().filter((s) => /^[a-z]$/.test(s));
    expect(slugs.length).toBeGreaterThanOrEqual(26);
    for (const s of slugs) {
      const t = data[s];
      expect(t, s).toBeDefined();
      for (const v of [t.say, t.write, t.play]) expect(v.length, s).toBeGreaterThan(20);
    }
  });
});

describe("story pages have a summary and an activity for parents", () => {
  it("covers every story in every language", () => {
    for (const s of storiesV2) {
      for (const l of ["EN", "FR", "ES", "PT"] as const) {
        const x = STORY_SUMMARIES[s.group]?.[l];
        expect(x, `${s.group} ${l}`).toBeDefined();
        expect(words(x.summary)).toBeGreaterThan(20);
        expect(words(x.activity)).toBeGreaterThan(15);
      }
    }
  });

  it("puts the summary in each story's extras", () => {
    for (const locale of routing.locales) {
      for (const s of storiesFor(locale)) {
        const e = storyExtras(s.translationGroup, locale)!;
        expect(e.summary, s.slug).toBeTruthy();
        expect(e.activity, s.slug).toBeTruthy();
      }
    }
  });
});

describe("parent guide, About and Contact", () => {
  it("is a page in every language with real text", () => {
    for (const locale of routing.locales) {
      expect(isAvailable(locale, "/parent-guide")).toBe(true);
      const g = PARENT_GUIDE[locale];
      expect(words(g.intro + "\n" + blocksText(g.blocks))).toBeGreaterThan(750);
      expect(g.title.length).toBeLessThanOrEqual(70);
      expect(g.description.length).toBeLessThanOrEqual(200);
      expect(words(blocksText(ABOUT_MORE[locale]))).toBeGreaterThan(120);
      expect(blocksText(CONTACT_MORE[locale])).toContain("hello@alphabes.com");
    }
  });
});

describe("thin pages are noindexed and left out of the sitemap", () => {
  it("marks single worksheets thin but keeps cursive sheets and letter packs", () => {
    expect(isThinWorksheet("en", "number-0-tracing")).toBe(true);
    expect(isThinWorksheet("en", "letter-a-cursive")).toBe(false);
    expect(isThinBundle("fr", "pack-lettre-a")).toBe(false);
  });

  it("lists the parent guide but not the thin pages in the sitemap", async () => {
    const urls = new Set((await sitemapEntries()).map((e) => e.url));
    expect(urls.has("https://alphabes.com/worksheets/number-0-tracing")).toBe(false);
    expect(urls.has("https://alphabes.com/parent-guide")).toBe(true);
    expect(urls.has("https://alphabes.com/fr/guide-parents")).toBe(true);
  });
});
