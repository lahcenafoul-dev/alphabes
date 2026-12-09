// Which pages exist in which language, and how to turn an internal pathname
// ("/games/[slug]") into a real URL for a locale ("/fr/jeux/find-the-letter").
// Pure and dependency-free so middleware (edge), server components, client
// components, the sitemap and tests all share one source of truth.
import type { Metadata } from "next";
import { routing, type AppPathname, type Locale } from "@/i18n/routing";
import { sheetParamGroups } from "@/lib/sheets/catalog";
import { PUZZLES } from "@/lib/puzzles";
import { NUMBER_GAME_GROUPS } from "@/lib/number-games";

export const SITE_URL = "https://alphabes.com";

// <html lang> and JSON-LD inLanguage. Portuguese is Brazilian
// (docs/portuguese-plan.md, P1), so phones and screen readers use a Brazilian
// voice; its hreflang stays "pt".
export const HTML_LANG: Record<Locale, string> = { en: "en", fr: "fr", es: "es", pt: "pt-BR" };

export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

// Set by the middleware on 404 rewrites so app/global-not-found.tsx knows the language.
export const LOCALE_HEADER = "x-alphabes-locale";

// Internal pathnames that have a real page in each non-default language.
// These grow phase by phase; every other /fr, /es or /pt URL answers 404, and only
// these get hreflang and sitemap entries in that language.
export const FRENCH_PATHNAMES: ReadonlySet<AppPathname> = new Set<AppPathname>([
  "/",
  "/about",
  "/activities",
  "/alphabet",
  "/alphabet/[letter]",
  "/alphabet/[letter]/worksheet",
  "/contact",
  "/cookies",
  "/dashboard",
  "/dashboard/[id]",
  "/flashcards",
  "/games",
  "/games/[slug]",
  "/games/[slug]/play",
  "/games/sliding-puzzle",
  "/games/sliding-puzzle/[puzzle]",
  "/kindergarten",
  "/kindergarten/[topic]",
  "/login",
  "/numbers",
  "/parent-guide",
  "/phonics",
  "/phonics/[skill]",
  "/preschool",
  "/preschool/[topic]",
  "/pricing",
  "/privacy-policy",
  "/refunds",
  "/register",
  "/stories",
  "/stories/[slug]",
  "/terms",
  "/worksheets",
  "/worksheets/[category]",
  "/worksheets/bundles",
  "/worksheets/bundles/[bundleSlug]",
]);

// Spanish pages written so far (docs/spanish-plan.md).
export const SPANISH_PATHNAMES: ReadonlySet<AppPathname> = new Set<AppPathname>([
  "/",
  "/about",
  "/activities",
  "/alphabet",
  "/alphabet/[letter]",
  "/alphabet/[letter]/worksheet",
  "/contact",
  "/cookies",
  "/dashboard",
  "/dashboard/[id]",
  "/flashcards",
  "/games",
  "/games/[slug]",
  "/games/[slug]/play",
  "/games/sliding-puzzle",
  "/games/sliding-puzzle/[puzzle]",
  "/kindergarten",
  "/kindergarten/[topic]",
  "/login",
  "/numbers",
  "/parent-guide",
  "/phonics",
  "/phonics/[skill]",
  "/preschool",
  "/preschool/[topic]",
  "/pricing",
  "/privacy-policy",
  "/refunds",
  "/register",
  "/stories",
  "/stories/[slug]",
  "/terms",
  "/worksheets",
  "/worksheets/[category]",
  "/worksheets/bundles",
  "/worksheets/bundles/[bundleSlug]",
]);

