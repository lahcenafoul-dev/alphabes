import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { worksheetCategories, getWorksheetCategory } from "@/lib/worksheet-categories";
import { getAllLetterSlugs } from "@/lib/letters-data";
import { WORKSHEET_TYPES, getWorksheetTypeByCategorySlug } from "@/lib/worksheet-types";
import {
  getWorksheetBySlug,
  getAllWorksheetSlugs,
  getWorksheetsByType,
  getRelatedWorksheets,
  getAdjacentWorksheetInType,
} from "@/lib/worksheets-data";
import { buildBreadcrumbJsonLd, buildLearningResourceJsonLd } from "@/lib/json-ld";
import WordIllustration from "@/components/WordIllustration";
import PdfDownloadButton from "@/components/worksheets/PdfDownloadButton";
import PrintButton from "@/components/worksheets/PrintButton";
import StaticWorksheetButtons from "@/components/worksheets/StaticWorksheetButtons";
import SignWorksheetsHub, { SIGN_WORKSHEETS_DESCRIPTION, SIGN_WORKSHEETS_TITLE } from "@/components/sign-language/SignWorksheetsHub";
import { aslShareImage } from "@/lib/sign-language";
import { getStaticPdfOverride } from "@/lib/static-pdf-overrides";
import { THUMB_WIDTH, pdfPreview, previewThumb } from "@/lib/preview-thumb";
import { letterHowTo, staticHowTo } from "@/lib/worksheet-howto";
import { staticWorksheetCategories, getStaticWorksheetCategory } from "@/lib/static-worksheet-categories";
import { getStaticWorksheetBySlug, getStaticWorksheetsByCategory, getAllStaticWorksheetSlugs } from "@/lib/static-worksheets-data";
import GuideBlocks from "@/components/GuideBlocks";
import { CATEGORY_GUIDES_EN } from "@/lib/category-guides-en";
import { letterGuide, type GuideBlock, type Inline } from "@/lib/worksheet-letter-guide";

const BASE_URL = "https://alphabes.com";

export function englishCategoryParams(): string[] {
  return [
    ...worksheetCategories.map((c) => c.slug),
    ...WORKSHEET_TYPES.map((t) => t.categorySlug),
    ...getAllWorksheetSlugs(),
    ...staticWorksheetCategories.map((c) => c.slug),
    ...getAllStaticWorksheetSlugs(),
  ];
}

export function categoryMetadataEn(slug: string): Metadata {

  const pillar = getWorksheetCategory(slug);
  if (pillar) {
    return {
      title: `${pillar.name} Worksheets`,
      description: pillar.description,
      alternates: { canonical: `${BASE_URL}/worksheets/${pillar.slug}` },
    };
  }

  const type = getWorksheetTypeByCategorySlug(slug);
  if (type) {
    return {
      title: `${type.label} Worksheets A-Z | Free Printable PDFs`,
      description: type.longDescription,
      alternates: { canonical: `${BASE_URL}/worksheets/${type.categorySlug}` },
      openGraph: { title: type.label, description: type.longDescription, url: `${BASE_URL}/worksheets/${type.categorySlug}` },
    };
  }

  const worksheet = getWorksheetBySlug(slug);
  if (worksheet) {
    const staticPdf = getStaticPdfOverride(worksheet.slug);
    return {
      title: worksheet.seoTitle,
      description: worksheet.description,
      alternates: { canonical: `${BASE_URL}/worksheets/${worksheet.slug}` },
      openGraph: {
        title: worksheet.seoTitle,
        description: worksheet.description,
        url: `${BASE_URL}/worksheets/${worksheet.slug}`,
        ...(staticPdf && { images: [BASE_URL + pdfPreview(staticPdf)] }),
      },
    };
  }

  // The ASL hub (English only) has its own title and view.
  if (slug === "sign-language") {
    return {
      title: SIGN_WORKSHEETS_TITLE,
      description: SIGN_WORKSHEETS_DESCRIPTION,
      alternates: { canonical: `${BASE_URL}/worksheets/sign-language` },
      openGraph: { title: SIGN_WORKSHEETS_TITLE, description: SIGN_WORKSHEETS_DESCRIPTION, url: `${BASE_URL}/worksheets/sign-language`, images: [aslShareImage("asl-worksheets", "Free ASL Worksheets, with five ASL handshapes and their letters")] },
    };
  }

  const staticCategory = getStaticWorksheetCategory(slug);
  if (staticCategory) {
    return {
      title: `${staticCategory.name} Worksheets`,
      description: staticCategory.description,
      alternates: { canonical: `${BASE_URL}/worksheets/${staticCategory.slug}` },
    };
  }

  const staticWorksheet = getStaticWorksheetBySlug(slug);
  if (staticWorksheet) {
    return {
      title: staticWorksheet.seoTitle,
      description: staticWorksheet.description,
      alternates: { canonical: `${BASE_URL}/worksheets/${staticWorksheet.slug}` },
      openGraph: {
        title: staticWorksheet.seoTitle,
        description: staticWorksheet.description,
        url: `${BASE_URL}/worksheets/${staticWorksheet.slug}`,
        images: [BASE_URL + pdfPreview(staticWorksheet.pdfPath)],
      },
    };
  }

  return {};
}

