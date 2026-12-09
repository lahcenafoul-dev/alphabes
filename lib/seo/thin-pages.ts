// Thin pages: noindex, follow, and left out of the sitemaps (content-quality
// branch, 2026-12-09, after AdSense answered "low-value content").
//
// A crawl of the 4,342 sitemap URLs (server HTML, words inside <main>) found
// 1,074 pages under 150 words, almost all of them generated from one
// template per family:
// - the French, Spanish and Portuguese single worksheets of lib/fiches-fr.ts,
//   lib/fichas-es.ts and lib/atividades-pt.ts (749 pages, 74–143 words; a
//   letter sheet differs from the next letter's by its letter and two words);
// - the English single sheets of lib/static-worksheets-data.ts other than the
//   cursive letters (70 pages, 97–113 words: number, shape, color, sight-word
//   and CVC sheets);
// - the packs and bundles that only list a type of sheet (72–199 words).
// They stay on the site, linked from their letter page or category page,
// which are the pages meant to be found in search: those carry the teaching
// text. Links on them are still followed.
//
// Kept indexed: the per-letter packs, the complete alphabet packs and the mega
// pack (300+ words each, with a guide), every category page, the worksheets
// of lib/sheets/catalog.ts and the English letter worksheets (450+ words of
// sheet-specific text).
// Second pass (step 6, 2026-12-09), after a scan of every sitemap URL for
// pages under 200 words:
// - the English worksheet-type hubs that list the same 26 sheets as a pillar
//   hub (/worksheets/letter-tracing is /worksheets/tracing again): the pillar
//   carries the guide, the duplicate is noindexed;
// - the French, Spanish and Portuguese on-screen tracers (one per letter,
//   ~100 words, a drawing tool rather than a page to read);
// - Pricing and Contact: needed by visitors, but not pages anyone searches
//   for. They stay linked from the header and footer.
// The category hubs, phonics topics and the other short pages were given
// their own text instead (lib/category-guides-*.ts, lib/topic-guides-en.ts).
// Third pass (adsense-trim branch, 2026-12-09), after AdSense said "low-value
// content" again: a live scan found ~2,700 of the 3,242 sitemap URLs were
// single printable pages built from one template (two missing-numbers sheets
// share 87% of their text) and Search Console showed 0 impressions for them.
// Now only hubs and hand-written pages are indexed:
// - every single worksheet in every language (the catalog sheets of
//   lib/sheets/catalog.ts, the English letter worksheets and cursive sheets
//   included);
// - every single sliding-puzzle page (the puzzle hub stays);
// - every pack and bundle page (the packs hub stays).
// They stay online and linked for visitors; only search engines skip them.
import type { Metadata } from "next";
import type { AppPathname, Locale } from "@/i18n/routing";
import { SITE_URL, matchPath } from "@/lib/i18n/routes";
import { getFiche } from "@/lib/fiches-fr";
import { getFicha } from "@/lib/fichas-es";
import { getAtividade } from "@/lib/atividades-pt";
import { getStaticWorksheetBySlug } from "@/lib/static-worksheets-data";
import { getWorksheetBySlug } from "@/lib/worksheets-data";
import { getSheet } from "@/lib/sheets/catalog";

export const NOINDEX_FOLLOW: NonNullable<Metadata["robots"]> = { index: false, follow: true };

/** A single worksheet page (any language), or an English type hub that repeats a pillar hub. Hubs return false. */
export function isThinWorksheet(locale: Locale, slug: string): boolean {
  if (getSheet(locale, slug)) return true;
  if (locale === "fr") return !!getFiche(slug);
  if (locale === "es") return !!getFicha(slug);
  if (locale === "pt") return !!getAtividade(slug);
  if (DUPLICATE_TYPE_HUBS.has(slug)) return true;
  return !!getStaticWorksheetBySlug(slug) || !!getWorksheetBySlug(slug);
}

/** English type hubs listing the same sheets as a pillar hub (type hub → pillar). */
export const DUPLICATE_TYPE_HUBS = new Map<string, string>([
  ["letter-tracing", "tracing"],
  ["letter-recognition", "alphabet"],
  ["beginning-sounds-practice", "beginning-sounds"],
  ["letter-coloring", "coloring"],
  ["letter-picture-matching", "phonics"],
  ["alphabet-writing-practice", "handwriting"],
]);

/** Whole routes that are noindexed in every language. */
export const NOINDEX_PATHNAMES: ReadonlySet<AppPathname> = new Set<AppPathname>([
  "/alphabet/[letter]/worksheet",
  "/games/sliding-puzzle/[puzzle]",
  "/worksheets/bundles/[bundleSlug]",
  "/pricing",
  "/contact",
]);

/** True for a site URL that is noindexed by a rule of this file (the sitemap leaves these out). */
export function isNoindexUrl(url: string): boolean {
  const m = matchPath(url.slice(SITE_URL.length) || "/");
  if (!m) return false;
  if (NOINDEX_PATHNAMES.has(m.pathname)) return true;
  if (m.pathname === "/worksheets/[category]") return isThinWorksheet(m.locale, m.params.category);
  return false;
}

/** Adds noindex, follow to a page's metadata when the page is thin. */
export function withThinRobots(metadata: Metadata, thin: boolean): Metadata {
  return thin ? { ...metadata, robots: NOINDEX_FOLLOW } : metadata;
}