// Portuguese (Brazilian) pages written so far (docs/portuguese-plan.md).
export const PORTUGUESE_PATHNAMES: ReadonlySet<AppPathname> = new Set<AppPathname>([
  "/",
  "/about",
  "/activities",
  "/alphabet",
  "/alphabet/[letter]",
  "/alphabet/[letter]/worksheet",
  "/contact",
  "/cookies",
  "/dashboard",
  "/dashboard/[id]",
  "/flashcards",
  "/games",
  "/games/[slug]",
  "/games/[slug]/play",
  "/games/sliding-puzzle",
  "/games/sliding-puzzle/[puzzle]",
  "/kindergarten",
  "/kindergarten/[topic]",
  "/login",
  "/numbers",
  "/parent-guide",
  "/phonics",
  "/phonics/[skill]",
  "/preschool",
  "/preschool/[topic]",
  "/pricing",
  "/privacy-policy",
  "/refunds",
  "/register",
  "/stories",
  "/stories/[slug]",
  "/terms",
  "/worksheets",
  "/worksheets/[category]",
  "/worksheets/bundles",
  "/worksheets/bundles/[bundleSlug]",
]);

const LOCALE_PATHNAMES: Record<Exclude<Locale, "en">, ReadonlySet<AppPathname>> = {
  fr: FRENCH_PATHNAMES,
  es: SPANISH_PATHNAMES,
  pt: PORTUGUESE_PATHNAMES,
};

/**
 * A page's component (or metadata) for a language. English, French and
 * Spanish are required; a language whose version isn't written yet falls back
 * to English. Its URLs aren't in that language's page list, so the
 * middleware 404s them and the fallback is never served (the build still
 * prerenders it).
 */
export function byLocale<T>(locale: Locale, choices: Record<"en" | "fr" | "es", T> & Partial<Record<Locale, T>>): T {
  return choices[locale] ?? choices.en;
}

// Private or thin pages: never given hreflang or French sitemap entries.
export const NOINDEX_PATHNAMES: ReadonlySet<AppPathname> = new Set<AppPathname>([
  "/login",
  "/register",
  "/dashboard",
  "/dashboard/[id]",
  "/games/[slug]/play",
]);

// Pages whose params differ between languages (a French story has its own
// slug; the French sounds and worksheets aren't the English phonics skills
// and worksheets), so an English URL can't be mapped to its French twin by
// path alone. A pathname that is also in TRANSLATED_PARAMS has twins for the
// slugs listed there, and none for the others.
const PARAMS_DIFFER: ReadonlySet<AppPathname> = new Set<AppPathname>([
  "/stories/[slug]",
  "/phonics/[skill]",
  "/worksheets/[category]",
  "/worksheets/bundles/[bundleSlug]",
]);

export type RouteParams = Record<string, string>;

// Pages whose params are translated by language: the games and the
// school-level topics. Each group lists one page's slug in every language it
// exists in; a slug in no group, or a group without the target language, has
// no twin there (French-only topics such as "graphisme", the Spanish-only
// game "aplaude-las-silabas"). Checked against lib/games-fr.ts,
// lib/ecole-fr.ts, lib/juegos-es.ts and lib/escuela-es.ts by tests/i18n.
export type ParamGroup = Partial<Record<Locale, string>>;
const GAME_PARAMS: { key: string; groups: ParamGroup[] } = {
  key: "slug",
  groups: [
    { en: "find-the-letter", fr: "trouve-la-lettre", es: "encuentra-la-letra", pt: "encontre-a-letra" },
    { en: "match-letter-picture", fr: "lettre-et-image", es: "letra-y-dibujo", pt: "letra-e-figura" },
    { en: "beginning-sound", fr: "premier-son", es: "primera-silaba", pt: "silaba-inicial" },
    { en: "letter-tracing", fr: "trace-la-lettre", es: "traza-la-letra", pt: "trace-a-letra" },
    { en: "alphabet-quiz", fr: "quiz-alphabet", es: "quiz-del-abecedario", pt: "quiz-do-alfabeto" },
    { es: "aplaude-las-silabas", pt: "bata-palmas" },
    // The five number games (lib/number-games.ts), in every language.
    ...NUMBER_GAME_GROUPS,
  ],
};
export const TRANSLATED_PARAMS: Partial<Record<AppPathname, { key: string; groups: ParamGroup[] }>> = {
  "/games/[slug]": GAME_PARAMS,
  // The play page of a game has the same slugs as the game.
  "/games/[slug]/play": GAME_PARAMS,
  // The sliding puzzles: every puzzle exists in every language.
  "/games/sliding-puzzle/[puzzle]": { key: "puzzle", groups: PUZZLES.map((p) => p.slug) },
  "/preschool/[topic]": {
    key: "topic",
    groups: [
      { en: "letter-tracing", fr: "tracer-les-lettres", es: "traza-las-letras", pt: "tracar-as-letras" },
      { en: "coloring", fr: "coloriage", es: "colorear", pt: "colorir" },
    ],
  },
  // The worksheet types of lib/sheets/catalog.ts (missing numbers, patterns,
  // sticker sheets, dot to dot, colouring, how to draw, body parts): their pages exist in every language. The other
  // worksheet slugs are in no group, so they still have no twin.
  "/worksheets/[category]": { key: "category", groups: sheetParamGroups() },
  "/kindergarten/[topic]": {
    key: "topic",
    groups: [
      { en: "sight-words", fr: "mots-outils", es: "palabras-frecuentes", pt: "palavras-frequentes" },
      { en: "handwriting", fr: "ecriture-cursive", es: "letra-cursiva", pt: "letra-cursiva" },
    ],
  },
};

