// /worksheets/sign-language: the English-only ASL worksheets hub (indexed).
// The single sheet pages under it follow the usual rule: noindex, follow
// (lib/seo/thin-pages.ts). Rendered from
// app/[locale]/worksheets/[category]/category-en.tsx.
import Link from "next/link";
import GuideBlocks from "@/components/GuideBlocks";
import JsonLd from "@/components/JsonLd";
import { CATEGORY_GUIDES_EN } from "@/lib/category-guides-en";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { THUMB_WIDTH, pdfPreview, previewThumb } from "@/lib/preview-thumb";
import { getStaticWorksheetsByCategory, type StaticWorksheetRecord } from "@/lib/static-worksheets-data";
import { SIGN_CREDITS } from "@/lib/sign-language";

const BASE_URL = "https://alphabes.com";
const URL = `${BASE_URL}/worksheets/sign-language`;

export const SIGN_WORKSHEETS_TITLE = "ASL Worksheets for Kids: Free Printable PDFs";
export const SIGN_WORKSHEETS_DESCRIPTION =
  "Free ASL worksheets for kids: a fingerspelling chart, a tracing sheet and a coloring page for every letter, and matching pages. No sound needed.";

/** A grid that shows 6 cards on phones until "Show all" is pressed. */
function MoreGrid({ id, items, className }: { id: string; items: StaticWorksheetRecord[]; className: string }) {
  if (items.length <= 6) return <ul className={className}>{items.map((w) => <Card key={w.slug} w={w} />)}</ul>;
  return (
    <div>
      <input type="checkbox" id={id} className="asl-more-toggle sr-only" />
      <ul className={`asl-more-list ${className}`}>{items.map((w) => <Card key={w.slug} w={w} />)}</ul>
      <label
        htmlFor={id}
        className="asl-more-btn mx-auto mt-5 min-h-[48px] w-full max-w-xs cursor-pointer items-center justify-center rounded-full bg-owl-purple px-6 font-display text-lg font-bold text-white shadow-block"
      >
        Show all {items.length}
      </label>
    </div>
  );
}

function Card({ w, big }: { w: StaticWorksheetRecord; big?: boolean }) {
  const src = pdfPreview(w.pdfPath);
  return (
    <li>
      <Link
        href={`/worksheets/${w.slug}`}
        className="block rounded-block border border-owl-purple/15 bg-white p-2 text-center shadow-block transition hover:border-owl-purple hover:shadow-blockHover"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previewThumb(src)}
          srcSet={`${previewThumb(src)} ${THUMB_WIDTH}w, ${src} 476w`}
          sizes={big ? "(min-width: 640px) 320px, 90vw" : "(min-width: 1024px) 160px, 45vw"}
          alt={`Preview: ${w.title}`}
          width={320}
          height={414}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded border border-chalkboard/10"
        />
        <span className="mt-2 block font-display text-sm font-bold">{big ? w.title : w.previewLabel}</span>
      </Link>
    </li>
  );
}

