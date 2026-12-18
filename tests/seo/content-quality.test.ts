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
import { DUPLICATE_TYPE_HUBS, isNoindexUrl, isThinWorksheet } from "@/lib/seo/thin-pages";
import { existsSync, readFileSync } from "fs";
import { CATEGORY_GUIDES_EN } from "@/lib/category-guides-en";
import { CATEGORY_GUIDES_FR } from "@/lib/category-guides-fr";
import { CATEGORY_GUIDES_ES } from "@/lib/category-guides-es";
import { CATEGORY_GUIDES_PT } from "@/lib/category-guides-pt";
import { PHONICS_GUIDES_EN, TOPIC_GUIDES_EN } from "@/lib/topic-guides-en";
import { FICHE_CATEGORIES, fiches } from "@/lib/fiches-fr";
import { FICHA_CATEGORIES } from "@/lib/fichas-es";
import { ATIVIDADE_CATEGORIES } from "@/lib/atividades-pt";
import { worksheetCategories } from "@/lib/worksheet-categories";
import { WORKSHEET_TYPES } from "@/lib/worksheet-types";
import { staticWorksheetCategories } from "@/lib/static-worksheet-categories";
import { phonicsSkills } from "@/lib/phonics-data";
import { preschoolTopics } from "@/lib/preschool-data";
import { kindergartenTopics } from "@/lib/kindergarten-data";
import { SITE_URL, absoluteUrl, matchPath } from "@/lib/i18n/routes";
import { SHEETS, SHEET_KINDS } from "@/lib/sheets/catalog";
import { PACKS } from "@/lib/sheets/packs";
import { PUZZLES } from "@/lib/puzzles";
import { worksheets } from "@/lib/worksheets-data";
import { staticWorksheets } from "@/lib/static-worksheets-data";
import { bundles } from "@/lib/worksheet-bundles";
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
  it("marks every single worksheet thin in every language, but no hub", () => {
    expect(isThinWorksheet("en", "number-0-tracing")).toBe(true);
    expect(isThinWorksheet("en", "letter-a-cursive")).toBe(true);
    for (const s of SHEETS) for (const l of routing.locales) expect(isThinWorksheet(l, s.slug[l]), s.slug[l]).toBe(true);
    for (const k of SHEET_KINDS) for (const l of routing.locales) expect(isThinWorksheet(l, k.slug[l]), k.slug[l]).toBe(false);
    for (const w of worksheets) expect(isThinWorksheet("en", w.slug), w.slug).toBe(true);
    for (const w of staticWorksheets) expect(isThinWorksheet("en", w.slug), w.slug).toBe(true);
    for (const f of fiches) expect(isThinWorksheet("fr", f.slug), f.slug).toBe(true);
    for (const c of FICHE_CATEGORIES) expect(isThinWorksheet("fr", c.slug), c.slug).toBe(false);
    for (const c of FICHA_CATEGORIES) expect(isThinWorksheet("es", c.slug), c.slug).toBe(false);
    for (const c of ATIVIDADE_CATEGORIES) expect(isThinWorksheet("pt", c.slug), c.slug).toBe(false);
    for (const c of [...worksheetCategories.map((x) => x.slug), ...staticWorksheetCategories.map((x) => x.slug)]) expect(isThinWorksheet("en", c), c).toBe(false);
  });

  it("noindexes every single sliding puzzle and every pack page, but not their hubs", () => {
    for (const locale of routing.locales) {
      for (const p of PUZZLES) expect(isNoindexUrl(absoluteUrl(locale, "/games/sliding-puzzle/[puzzle]", { puzzle: p.slug[locale] }))).toBe(true);
      for (const p of PACKS) expect(isNoindexUrl(absoluteUrl(locale, "/worksheets/bundles/[bundleSlug]", { bundleSlug: p.slug[locale] }))).toBe(true);
      expect(isNoindexUrl(absoluteUrl(locale, "/games/sliding-puzzle"))).toBe(false);
      expect(isNoindexUrl(absoluteUrl(locale, "/worksheets/bundles"))).toBe(false);
      expect(isNoindexUrl(absoluteUrl(locale, "/games"))).toBe(false);
    }
    expect(isNoindexUrl("https://alphabes.com/fr/fiches/packs/pack-lettre-a")).toBe(true);
    expect(isNoindexUrl("https://alphabes.com/worksheets/bundles/" + bundles[0].slug)).toBe(true);
  });

  it("keeps only hubs and hand-written pages in the sitemap", async () => {
    const entries = await sitemapEntries();
    for (const e of entries) {
      const m = matchPath(e.url.slice(SITE_URL.length) || "/")!;
      expect(["/games/sliding-puzzle/[puzzle]", "/worksheets/bundles/[bundleSlug]"]).not.toContain(m.pathname);
      if (m.pathname === "/worksheets/[category]") expect(isThinWorksheet(m.locale, m.params.category), e.url).toBe(false);
    }
  });

  it("lists the parent guide but not the thin pages in the sitemap", async () => {
    const urls = new Set((await sitemapEntries()).map((e) => e.url));
    expect(urls.has("https://alphabes.com/worksheets/number-0-tracing")).toBe(false);
    expect(urls.has("https://alphabes.com/parent-guide")).toBe(true);
    expect(urls.has("https://alphabes.com/fr/guide-parents")).toBe(true);
  });
});