/** The params of a page's twin in another language, or null if it has none. */
function translateParams(pathname: AppPathname, params: RouteParams, from: Locale, to: Locale): RouteParams | null {
  const map = TRANSLATED_PARAMS[pathname];
  if (!map || from === to) return params;
  const twin = map.groups.find((g) => g[from] === params[map.key])?.[to];
  return twin ? { ...params, [map.key]: twin } : null;
}

// Params that exist in only one language: the French letters with accents
// and the accents page (lib/letters-fr.ts), every French sound page
// (lib/sons-fr.ts), the Spanish ñ and tilde pages (lib/letters-es.ts),
// every Spanish syllable page (lib/silabas-es.ts), the Portuguese Ç and
// accents pages (lib/letters-pt.ts) and every Portuguese syllable page
// (lib/silabas-pt.ts).
// The lists are checked against the data by tests/i18n.
// Such pages get no hreflang, and the switcher can't map them to another
// language.
const FRENCH_ONLY_LETTERS = ["e-accent-aigu", "e-accent-grave", "e-accent-circonflexe", "c-cedille"];
export const FRENCH_SOUND_SLUGS = [
  "voyelles", "premier-son", "syllabes", "ou", "on", "an", "in", "oi", "ch", "gn", "eu", "o-au-eau",
  "e-accent-aigu", "e-accent-grave", "ill", "c-et-g", "s-et-ss", "lettres-muettes", "mots-outils",
];
export const SPANISH_SYLLABLE_SLUGS = [
  "vocales", "silabas-directas", "silabas-inversas", "silabas-mixtas", "contar-silabas", "trabadas-con-l",
  "trabadas-con-r", "ch", "ll-y-y", "r-y-rr", "ca-co-cu-que-qui", "ce-ci-y-z", "ga-go-gu-gue-gui", "ge-gi-y-j",
  "dieresis", "h-muda", "b-y-v", "enie", "x", "palabras-frecuentes",
];
export const PORTUGUESE_SYLLABLE_SLUGS = [
  "vogais", "encontros-vocalicos", "familias-silabicas", "contar-silabas", "ch", "lh", "nh", "rr", "ss", "qu", "gu",
  "til", "an-en-in-on-un", "am-em-im-om-um", "encontros-com-r", "encontros-com-l", "ar-er-ir-or-ur", "as-es-is-os-us",
  "al-el-il-ol-ul", "c-e-cedilha", "g-e-j", "x", "h-inicial", "palavras-frequentes",
];
const LOCALE_ONLY_PARAMS: Partial<Record<Locale, Partial<Record<AppPathname, { key: string; values: ReadonlySet<string> }>>>> = {
  fr: {
    "/alphabet/[letter]": { key: "letter", values: new Set([...FRENCH_ONLY_LETTERS, "accents"]) },
    "/alphabet/[letter]/worksheet": { key: "letter", values: new Set(FRENCH_ONLY_LETTERS) },
    "/phonics/[skill]": { key: "skill", values: new Set(FRENCH_SOUND_SLUGS) },
  },
  es: {
    "/alphabet/[letter]": { key: "letter", values: new Set(["enie", "tilde"]) },
    "/alphabet/[letter]/worksheet": { key: "letter", values: new Set(["enie"]) },
    "/phonics/[skill]": { key: "skill", values: new Set(SPANISH_SYLLABLE_SLUGS) },
  },
  pt: {
    "/alphabet/[letter]": { key: "letter", values: new Set(["c-cedilha", "acentos"]) },
    "/alphabet/[letter]/worksheet": { key: "letter", values: new Set(["c-cedilha"]) },
    "/phonics/[skill]": { key: "skill", values: new Set(PORTUGUESE_SYLLABLE_SLUGS) },
  },
};

