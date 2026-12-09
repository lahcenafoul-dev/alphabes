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
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getFiche } from "@/lib/fiches-fr";
import { getFicha } from "@/lib/fichas-es";
import { getAtividade } from "@/lib/atividades-pt";
import { getStaticWorksheetBySlug } from "@/lib/static-worksheets-data";
import { getBundleBySlug } from "@/lib/worksheet-bundles";
import { getPack } from "@/lib/sheets/packs";

export const NOINDEX_FOLLOW: NonNullable<Metadata["robots"]> = { index: false, follow: true };

/** A single worksheet page whose text is a template (see above). */
export function isThinWorksheet(locale: Locale, slug: string): boolean {
  if (locale === "fr") return !!getFiche(slug);
  if (locale === "es") return !!getFicha(slug);
  if (locale === "pt") return !!getAtividade(slug);
  const sheet = getStaticWorksheetBySlug(slug);
  return !!sheet && sheet.categorySlug !== "letter-cursive";
}

// The packs of one letter (pack-lettre-b, paquete-letra-b, pacote-letra-b, and
// the Portuguese and Spanish "letra cursiva / bastão / de forma" packs) and
// the complete alphabet packs.
const KEPT_PACK = /^(pack-lettre-|paquete-letra-|pacote-letra-|pack-alphabet-complet$|paquete-abecedario-completo$|pacote-alfabeto-completo$)/;

/** A pack or bundle page that only lists one type of sheet. */
export function isThinBundle(locale: Locale, slug: string): boolean {
  const pro = getPack(locale, slug);
  if (pro) return pro.kind !== "mega";
  if (locale === "en") {
    const bundle = getBundleBySlug(slug);
    return !!bundle && bundle.kind === "type";
  }
  return !KEPT_PACK.test(slug);
}

/** Adds noindex, follow to a page's metadata when the page is thin. */
export function withThinRobots(metadata: Metadata, thin: boolean): Metadata {
  return thin ? { ...metadata, robots: NOINDEX_FOLLOW } : metadata;
}