export default function CategoryEn({ slug }: { slug: string }) {

  const pillar = getWorksheetCategory(slug);
  if (pillar) return <PillarCategoryView category={pillar} />;

  const type = getWorksheetTypeByCategorySlug(slug);
  if (type) return <TypeCategoryView typeId={type.id} />;

  const worksheet = getWorksheetBySlug(slug);
  if (worksheet) return <WorksheetDetailView slug={slug} />;

  if (slug === "sign-language") return <SignWorksheetsHub />;
  const staticCategory = getStaticWorksheetCategory(slug);
  if (staticCategory) return <StaticCategoryView category={staticCategory} />;

  const staticWorksheet = getStaticWorksheetBySlug(slug);
  if (staticWorksheet) return <StaticWorksheetDetailView slug={slug} />;

  notFound();
}

// ---------- Shared "related categories" + FAQ block for all three category views ----------

const PILLAR_CATEGORY_LINKS = worksheetCategories.map((c) => ({ slug: c.slug, name: c.name }));

/** The sheet a pillar page's letter tiles open (SEO phase 4): the one that matches the page. */
export const PILLAR_SHEET: Record<string, string> = {
  alphabet: "recognition",
  tracing: "tracing",
  phonics: "matching",
  "beginning-sounds": "beginning-sounds",
  coloring: "coloring",
  handwriting: "writing-practice",
};