// Where the language switcher sends a page that has no twin in the other
// language: its section's index rather than the home page.
const SECTION_INDEX: Partial<Record<AppPathname, AppPathname>> = {
  "/alphabet/[letter]": "/alphabet",
  "/alphabet/[letter]/worksheet": "/alphabet",
  "/games/[slug]": "/games",
  "/games/[slug]/play": "/games",
  "/games/sliding-puzzle/[puzzle]": "/games/sliding-puzzle",
  "/kindergarten/[topic]": "/kindergarten",
  "/phonics/[skill]": "/phonics",
  "/preschool/[topic]": "/preschool",
  "/stories/[slug]": "/stories",
  "/worksheets/[category]": "/worksheets",
  "/worksheets/bundles/[bundleSlug]": "/worksheets/bundles",
};

/** True for a page that exists only in `locale` (a French accented letter, a French sound…). */
export function isLocaleOnly(locale: Locale, pathname: AppPathname, params: RouteParams): boolean {
  const only = LOCALE_ONLY_PARAMS[locale]?.[pathname];
  return !!only && only.values.has(params[only.key]);
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (routing.locales as readonly string[]).includes(value);
}

// Pages that no longer exist in English. The English online tracer
// (/alphabet/x/worksheet) gave the same PDF as /worksheets/letter-x-tracing,
// so it 301s there (next.config.js, SEO phase 4, 2026-11-19); the French,
// Spanish and Portuguese tracer pages stay and are twins of each other only.
const NOT_IN_ENGLISH: ReadonlySet<AppPathname> = new Set<AppPathname>(["/alphabet/[letter]/worksheet"]);

export function isAvailable(locale: Locale, pathname: AppPathname): boolean {
  return locale === "en" ? !NOT_IN_ENGLISH.has(pathname) : LOCALE_PATHNAMES[locale].has(pathname);
}

/** The English page a tracer page's language switcher goes to: that letter's tracing worksheet. */
export function englishTracingWorksheet(letter: string): string | null {
  return /^[a-z]$/i.test(letter) ? `/worksheets/letter-${letter.toLowerCase()}-tracing` : null;
}

function template(locale: Locale, pathname: AppPathname): string {
  const entry = routing.pathnames[pathname];
  return typeof entry === "string" ? entry : entry[locale];
}