export default function SignWorksheetsHub() {
  const all = getStaticWorksheetsByCategory("sign-language");
  const chart = all.find((w) => w.slug === "asl-alphabet-chart")!;
  const letters = all.filter((w) => /^asl-letter-[a-z]$/.test(w.slug));
  const coloring = all.filter((w) => w.slug.endsWith("-coloring"));
  const matching = all.filter((w) => w.slug.startsWith("asl-matching-"));
  const grid = "mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6";

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", url: BASE_URL },
      { name: "Worksheets", url: `${BASE_URL}/worksheets` },
      { name: "Sign Language (ASL)", url: URL },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: SIGN_WORKSHEETS_TITLE,
      description: SIGN_WORKSHEETS_DESCRIPTION,
      url: URL,
      inLanguage: "en",
      learningResourceType: "Worksheet",
      educationalLevel: "Preschool to Grade 2",
      teaches: "American Sign Language fingerspelling handshapes for the letters A to Z",
      typicalAgeRange: "3-8",
      isAccessibleForFree: true,
      image: BASE_URL + pdfPreview(chart.pdfPath),
    },
  ];

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 py-12 max-[389px]:px-4">
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/">Home</Link> /</li>
          <li><Link href="/worksheets">Worksheets</Link> /</li>
          <li aria-current="page" className="font-bold">Sign Language (ASL)</li>
        </ol>
      </nav>

      <header className="mt-6 max-w-3xl">
        <p className="inline-block rounded-full bg-owl-lilac px-3 py-1 text-sm font-bold text-owl-purple-dark">
          Free · No sound needed · Ages 3–8
        </p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight">ASL Alphabet Worksheets</h1>
        <p className="mt-4 text-lg text-chalkboard/75">
          Printable American Sign Language sheets for Deaf &amp; Hard of Hearing children, non-speaking children and
          their families: the fingerspelling chart, a tracing sheet and a coloring page for every letter, and
          matching pages. Every sheet is free, and none of them asks a child to say anything out loud.
        </p>
        <p className="mt-3">
          New to the handshapes? Start with the{" "}
          <Link href="/sign-language" className="font-bold text-owl-purple-dark underline">ASL alphabet A–Z</Link>,
          where each letter opens up close with how to make it. To practice on screen, play{" "}
          <Link href="/games/match-the-sign" className="font-bold text-owl-purple-dark underline">Match the Sign</Link>.
        </p>
      </header>

      <section aria-labelledby="chart-heading" className="mt-10">
        <h2 id="chart-heading" className="text-2xl font-extrabold">The ASL alphabet chart</h2>
        <p className="mt-1 text-chalkboard/70">All 26 handshapes on one page. Print it for the fridge or the classroom wall.</p>
        <ul className="mt-4 grid max-w-xs gap-4">
          <Card w={chart} big />
        </ul>
      </section>

      <section aria-labelledby="letters-heading" className="mt-12">
        <h2 id="letters-heading" className="text-2xl font-extrabold">A sheet for every letter</h2>
        <p className="mt-1 text-chalkboard/70">
          The big handshape, &quot;A is for Apple&quot; with its picture, how to make the sign, and rows to trace the letter
          and the word.
        </p>
        <MoreGrid id="more-letters" items={letters} className={grid} />
      </section>

      <section aria-labelledby="coloring-heading" className="mt-12">
        <h2 id="coloring-heading" className="text-2xl font-extrabold">Color the sign</h2>
        <p className="mt-1 text-chalkboard/70">
          The handshapes are black line art, so each one is a coloring page: the hand, hollow letters to fill in and the
          word&apos;s picture.
        </p>
        <MoreGrid id="more-coloring" items={coloring} className={grid} />
      </section>

      <section aria-labelledby="matching-heading" className="mt-12">
        <h2 id="matching-heading" className="text-2xl font-extrabold">Matching: hand to letter</h2>
        <p className="mt-1 text-chalkboard/70">
          Five handshapes and five letters per page: draw a line from each hand to its letter. The last page mixes Z
          with the fist letters (M, N, S, T) that are easiest to confuse.
        </p>
        <MoreGrid id="more-matching" items={matching} className={grid} />
      </section>

      <GuideBlocks blocks={CATEGORY_GUIDES_EN["sign-language"]} className="mt-14 max-w-3xl space-y-6 leading-relaxed print:hidden" />
      <p className="mt-8 max-w-3xl text-sm text-chalkboard/60">
        Handshape pictures by{" "}
        <a href={SIGN_CREDITS.original} className="underline" rel="noopener noreferrer" target="_blank">{SIGN_CREDITS.author}</a>, public
        domain, via{" "}
        <a href={SIGN_CREDITS.source} className="underline" rel="noopener noreferrer" target="_blank">Wikimedia Commons</a>.
      </p>
    </main>
  );
}