function CategoryExtras({ currentSlug }: { currentSlug: string }) {
  const relatedPillars = PILLAR_CATEGORY_LINKS.filter((c) => c.slug !== currentSlug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are these worksheets free to download and print?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Every worksheet on this page can be previewed, printed, and downloaded as a PDF at no cost.",
        },
      },
      {
        "@type": "Question",
        name: "What age are these worksheets designed for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most worksheets here suit preschool and kindergarten-aged children, roughly ages 3 to 6, though some also work well for early elementary practice.",
        },
      },
    ],
  };

  return (
    <>
      <GuideBlocks blocks={CATEGORY_GUIDES_EN[currentSlug] ?? []} className="mt-12 max-w-3xl space-y-6 leading-relaxed print:hidden" />
      <section className="mt-12 print:hidden" aria-labelledby="related-categories-heading">
        <h2 id="related-categories-heading" className="text-xl font-bold">
          Explore More Worksheet Categories
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {relatedPillars.map((c) => (
            <li key={c.slug}>
              <Link href={`/worksheets/${c.slug}`} className="rounded-block border border-chalkboard/15 px-3 py-1.5 text-sm font-bold hover:border-crayon-blue">
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/worksheets" className="rounded-block bg-crayon-blue/10 text-crayon-blue px-3 py-1.5 text-sm font-bold hover:bg-crayon-blue/20">
              Browse all worksheets →
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-10 print:hidden" aria-labelledby="category-faq-heading">
        <h2 id="category-faq-heading" className="text-xl font-bold">
          FAQ
        </h2>
        <dl className="mt-4 space-y-4">
          {faqJsonLd.mainEntity.map((item) => (
            <div key={item.name}>
              <dt className="font-display font-bold">{item.name}</dt>
              <dd className="mt-1 text-chalkboard/70">{item.acceptedAnswer.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}

// ---------- Pillar category view (existing behavior, unchanged) ----------

function PillarCategoryView({ category }: { category: NonNullable<ReturnType<typeof getWorksheetCategory>> }) {
  const letters = getAllLetterSlugs();

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60">
        <ol className="flex gap-2">
          <li><Link href="/">Home</Link> /</li>
          <li><Link href="/worksheets">Worksheets</Link> /</li>
          <li aria-current="page" className="font-bold">{category.name}</li>
        </ol>
      </nav>

      <h1 className="mt-4 text-4xl font-extrabold">{category.name} Worksheets</h1>
      <p className="mt-2 text-chalkboard/70 max-w-2xl">{category.description}</p>

      <ul className="mt-10 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {letters.map((letter) => (
          <Link
            key={letter}
            id={letter}
            href={`/worksheets/letter-${letter}-${PILLAR_SHEET[category.slug] ?? "tracing"}`}
            className="rounded-block border border-chalkboard/10 p-4 text-center shadow-block scroll-mt-20"
          >
            <div className="letter-block bg-crayon-blue aspect-square text-xl mx-auto mb-2">
              {letter.toUpperCase()}
            </div>
            <p className="text-sm font-display font-bold">Letter {letter.toUpperCase()}</p>
            <span className="mt-1 inline-block rounded-full bg-crayon-green/20 text-crayon-green px-2 py-0.5 text-xs font-bold">
              Free
            </span>
          </Link>
        ))}
      </ul>

      <CategoryExtras currentSlug={category.slug} />
    </main>
  );
}

// ---------- Worksheet-type category view (new) ----------

function TypeCategoryView({ typeId }: { typeId: (typeof WORKSHEET_TYPES)[number]["id"] }) {
  const type = WORKSHEET_TYPES.find((t) => t.id === typeId)!;
  const items = getWorksheetsByType(typeId);

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60">
        <ol className="flex gap-2">
          <li><Link href="/">Home</Link> /</li>
          <li><Link href="/worksheets">Worksheets</Link> /</li>
          <li aria-current="page" className="font-bold">{type.label}</li>
        </ol>
      </nav>

      <h1 className="mt-4 text-4xl font-extrabold">{type.label} Worksheets (A-Z)</h1>
      <p className="mt-2 text-chalkboard/70 max-w-2xl">{type.longDescription}</p>
      <Link
        href={`/worksheets/bundles/${type.categorySlug}-bundle`}
        className="mt-4 inline-block rounded-block bg-crayon-purple text-white font-display font-bold px-5 py-2.5 shadow-block hover:shadow-blockHover transition"
      >
        Download all {items.length} as one bundle →
      </Link>

      <ul className="mt-10 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {items.map((w) => (
          <Link key={w.slug} href={`/worksheets/${w.slug}`} className="rounded-block border border-chalkboard/10 p-4 text-center shadow-block">
            <div className="letter-block bg-crayon-blue aspect-square text-xl mx-auto mb-2">{w.uppercase}</div>
            <p className="text-sm font-display font-bold">Letter {w.uppercase}</p>
          </Link>
        ))}
      </ul>

      <CategoryExtras currentSlug={type.categorySlug} />
    </main>
  );
}

// ---------- Individual worksheet detail view (new) ----------