// Step 6 (2026-12-09): no indexable page under 200 words.
describe("hub and topic pages carry their own teaching text", () => {
  const guideWords = (blocks: Parameters<typeof blocksText>[0] | undefined) => words(blocksText(blocks ?? []));

  it("has a guide of 200+ words for every indexable English worksheet hub", () => {
    const hubs = [
      ...worksheetCategories.map((c) => c.slug),
      ...WORKSHEET_TYPES.map((t) => t.categorySlug),
      ...staticWorksheetCategories.map((c) => c.slug).filter((s) => s !== "letter-cursive"),
    ].filter((s) => !DUPLICATE_TYPE_HUBS.has(s));
    // 17 with the ASL hub (sign-language, English only).
    expect(hubs.length).toBe(17);
    for (const h of hubs) expect(guideWords(CATEGORY_GUIDES_EN[h]), h).toBeGreaterThanOrEqual(200);
  });

  it("noindexes the English type hubs that repeat a pillar hub", () => {
    for (const [dup, pillar] of DUPLICATE_TYPE_HUBS) {
      expect(isThinWorksheet("en", dup), dup).toBe(true);
      expect(isThinWorksheet("en", pillar), pillar).toBe(false);
    }
  });

  it.each([
    ["fr", FICHE_CATEGORIES, CATEGORY_GUIDES_FR],
    ["es", FICHA_CATEGORIES, CATEGORY_GUIDES_ES],
    ["pt", ATIVIDADE_CATEGORIES, CATEGORY_GUIDES_PT],
  ] as const)("has a guide of 200+ words for every %s category", (_l, categories, guides) => {
    for (const c of categories) expect(guideWords(guides[c.slug]), c.slug).toBeGreaterThanOrEqual(200);
  });

  it("has guides for the English phonics, preschool and kindergarten topics, flashcards and activities", () => {
    for (const s of phonicsSkills) expect(guideWords(PHONICS_GUIDES_EN[s.slug]), s.slug).toBeGreaterThanOrEqual(150);
    for (const t of preschoolTopics) expect(guideWords(TOPIC_GUIDES_EN[`preschool/${t.slug}`]), t.slug).toBeGreaterThanOrEqual(150);
    for (const t of kindergartenTopics) expect(guideWords(TOPIC_GUIDES_EN[`kindergarten/${t.slug}`]), t.slug).toBeGreaterThanOrEqual(150);
    expect(guideWords(TOPIC_GUIDES_EN.flashcards)).toBeGreaterThanOrEqual(150);
    expect(guideWords(TOPIC_GUIDES_EN.activities)).toBeGreaterThanOrEqual(150);
  });
});

describe("noindex rule for whole routes", () => {
  it("noindexes Pricing, Contact and the on-screen tracers, and keeps them out of the sitemap", async () => {
    for (const url of ["https://alphabes.com/pricing", "https://alphabes.com/fr/contact", "https://alphabes.com/es/abecedario/a/ficha", "https://alphabes.com/worksheets/letter-tracing"]) {
      const m = matchPath(url.slice(SITE_URL.length));
      expect(m, url).not.toBeNull();
      expect(isNoindexUrl(url), url).toBe(true);
    }
    expect(isNoindexUrl("https://alphabes.com/worksheets/tracing")).toBe(false);
    const entries = await sitemapEntries();
    expect(entries.filter((e) => isNoindexUrl(e.url)).map((e) => e.url)).toEqual([]);
  });
});

// Runs only after `npm run build`: every sitemap URL, words inside <main> of the built HTML.
const BUILT = ".next/server/app/en.html";
describe.skipIf(!existsSync(BUILT))("built pages", () => {
  it("has no indexable page under 200 words", async () => {
    const mainWords = (html: string) => {
      const m = html.match(/<main[\s\S]*?<\/main>/);
      if (!m) return 0;
      const t = m[0].replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ");
      return t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
    };
    const short: string[] = [];
    for (const e of await sitemapEntries()) {
      const m = matchPath(e.url.slice(SITE_URL.length) || "/");
      if (!m) continue;
      const internal = m.pathname.replace(/\[(\w+)\]/g, (_, k: string) => m.params[k]);
      const file = `.next/server/app/${m.locale}${internal === "/" ? "" : internal}.html`;
      if (!existsSync(file)) continue;
      const n = mainWords(readFileSync(file, "utf8"));
      if (n < 200) short.push(`${n} ${e.url}`);
    }
    expect(short).toEqual([]);
  }, 120_000);
});
