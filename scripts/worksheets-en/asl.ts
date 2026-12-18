// npm run worksheets:asl [-- <letters>] [--type=<types>] [--out=<dir>] [--png]
//
// Renders the English ASL worksheet PDFs (asl-templates.ts) with Chromium, like
// generate.ts: US Letter, one page each, into
// public/worksheets-pdf/sign-language/<slug>.pdf, the paths that
// lib/static-worksheets-data.ts serves. Then run `npm run previews:en` and commit.
//
// Types: chart, letter, coloring, matching (all by default). <letters> limits
// the letter and coloring sheets ("a" or "a,j,z"). --out=<dir> writes there
// instead (a sample); --png also saves a PNG of each page.
import { mkdirSync, readFileSync, statSync } from "fs";
import { dirname, join } from "path";
import { chromium, type Page } from "@playwright/test";
import { ASL_MATCHING_GROUPS, SIGN_LETTERS, aslChartSlug, aslColoringSlug, aslLetterSlug, aslMatchingSlug } from "../../lib/sign-language";
import { layoutFills } from "../fiches-fr/templates";
import { preparePictures } from "../picture-emoji";
import { PAGE_CSS } from "./templates";
import { ASL_CSS, CHART_TITLE, chartPage, coloringPage, coloringTitle, letterPage, letterTitle, matchingPage, matchingTitle } from "./asl-templates";

const ROOT = process.cwd();
const FONTS = join(ROOT, "scripts", "worksheets-en", "fonts");
const FONTS_SHARED = join(ROOT, "scripts", "fiches-fr", "fonts");
const TYPES = ["chart", "letter", "coloring", "matching"] as const;

const args = process.argv.slice(2);
const filter = args.find((a) => !a.startsWith("--"));
const out = args.find((a) => a.startsWith("--out="))?.slice(6);
const types = args.find((a) => a.startsWith("--type="))?.slice(7).split(",") ?? [...TYPES];
const withPng = args.includes("--png");

function fontFace(family: string, file: string, weight: string | number = 400): string {
  const data = readFileSync(file).toString("base64");
  return `@font-face { font-family: "${family}"; font-weight: ${weight}; src: url(data:font/ttf;base64,${data}) format("truetype") }`;
}

const SHELL = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AlphaBes</title><style>
${fontFace("display", join(FONTS, "Baloo2-Variable.ttf"), "400 800")}
${fontFace("script", join(FONTS_SHARED, "Andika-Regular.ttf"))}
${fontFace("script", join(FONTS_SHARED, "Andika-Bold.ttf"), 700)}
${fontFace("emoji", join(FONTS_SHARED, "NotoEmoji-Regular.ttf"))}
${PAGE_CSS}
${ASL_CSS}
</style>
<script>/* tsx wraps functions in __name(); layoutFills runs here, so define it. */ var __name = (f) => f;</script>
</head><body></body></html>`;

async function render(page: Page, html: string, title: string, slug: string) {
  const pdfFile = join(out ?? join(ROOT, "public", "worksheets-pdf", "sign-language"), `${slug}.pdf`);
  await page.evaluate(
    ({ html, title }) => {
      document.body.innerHTML = html;
      document.title = title;
    },
    { html, title },
  );
  await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => {}))));
  await page.evaluate(() => Promise.all([...document.fonts].map((f) => f.load())));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(layoutFills);
  // Nothing may spill off the page.
  const overflow = await page.evaluate(() => {
    const p = document.querySelector(".page") as HTMLElement;
    const body = p.querySelector(".asl-body, .tp-rows") as HTMLElement;
    return body.scrollHeight > body.clientHeight + 1 || [...p.querySelectorAll("*")].some((el) => el.getBoundingClientRect().bottom > p.getBoundingClientRect().bottom + 1);
  });
  if (overflow) throw new Error(`${slug}: content runs off the page`);
  // The hollow letters of a coloring sheet must stay inside their box, side to side
  // (getBBox's height is the font's line box, not the ink, so only x is checked).
  const clipped = await page.evaluate(() =>
    [...document.querySelectorAll("text.asl-hollow")].some((t) => {
      const b = (t as SVGTextElement).getBBox();
      const vb = ((t as SVGTextElement).ownerSVGElement as SVGSVGElement).viewBox.baseVal;
      return b.x < 1.5 || b.x + b.width > vb.width - 1.5;
    }),
  );
  if (clipped) throw new Error(`${slug}: the hollow letters don't fit their box`);
  mkdirSync(dirname(pdfFile), { recursive: true });
  await page.pdf({ path: pdfFile, preferCSSPageSize: true, printBackground: true });
  if (withPng) await page.locator(".page").first().screenshot({ path: pdfFile.replace(/\.pdf$/, ".png") });
  console.log(`  ${pdfFile}: ${Math.round(statSync(pdfFile).size / 1024)} KB`);
}

async function main() {
  const unknown = types.filter((t) => !(TYPES as readonly string[]).includes(t));
  if (unknown.length) throw new Error(`Unknown type ${unknown.join(", ")}; use ${TYPES.join(", ")}`);
  const wanted = filter?.toLowerCase().split(",");
  const letters = SIGN_LETTERS.filter((l) => !wanted || wanted.includes(l.slug));

  await preparePictures();
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: withPng ? 2 : 1 });
  const page = await context.newPage();
  await page.setContent(SHELL);
  const pdfTitle = (t: string) => `${t} Worksheet – AlphaBes`;

  if (types.includes("chart")) await render(page, chartPage(), pdfTitle(CHART_TITLE), aslChartSlug);
  if (types.includes("letter")) for (const l of letters) await render(page, letterPage(l), pdfTitle(letterTitle(l)), aslLetterSlug(l.slug));
  if (types.includes("coloring")) for (const l of letters) await render(page, coloringPage(l), pdfTitle(coloringTitle(l)), aslColoringSlug(l.slug));
  if (types.includes("matching")) for (const g of ASL_MATCHING_GROUPS) await render(page, matchingPage(g), pdfTitle(matchingTitle(g.label)), aslMatchingSlug(g.slug));
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