function WorksheetDetailView({ slug }: { slug: string }) {
  const worksheet = getWorksheetBySlug(slug);
  if (!worksheet) return notFound();

  const type = WORKSHEET_TYPES.find((t) => t.id === worksheet.worksheetType)!;
  const related = getRelatedWorksheets(worksheet);
  const prev = getAdjacentWorksheetInType(worksheet, -1);
  const next = getAdjacentWorksheetInType(worksheet, 1);
  const staticPdf = getStaticPdfOverride(worksheet.slug);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: BASE_URL },
    { name: "Worksheets", url: `${BASE_URL}/worksheets` },
    { name: type.label, url: `${BASE_URL}/worksheets/${type.categorySlug}` },
    { name: worksheet.title, url: `${BASE_URL}/worksheets/${worksheet.slug}` },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    title: worksheet.title,
    description: worksheet.description,
    url: `${BASE_URL}/worksheets/${worksheet.slug}`,
    skills: worksheet.skills,
    ageLevelLabel: worksheet.ageLevelLabel,
    ...(staticPdf && { image: BASE_URL + pdfPreview(staticPdf) }),
  });

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60 print:hidden">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/">Home</Link> /</li>
          <li><Link href="/worksheets">Worksheets</Link> /</li>
          <li><Link href={`/worksheets/${type.categorySlug}`}>{type.label}</Link> /</li>
          <li aria-current="page" className="font-bold">Letter {worksheet.uppercase}</li>
        </ol>
      </nav>

      <h1 className="mt-4 text-4xl font-extrabold">{worksheet.title}</h1>
      <p className="mt-2 text-chalkboard/70 max-w-2xl">{type.shortDescription}</p>

      <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm print:hidden">
        <InfoItem label="Letter" value={`${worksheet.uppercase}${worksheet.lowercase}`} />
        <InfoItem label="Type" value={worksheet.typeLabel} />
        <InfoItem label="Age level" value={worksheet.ageLevelLabel} />
        <InfoItem label="Difficulty" value={worksheet.difficulty} />
      </dl>

      <div className="mt-6 flex flex-wrap gap-2 print:hidden">
        {worksheet.skills.map((skill) => (
          <span key={skill} className="rounded-full bg-crayon-blue/10 text-crayon-blue px-3 py-1 text-xs font-bold">
            {skill}
          </span>
        ))}
      </div>

      <section
        className="worksheet-preview mt-8 rounded-block border border-chalkboard/20 p-8 text-center print:border-none print:rounded-none"
        aria-label="Worksheet preview"
      >
        <p className="text-sm font-bold text-chalkboard/60 print:hidden">Preview</p>
        {staticPdf ? (
          <WorksheetPreviewImage pdf={staticPdf} title={worksheet.title} />
        ) : (
          // Made in the browser (jsPDF): this section is also what prints.
          <div className="mt-4 flex items-center justify-center gap-8">
            <div className="text-7xl font-extrabold text-crayon-blue/30 select-none">
              {worksheet.uppercase}{worksheet.lowercase}
            </div>
            <WordIllustration word={worksheet.primaryWord} className="h-28 w-28" />
          </div>
        )}
        <p className="mt-4 text-lg font-display font-bold">{worksheet.primaryWord}</p>
        <p className="mt-2 text-chalkboard/70 max-w-md mx-auto">{worksheet.instructions}</p>
      </section>

      <div className="mt-6 flex flex-wrap gap-4 print:hidden">
        <PrintButton staticPdfUrl={staticPdf} />
        <PdfDownloadButton worksheet={worksheet} />
      </div>

      <HowToUse text={letterHowTo(worksheet.letter)} />

      {worksheet.worksheetType === "tracing" && (
        <p className="mt-4 text-sm text-chalkboard/60 print:hidden">
          Prefer an interactive version?{" "}
          <Link href="/games/letter-tracing" className="font-bold underline">
            Try the online tracing tool
          </Link>
          .
        </p>
      )}

      <GuideBlocks blocks={letterGuide(worksheet.worksheetType, worksheet.letter)} />

      <section className="mt-12 print:hidden" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-xl font-bold">
          More Letter {worksheet.uppercase} Worksheets
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {related.map((w) => (
            <li key={w.slug}>
              <Link href={`/worksheets/${w.slug}`} className="rounded-block border border-chalkboard/15 px-3 py-1.5 text-sm font-bold hover:border-crayon-blue">
                {w.typeLabel}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href={`/alphabet/${worksheet.letter}`} className="font-bold underline">
            Back to the Letter {worksheet.uppercase} page
          </Link>
        </p>
      </section>

      <nav className="mt-12 flex justify-between text-sm print:hidden" aria-label="Other letters, same worksheet type">
        {prev ? (
          <Link href={`/worksheets/${prev.slug}`} className="font-display font-bold">
            ← Letter {prev.uppercase} {type.label}
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/worksheets/${next.slug}`} className="font-display font-bold">
            Letter {next.uppercase} {type.label} →
          </Link>
        ) : <span />}
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceJsonLd) }} />
    </main>
  );
}

// ---------- Static-worksheet category view (Mechanism B, new) ----------

function StaticCategoryView({ category }: { category: NonNullable<ReturnType<typeof getStaticWorksheetCategory>> }) {
  const items = getStaticWorksheetsByCategory(category.slug);

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60">
        <ol className="flex gap-2">
          <li><Link href="/">Home</Link> /</li>
          <li><Link href="/worksheets">Worksheets</Link> /</li>
          <li aria-current="page" className="font-bold">{category.name}</li>
        </ol>
      </nav>

      <h1 className="mt-4 text-4xl font-extrabold">{category.name} Worksheets</h1>
      <p className="mt-2 text-chalkboard/70 max-w-2xl">{category.description}</p>

      <ul className="mt-10 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {items.map((w) => (
          <Link key={w.slug} href={`/worksheets/${w.slug}`} className="rounded-block border border-chalkboard/10 p-4 text-center shadow-block">
            <div className="letter-block bg-crayon-blue aspect-square text-xl mx-auto mb-2">{w.previewLabel}</div>
            <p className="text-sm font-display font-bold">{w.title}</p>
          </Link>
        ))}
      </ul>

      <CategoryExtras currentSlug={category.slug} />
    </main>
  );
}

// ---------- Static-worksheet detail view (Mechanism B, new) ----------

function StaticWorksheetDetailView({ slug }: { slug: string }) {
  const worksheet = getStaticWorksheetBySlug(slug);
  if (!worksheet) return notFound();

  const category = getStaticWorksheetCategory(worksheet.categorySlug)!;
  const related = getStaticWorksheetsByCategory(worksheet.categorySlug).filter((w) => w.slug !== worksheet.slug);
  const cursiveLetter = worksheet.slug.match(/^letter-([a-z])-cursive$/)?.[1];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: BASE_URL },
    { name: "Worksheets", url: `${BASE_URL}/worksheets` },
    { name: category.name, url: `${BASE_URL}/worksheets/${category.slug}` },
    { name: worksheet.title, url: `${BASE_URL}/worksheets/${worksheet.slug}` },
  ]);
  const learningResourceJsonLd = buildLearningResourceJsonLd({
    title: worksheet.title,
    description: worksheet.description,
    url: `${BASE_URL}/worksheets/${worksheet.slug}`,
    skills: worksheet.skills,
    ageLevelLabel: worksheet.ageLevelLabel,
    image: BASE_URL + pdfPreview(worksheet.pdfPath),
  });

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60 print:hidden">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/">Home</Link> /</li>
          <li><Link href="/worksheets">Worksheets</Link> /</li>
          <li><Link href={`/worksheets/${category.slug}`}>{category.name}</Link> /</li>
          <li aria-current="page" className="font-bold">{worksheet.previewLabel}</li>
        </ol>
      </nav>

      <h1 className="mt-4 text-4xl font-extrabold">{worksheet.title}</h1>
      <p className="mt-2 text-chalkboard/70 max-w-2xl">{worksheet.description}</p>

      <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm print:hidden">
        <InfoItem label="Category" value={category.name} />
        <InfoItem label="Age level" value={worksheet.ageLevelLabel} />
        <InfoItem label="Difficulty" value={worksheet.difficulty} />
      </dl>

      <div className="mt-6 flex flex-wrap gap-2 print:hidden">
        {worksheet.skills.map((skill) => (
          <span key={skill} className="rounded-full bg-crayon-blue/10 text-crayon-blue px-3 py-1 text-xs font-bold">
            {skill}
          </span>
        ))}
      </div>

      <section
        className="worksheet-preview mt-8 rounded-block border border-chalkboard/20 p-8 text-center print:border-none print:rounded-none"
        aria-label="Worksheet preview"
      >
        <p className="text-sm font-bold text-chalkboard/60 print:hidden">Preview</p>
        <WorksheetPreviewImage pdf={worksheet.pdfPath} title={worksheet.title} />
      </section>

      <StaticWorksheetButtons pdfUrl={worksheet.pdfPath} slug={worksheet.slug} />

      <HowToUse text={staticHowTo(worksheet.slug)} />

      {cursiveLetter && <GuideBlocks blocks={letterGuide("cursive", cursiveLetter)} />}

      <section className="mt-12 print:hidden" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-xl font-bold">
          More {category.name} Worksheets
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {related.map((w) => (
            <li key={w.slug}>
              <Link href={`/worksheets/${w.slug}`} className="rounded-block border border-chalkboard/15 px-3 py-1.5 text-sm font-bold hover:border-crayon-blue">
                {w.previewLabel}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceJsonLd) }} />
    </main>
  );
}

function WorksheetPreviewImage({ pdf, title }: { pdf: string; title: string }) {
  const src = pdfPreview(pdf);
  return (
    // Pre-rendered from the PDF (npm run previews:en); image optimization
    // isn't set up on Workers, so a plain <img> with a smaller copy.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={`${previewThumb(src)} ${THUMB_WIDTH}w, ${src} 476w`}
      sizes="(min-width: 640px) 476px, 90vw"
      alt={`Preview of the worksheet: ${title}`}
      width={476}
      height={616}
      className="mx-auto mt-4 h-auto w-full max-w-[476px] rounded-block border border-chalkboard/10 bg-white"
    />
  );
}

function HowToUse({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <section className="mt-8 rounded-block bg-crayon-yellow/15 p-6 print:hidden" aria-labelledby="how-to-heading">
      <h2 id="how-to-heading" className="font-display font-bold text-lg">
        How to use this worksheet
      </h2>
      <p className="mt-2 text-chalkboard/80">{text}</p>
    </section>
  );
}

// Per-letter text under "How to use this worksheet" (lib/worksheet-letter-guide.ts).
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-block border border-chalkboard/10 p-3">
      <dt className="text-xs uppercase tracking-wide text-chalkboard/50">{label}</dt>
      <dd className="mt-1 font-display font-bold capitalize">{value}</dd>
    </div>
  );
}