/** "/games/[slug]" + { slug } → "/games/x" (en) or "/fr/jeux/x" (fr). */
export function localizedPath(locale: Locale, pathname: AppPathname, params: RouteParams = {}): string {
  const path = template(locale, pathname).replace(/\[(\w+)\]/g, (_, key: string) => {
    const value = params[key];
    if (value === undefined) throw new Error(`Missing param "${key}" for ${pathname}`);
    return encodeURIComponent(value);
  });
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Absolute URL; the English home page is "https://alphabes.com" with no slash. */
export function absoluteUrl(locale: Locale, pathname: AppPathname, params: RouteParams = {}): string {
  const path = localizedPath(locale, pathname, params);
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * canonical + hreflang for a page. hreflang lists every language the page
 * really exists in (when that's more than one), with English as x-default;
 * `otherParams` covers pages whose params differ by language (story slugs).
 */
export function alternatesFor(
  locale: Locale,
  pathname: AppPathname,
  params: RouteParams = {},
  otherParams?: Partial<Record<Locale, RouteParams>>,
): NonNullable<Metadata["alternates"]> {
  const canonical = absoluteUrl(locale, pathname, params);
  if (isLocaleOnly(locale, pathname, params)) return { canonical };
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    if (!isAvailable(l, pathname)) continue;
    const p =
      l === locale
        ? params
        : otherParams?.[l] ?? (PARAMS_DIFFER.has(pathname) && !TRANSLATED_PARAMS[pathname] ? null : translateParams(pathname, params, locale, l));
    if (p) languages[l] = absoluteUrl(l, pathname, p);
  }
  if (Object.keys(languages).length < 2) return { canonical };
  if (languages.en) languages["x-default"] = languages.en;
  return { canonical, languages };
}

type CompiledRoute = { pathname: AppPathname; regex: RegExp; keys: string[]; dynamic: number };

const compiled: Record<Locale, CompiledRoute[]> = Object.fromEntries(
  routing.locales.map((locale) => [
    locale,
    (Object.keys(routing.pathnames) as AppPathname[])
      .map((pathname) => {
        const keys: string[] = [];
        const source = template(locale, pathname)
          .split("/")
          .map((seg) => {
            const m = seg.match(/^\[(\w+)\]$/);
            if (!m) return seg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            keys.push(m[1]);
            return "([^/]+)";
          })
          .join("/");
        return { pathname, regex: new RegExp(`^${source}/?$`), keys, dynamic: keys.length };
      })
      // Static segments win over dynamic ones: /worksheets/bundles before /worksheets/[category].
      .sort((a, b) => a.dynamic - b.dynamic),
  ]),
) as Record<Locale, CompiledRoute[]>;

export type MatchedPath = { locale: Locale; pathname: AppPathname; params: RouteParams };

/** Parses a public URL path. Returns null for unknown paths (they 404). */
export function matchPath(path: string): MatchedPath | null {
  let locale: Locale = routing.defaultLocale;
  let rest = path;
  for (const l of routing.locales) {
    if (l === routing.defaultLocale) continue;
    if (path === `/${l}` || path.startsWith(`/${l}/`)) {
      locale = l;
      rest = path.slice(l.length + 1) || "/";
    }
  }
  for (const route of compiled[locale]) {
    const m = rest.match(route.regex);
    if (!m) continue;
    const params: RouteParams = {};
    route.keys.forEach((key, i) => {
      params[key] = decodeURIComponent(m[i + 1]);
    });
    return { locale, pathname: route.pathname, params };
  }
  return null;
}

/** Where a page lives in another language, or null if it has no twin there. */
export function counterpartPath(match: MatchedPath, target: Locale): string | null {
  if (match.locale === target) return null;
  if (target === "en" && match.pathname === "/alphabet/[letter]/worksheet") return englishTracingWorksheet(match.params.letter);
  if (!isAvailable(target, match.pathname) || !isAvailable(match.locale, match.pathname)) return null;
  if (PARAMS_DIFFER.has(match.pathname) && !TRANSLATED_PARAMS[match.pathname]) return null;
  if (isLocaleOnly(match.locale, match.pathname, match.params)) return null;
  const params = translateParams(match.pathname, match.params, match.locale, target);
  return params && localizedPath(target, match.pathname, params);
}

/** For a page with no twin in `target`: its section index there, if that exists. */
export function sectionFallbackPath(match: MatchedPath, target: Locale): string | null {
  const index = SECTION_INDEX[match.pathname];
  return index && isAvailable(target, index) ? localizedPath(target, index) : null;
}

/** The ?next= target after login: only same-site paths, never "//host" or a full URL. */
export function safeNextPath(next: string | null): string | null {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : null;
}
