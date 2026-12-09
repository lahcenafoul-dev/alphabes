import { beforeAll, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { config, middleware } from "@/middleware";

// Stand-in for the database lookup: only one story exists.
vi.mock("@/lib/story-exists", () => ({
  storyExists: async (slug: string, locale: string) =>
    (locale === "en" && slug === "the-little-apple") || (locale === "fr" && slug === "la-petite-pomme"),
}));

beforeAll(() => {
  process.env.NEXTAUTH_SECRET = "test-secret";
});

function request(path: string, cookie?: string) {
  return new NextRequest(`https://alphabes.com${path}`, {
    headers: cookie ? { cookie } : {},
  });
}

function rewrite(res: Response) {
  const target = res.headers.get("x-middleware-rewrite");
  return target ? new URL(target).pathname : null;
}

// The language passed to app/global-not-found.tsx through a request header override.
function notFoundLocale(res: Response) {
  return res.headers.get("x-middleware-request-x-alphabes-locale");
}

function redirect(res: Response) {
  const location = res.headers.get("location");
  if (!location) return null;
  const url = new URL(location, "https://alphabes.com");
  return url.pathname + url.search;
}

describe("middleware routing", () => {
  it("serves English URLs unchanged (internal rewrite, no redirect)", async () => {
    for (const path of ["/", "/pricing", "/alphabet/a", "/worksheets/letter-a-tracing"]) {
      const res = await middleware(request(path));
      expect(res.status, path).toBe(200);
      expect(redirect(res), path).toBeNull();
      expect(rewrite(res), path).toBe(path === "/" ? "/en" : `/en${path}`);
    }
  });

  it("maps French URLs to the internal routes", async () => {
    // "/fr" is already the internal path, so it passes straight through.
    const home = await middleware(request("/fr"));
    expect(home.status).toBe(200);
    expect(redirect(home)).toBeNull();
    expect(rewrite(home) ?? "/fr").toBe("/fr");
    expect(rewrite(await middleware(request("/fr/tarifs")))).toBe("/fr/pricing");
    expect(rewrite(await middleware(request("/fr/a-propos")))).toBe("/fr/about");
  });

  it("serves the 404 page, in the right language, for unknown URLs", async () => {
    for (const [path, locale] of [
      ["/does-not-exist", "en"],
      ["/a/b/c", "en"],
      ["/fr/xyz", "fr"],
      // French URLs use French words, so the English word is unknown there.
      ["/fr/pricing", "fr"],
    ]) {
      const res = await middleware(request(path));
      expect(rewrite(res), path).toBe("/_not-found");
      expect(notFoundLocale(res), path).toBe(locale);
    }
  });

  it("serves the 404 page for unknown top-level files, not the real root files", async () => {
    for (const path of ["/sitemap_index.xml", "/sitemap-de.xml", "/foo.xml", "/foo.txt", "/wp-login.php"]) {
      expect(unstable_doesMiddlewareMatch({ config, url: path }), path).toBe(true);
      const res = await middleware(request(path));
      expect(rewrite(res), path).toBe("/_not-found");
      expect(notFoundLocale(res), path).toBe("en");
    }
    for (const path of [
      "/robots.txt",
      "/ads.txt",
      "/sitemap.xml",
      "/sitemap-en.xml",
      "/sitemap-fr.xml",
      "/sitemap-es.xml",
      "/sitemap-pt.xml",
      "/favicon.ico",
      "/manifest.webmanifest",
      "/apple-icon",
      "/icon",
      "/opengraph-image",
      "/audio/a.mp3",
      "/fiches-pdf/packs/x.pdf",
      "/_next/static/chunks/main.js",
    ]) {
      expect(unstable_doesMiddlewareMatch({ config, url: path }), path).toBe(false);
    }
    // Pages and the rate-limited API routes still match.
    for (const path of ["/", "/pricing", "/fr/tarifs", "/api/register"]) {
      expect(unstable_doesMiddlewareMatch({ config, url: path }), path).toBe(true);
    }
  });

  it("serves the 404 page for unknown letters, games and worksheets", async () => {
    for (const path of ["/alphabet/zzz", "/alphabet/zz/worksheet", "/games/nope", "/blog/nope", "/worksheets/nope", "/worksheets/bundles/nope"]) {
      const res = await middleware(request(path));
      expect(rewrite(res), path).toBe("/_not-found");
      expect(notFoundLocale(res), path).toBe("en");
    }
  });

  it("has no English tracer page (next.config.js 301s it before the middleware runs)", async () => {
    expect(rewrite(await middleware(request("/alphabet/b/worksheet")))).toBe("/_not-found");
    expect(rewrite(await middleware(request("/fr/alphabet/b/fiche")))).toBe("/fr/alphabet/b/worksheet");
  });

  it("301s an uppercase letter URL to the lowercase one, in every language (only lowercase is built)", async () => {
    const cases: [string, string][] = [
      ["/alphabet/A", "/alphabet/a"],
      ["/fr/alphabet/S", "/fr/alphabet/s"],
      ["/fr/alphabet/J/fiche", "/fr/alphabet/j/fiche"],
      ["/es/abecedario/B", "/es/abecedario/b"],
      ["/es/abecedario/B/ficha", "/es/abecedario/b/ficha"],
      ["/pt/alfabeto/T", "/pt/alfabeto/t"],
      ["/pt/alfabeto/T/atividade", "/pt/alfabeto/t/atividade"],
    ];
    for (const [from, to] of cases) {
      const res = await middleware(request(from));
      expect(res.status, from).toBe(301);
      expect(redirect(res), from).toBe(to);
    }
  });

  it("lets real pages through", async () => {
    for (const path of ["/alphabet/a", "/games/find-the-letter", "/worksheets/letter-a-tracing", "/worksheets/sight-words", "/stories/the-little-apple"]) {
      expect(rewrite(await middleware(request(path))), path).toBe(`/en${path}`);
    }
  });

  it("serves the 404 page for unknown stories", async () => {
    const res = await middleware(request("/stories/nope"));
    expect(rewrite(res)).toBe("/_not-found");
    expect(notFoundLocale(res)).toBe("en");
  });

  it("serves the French 404 page for French pages not written yet", async () => {
    const res = await middleware(request("/fr/blog"));
    expect(rewrite(res)).toBe("/_not-found");
    expect(notFoundLocale(res)).toBe("fr");
  });

  it("serves French games and topics only under their French slugs", async () => {
    for (const path of ["/fr/jeux/trouve-la-lettre", "/fr/maternelle/graphisme", "/fr/grande-section/mots-outils", "/fr/activites"]) {
      expect(rewrite(await middleware(request(path))), path).not.toBe("/_not-found");
    }
    for (const path of ["/fr/jeux/find-the-letter", "/games/trouve-la-lettre", "/fr/maternelle/coloring", "/preschool/graphisme"]) {
      expect(rewrite(await middleware(request(path))), path).toBe("/_not-found");
    }
  });

  it("serves the 404 page for letters of the other alphabet", async () => {
    const en = await middleware(request("/alphabet/c-cedille"));
    expect(rewrite(en)).toBe("/_not-found");
    expect(notFoundLocale(en)).toBe("en");
    expect(rewrite(await middleware(request("/fr/alphabet/accents/fiche")))).toBe("/_not-found");
    expect(rewrite(await middleware(request("/fr/alphabet/c-cedille")))).not.toBe("/_not-found");
  });

  it("keeps French sounds and English phonics skills apart", async () => {
    expect(rewrite(await middleware(request("/fr/sons/ou")))).not.toBe("/_not-found");
    expect(rewrite(await middleware(request("/fr/sons")))).not.toBe("/_not-found");
    const fr = await middleware(request("/fr/sons/blending"));
    expect(rewrite(fr)).toBe("/_not-found");
    expect(notFoundLocale(fr)).toBe("fr");
    expect(rewrite(await middleware(request("/phonics/ou")))).toBe("/_not-found");
    expect(redirect(await middleware(request("/phonics", "NEXT_LOCALE=fr")))).toBe("/fr/sons");
    expect(redirect(await middleware(request("/phonics/blending", "NEXT_LOCALE=fr")))).toBeNull();
  });

  it("keeps each story in its own language", async () => {
    expect(rewrite(await middleware(request("/fr/histoires/la-petite-pomme")))).not.toBe("/_not-found");
    expect(rewrite(await middleware(request("/fr/histoires")))).not.toBe("/_not-found");
    const fr = await middleware(request("/fr/histoires/the-little-apple"));
    expect(rewrite(fr)).toBe("/_not-found");
    expect(notFoundLocale(fr)).toBe("fr");
    expect(rewrite(await middleware(request("/stories/la-petite-pomme")))).toBe("/_not-found");
    expect(redirect(await middleware(request("/stories", "NEXT_LOCALE=fr")))).toBe("/fr/histoires");
    expect(redirect(await middleware(request("/stories/the-little-apple", "NEXT_LOCALE=fr")))).toBeNull();
  });

  it("redirects /en URLs to the unprefixed English ones, permanently", async () => {
    for (const [from, to] of [
      ["/en/pricing", "/pricing"],
      ["/en", "/"],
      ["/en/", "/"],
      ["/en/alphabet/a?x=1", "/alphabet/a?x=1"],
    ]) {
      const res = await middleware(request(from));
      expect(res.status, from).toBe(308);
      expect(redirect(res), from).toBe(to);
    }
    // Not a language prefix.
    expect(redirect(await middleware(request("/english")))).toBeNull();
  });

  it("never sends hreflang Link headers (hreflang lives in the HTML and sitemap)", async () => {
    const res = await middleware(request("/pricing"));
    expect(res.headers.get("link")).toBeNull();
  });

  it("never redirects on Accept-Language alone", async () => {
    const res = await middleware(
      new NextRequest("https://alphabes.com/pricing", { headers: { "accept-language": "fr-FR,fr;q=0.9" } }),
    );
    expect(redirect(res)).toBeNull();
  });
});

describe("remembered language", () => {
  it("sends a visitor who chose French to the French twin of a page", async () => {
    const res = await middleware(request("/pricing", "NEXT_LOCALE=fr"));
    expect(res.status).toBe(307);
    expect(redirect(res)).toBe("/fr/tarifs");
  });

  it("keeps the query string", async () => {
    expect(redirect(await middleware(request("/?ref=abc", "NEXT_LOCALE=fr")))).toBe("/fr?ref=abc");
  });

  it("stays on English pages that have no French twin", async () => {
    const res = await middleware(request("/blog", "NEXT_LOCALE=fr"));
    expect(redirect(res)).toBeNull();
    expect(rewrite(res)).toBe("/en/blog");
  });

  it("maps games and topics to their translated slugs", async () => {
    expect(redirect(await middleware(request("/games/find-the-letter", "NEXT_LOCALE=fr")))).toBe("/fr/jeux/trouve-la-lettre");
    expect(redirect(await middleware(request("/preschool/coloring", "NEXT_LOCALE=fr")))).toBe("/fr/maternelle/coloriage");
    expect(redirect(await middleware(request("/fr/grande-section/ecriture-cursive", "NEXT_LOCALE=en")))).toBe(
      "/kindergarten/handwriting",
    );
    // A French-only topic stays put for a visitor who chose English.
    expect(redirect(await middleware(request("/fr/maternelle/graphisme", "NEXT_LOCALE=en")))).toBeNull();
  });

  it("stays on French-only letters for a visitor who chose English", async () => {
    const res = await middleware(request("/fr/alphabet/c-cedille", "NEXT_LOCALE=en"));
    expect(redirect(res)).toBeNull();
  });

  it("sends a visitor who chose English back from French pages", async () => {
    expect(redirect(await middleware(request("/fr/tarifs", "NEXT_LOCALE=en")))).toBe("/pricing");
  });

  it("ignores unknown cookie values", async () => {
    expect(redirect(await middleware(request("/pricing", "NEXT_LOCALE=de")))).toBeNull();
  });
});

describe("dashboard protection", () => {
  it("sends signed-out visitors to the login page in their language", async () => {
    expect(redirect(await middleware(request("/dashboard")))).toBe("/login?next=%2Fdashboard");
    expect(redirect(await middleware(request("/fr/tableau-de-bord")))).toBe(
      "/fr/connexion?next=%2Ffr%2Ftableau-de-bord",
    );
  });
});

describe("API rate limiting", () => {
  it("passes API calls through untouched", async () => {
    const res = await middleware(request("/api/register"));
    expect(res.status).toBe(200);
    expect(rewrite(res)).toBeNull();
  });
});

describe("Spanish routing", () => {
  it("maps Spanish URLs to the internal routes", async () => {
    const home = await middleware(request("/es"));
    expect(home.status).toBe(200);
    expect(redirect(home)).toBeNull();
    expect(rewrite(home) ?? "/es").toBe("/es");
    expect(rewrite(await middleware(request("/es/precios")))).toBe("/es/pricing");
    expect(rewrite(await middleware(request("/es/quienes-somos")))).toBe("/es/about");
    expect(rewrite(await middleware(request("/es/terminos-de-uso")))).toBe("/es/terms");
  });

  it("serves the Spanish 404 page for unknown and unwritten Spanish pages", async () => {
    for (const path of ["/es/xyz", "/es/pricing", "/es/tarifs", "/es/blog"]) {
      const res = await middleware(request(path));
      expect(rewrite(res), path).toBe("/_not-found");
      expect(notFoundLocale(res), path).toBe("es");
    }
  });

  it("404s Spanish content pages until they are written, never serving English there", async () => {
    // Pages whose Spanish version comes in a later phase (docs/spanish-plan.md).
    for (const path of ["/es/juegos/find-the-letter", "/es/fichas/letter-a-tracing", "/es/cuentos/the-little-apple"]) {
      const res = await middleware(request(path));
      expect(rewrite(res), path).toBe("/_not-found");
      expect(notFoundLocale(res), path).toBe("es");
    }
  });

  it("sends a visitor who chose Spanish to the Spanish twin of a page", async () => {
    expect(redirect(await middleware(request("/pricing", "NEXT_LOCALE=es")))).toBe("/es/precios");
    expect(redirect(await middleware(request("/fr/a-propos", "NEXT_LOCALE=es")))).toBe("/es/quienes-somos");
    expect(redirect(await middleware(request("/es/precios", "NEXT_LOCALE=fr")))).toBe("/fr/tarifs");
    expect(redirect(await middleware(request("/es/precios", "NEXT_LOCALE=en")))).toBe("/pricing");
  });

  it("stays on pages that have no Spanish twin", async () => {
    for (const path of ["/blog", "/fr/maternelle/graphisme", "/fr/grande-section/syllabes"]) {
      expect(redirect(await middleware(request(path, "NEXT_LOCALE=es"))), path).toBeNull();
    }
  });

  it("redirects games and school pages to their Spanish twins", async () => {
    expect(redirect(await middleware(request("/games", "NEXT_LOCALE=es")))).toBe("/es/juegos");
    expect(redirect(await middleware(request("/fr/jeux/premier-son", "NEXT_LOCALE=es")))).toBe("/es/juegos/primera-silaba");
    expect(redirect(await middleware(request("/kindergarten/sight-words", "NEXT_LOCALE=es")))).toBe("/es/kinder/palabras-frecuentes");
    expect(redirect(await middleware(request("/fr/activites", "NEXT_LOCALE=es")))).toBe("/es/actividades");
    // Spanish-only pages stay put whatever the language chosen.
    expect(redirect(await middleware(request("/es/juegos/aplaude-las-silabas", "NEXT_LOCALE=en")))).toBeNull();
    expect(redirect(await middleware(request("/es/preescolar/trazos", "NEXT_LOCALE=fr")))).toBeNull();
  });

  it("sends signed-out visitors to the Spanish login page", async () => {
    expect(redirect(await middleware(request("/es/mi-cuenta")))).toBe("/es/iniciar-sesion?next=%2Fes%2Fmi-cuenta");
  });

  it("never redirects on a Spanish Accept-Language alone", async () => {
    const res = await middleware(
      new NextRequest("https://alphabes.com/pricing", { headers: { "accept-language": "es-MX,es;q=0.9" } }),
    );
    expect(redirect(res)).toBeNull();
  });
});
