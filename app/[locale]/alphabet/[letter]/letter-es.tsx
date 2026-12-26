import type { Metadata } from "next";
import LetterTeachingSection from "@/components/LetterTeachingSection";
import { LETTER_TEACHING_ES } from "@/lib/letter-teaching";
import { Link } from "@/i18n/navigation";
import ListenButton from "@/components/ListenButton";
import { FicheCard } from "@/components/fiches/FicheParts";
import { fichasForLetter, getFichaCategory } from "@/lib/fichas-es";
import { cursivaFont } from "@/lib/fonts/cursive-es";
import { absoluteUrl, alternatesFor } from "@/lib/i18n/routes";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { letterMetaEs } from "@/lib/seo/letter-meta";
import {
  TILDE_SLUG,
  getSpanishLetter,
  spanishNeighbors,
  type SpanishLetter,
  type SpanishWord,
} from "@/lib/letters-es";
import WordIllustration from "@/components/WordIllustration";
import { InlineIcon } from "@/components/UiIcon";

// The syllable page (lib/silabas-es.ts) that practises each letter.
const SYLLABLE_PAGE: Record<string, { skill: string; label: string }> = {
  a: { skill: "vocales", label: "Las vocales" },
  e: { skill: "vocales", label: "Las vocales" },
  i: { skill: "vocales", label: "Las vocales" },
  o: { skill: "vocales", label: "Las vocales" },
  u: { skill: "vocales", label: "Las vocales" },
  b: { skill: "b-y-v", label: "La b y la v" },
  v: { skill: "b-y-v", label: "La b y la v" },
  c: { skill: "ca-co-cu-que-qui", label: "ca, co, cu, que, qui" },
  k: { skill: "ca-co-cu-que-qui", label: "ca, co, cu, que, qui" },
  q: { skill: "ca-co-cu-que-qui", label: "ca, co, cu, que, qui" },
  s: { skill: "ce-ci-y-z", label: "La c suave, la s y la z" },
  z: { skill: "ce-ci-y-z", label: "La c suave, la s y la z" },
  g: { skill: "ga-go-gu-gue-gui", label: "ga, go, gu, gue, gui" },
  j: { skill: "ge-gi-y-j", label: "ge, gi y la j" },
  h: { skill: "h-muda", label: "La h muda" },
  l: { skill: "ll-y-y", label: "La ll y la y" },
  y: { skill: "ll-y-y", label: "La ll y la y" },
  r: { skill: "r-y-rr", label: "La r y la rr" },
  enie: { skill: "enie", label: "Las sílabas con ñ" },
  x: { skill: "x", label: "Los sonidos de la x" },
};

/** «be» (also «be larga», «be grande»): the name line under the title. */
function nameLine(l: SpanishLetter): string {
  const others = l.otherNames?.length ? ` (también: ${l.otherNames.map((n) => `«${n}»`).join(", ")})` : "";
  return `«${l.name}»${others}`;
}

export function letterMetadataEs(param: string): Metadata {
  const l = getSpanishLetter(param);
  if (!l) return {};
  const { title, description } = letterMetaEs(l);
  const url = absoluteUrl("es", "/alphabet/[letter]", { letter: l.slug });
  return {
    title,
    description,
    alternates: alternatesFor("es", "/alphabet/[letter]", { letter: l.slug }),
    openGraph: { title, description, url },
  };
}

const primaryButton =
  "inline-flex items-center gap-2 rounded-block bg-crayon-blue text-paper px-5 py-2.5 font-display font-bold shadow-block hover:shadow-blockHover transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crayon-blue";
const secondaryButton =
  "inline-flex items-center gap-2 rounded-block border-2 border-chalkboard/20 bg-paper px-5 py-2.5 font-display font-bold hover:border-crayon-blue transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crayon-blue";

// Example word cards: pure white, so the cartoons (white background) sit on
// them with no visible edge; a soft shadow around the card, nothing behind
// the picture.
const wordCard =
  "flex flex-col items-center rounded-block border border-chalkboard/10 bg-white p-3 text-center shadow-[0_2px_12px_rgba(31,42,68,0.08)] sm:p-4";
const wordPicture = "block h-auto w-full max-w-[9rem]";

function WordCard({ w }: { w: SpanishWord }) {
  return (
    <li className={wordCard}>
      <WordIllustration word={w.word} picture={w.picture} className={wordPicture} />
      <p className="mt-3 font-display text-lg font-bold leading-tight">{w.word}</p>
      <p className="text-sm text-chalkboard/75">{w.withArticle}</p>
      <ListenButton
        locale="es"
        text={w.withArticle}
        ariaLabel={`Escuchar: ${w.withArticle}`}
        className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#1F6FB8] underline underline-offset-2"
      >
        <InlineIcon name="listen" />
        Escuchar
      </ListenButton>
    </li>
  );
}

export default function LetterEs({ letter }: { letter: string }) {
  // The page only renders letters listed by spanishLetterParams().
  const l = getSpanishLetter(letter)!;
  const { prev, next } = spanishNeighbors(l.slug);
  const url = absoluteUrl("es", "/alphabet/[letter]", { letter: l.slug });
  const related = (l.related ?? []).map((slug) => (slug === TILDE_SLUG ? null : getSpanishLetter(slug)!));
  const faq = [{ question: `¿Cómo suena la letra ${l.upper}?`, answer: l.sound }, l.faq];
  const syllables = SYLLABLE_PAGE[l.slug] ?? { skill: "silabas-directas", label: "Las sílabas directas" };

  const lessonJsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `La letra ${l.upper}`,
    inLanguage: "es",
    educationalLevel: "Preescolar",
    learningResourceType: "Lesson",
    teaches: `Reconocer la letra ${l.upper}, su nombre, su sonido y sus sílabas`,
    isAccessibleForFree: true,
  };
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Inicio", url: absoluteUrl("es", "/") },
    { name: "Abecedario", url: absoluteUrl("es", "/alphabet") },
    { name: `Letra ${l.upper}`, url },
  ]);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label="Ruta de navegación" className="text-sm text-chalkboard/60">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/">Inicio</Link> /</li>
          <li><Link href="/alphabet">Abecedario</Link> /</li>
          <li aria-current="page" className="font-bold">Letra {l.upper}</li>
        </ol>
      </nav>

      <header className="mt-6 flex flex-wrap items-center gap-6">
        <div className="letter-block bg-crayon-blue w-24 h-24 text-5xl shrink-0">{l.upper}</div>
        <div>
          <h1 className="text-4xl font-extrabold">
            La letra {l.upper} {l.lower}
          </h1>
          <p className="mt-1 text-chalkboard/70">
            Se llama {nameLine(l)} · Sonido: {l.ipa} · {l.kind === "vocal" ? "una vocal" : "una consonante"}
          </p>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap gap-3">
        <ListenButton locale="es" text={l.nameSpoken} rate={0.7} className={primaryButton}>
          <InlineIcon name="listen" />
          El nombre de la letra
        </ListenButton>
        <ListenButton locale="es" text={l.soundSpoken} rate={0.75} className={secondaryButton}>
          <InlineIcon name="listen" />
          {l.kind === "vocal" ? "El sonido" : "Sus sílabas"}
        </ListenButton>
      </div>

      <p className="mt-6 text-lg text-chalkboard/80 max-w-2xl">{l.sound}</p>

      <section className="mt-10" aria-labelledby="forms-heading">
        <h2 id="forms-heading" className="text-2xl font-bold">
          Tres maneras de escribirla
        </h2>
        <ul className="mt-4 grid grid-cols-3 gap-4 max-w-xl">
          <li className="rounded-block border border-chalkboard/10 bg-paper p-4 text-center shadow-block">
            <span className="block text-5xl font-extrabold">{l.upper}</span>
            <span className="mt-2 block text-sm text-chalkboard/70">Mayúscula</span>
          </li>
          <li className="rounded-block border border-chalkboard/10 bg-paper p-4 text-center shadow-block">
            <span className="block text-5xl font-extrabold">{l.lower}</span>
            <span className="mt-2 block text-sm text-chalkboard/70">Minúscula</span>
          </li>
          <li className="rounded-block border border-chalkboard/10 bg-paper p-4 text-center shadow-block">
            <span className={`block text-4xl leading-[3rem] ${cursivaFont.className}`}>
              {l.upper} {l.lower}
            </span>
            <span className="mt-2 block text-sm text-chalkboard/70">Cursiva</span>
          </li>
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="words-heading">
        <h2 id="words-heading" className="text-2xl font-bold">
          Palabras con {l.upper}
        </h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {l.words.map((w) => (
            <WordCard key={w.word} w={w} />
          ))}
        </ul>
        {l.wordsInside && (
          <>
            <h3 className="mt-6 font-display font-bold text-lg">También dentro de las palabras</h3>
            <ul className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {l.wordsInside.map((w) => (
                <WordCard key={w.word} w={w} />
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="mt-10 rounded-block bg-crayon-yellow/15 p-6" aria-labelledby="tip-heading">
        <h2 id="tip-heading" className="text-2xl font-bold">
          Para mamá y papá
        </h2>
        <p className="mt-2 text-chalkboard/80">{l.tip}</p>
      </section>

      <LetterTeachingSection locale="es" upper={l.upper} lower={l.lower} teach={LETTER_TEACHING_ES[l.slug]} />

      <section className="mt-10" aria-labelledby="practice-heading">
        <h2 id="practice-heading" className="text-2xl font-bold">
          A practicar
        </h2>
        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <Link
            href={{ pathname: "/alphabet/[letter]/worksheet", params: { letter: l.slug } }}
            className="block rounded-block border border-chalkboard/10 p-4 shadow-block hover:border-crayon-blue hover:shadow-blockHover transition"
          >
            <p className="font-display font-bold"><InlineIcon name="pencil" />Trazar la letra {l.upper}</p>
            <p className="mt-1 text-sm text-chalkboard/70">
              En la pantalla, con el dedo o el ratón, en letra script o cursiva.
            </p>
          </Link>
          <Link
            href="/flashcards"
            className="block rounded-block border border-chalkboard/10 p-4 shadow-block hover:border-crayon-blue hover:shadow-blockHover transition"
          >
            <p className="font-display font-bold"><InlineIcon name="image" />Las tarjetas del abecedario</p>
            <p className="mt-1 text-sm text-chalkboard/70">Todas las palabras de la A a la Z, con dibujos, para escuchar.</p>
          </Link>
          <Link
            href={{ pathname: "/games/[slug]", params: { slug: "encuentra-la-letra" } }}
            className="block rounded-block border border-chalkboard/10 p-4 shadow-block hover:border-crayon-blue hover:shadow-blockHover transition"
          >
            <p className="font-display font-bold"><InlineIcon name="search" />Juego: Encuentra la letra</p>
            <p className="mt-1 text-sm text-chalkboard/70">Un juego gratis para reconocer las letras, en mayúsculas o en minúsculas.</p>
          </Link>
          <Link
            href={{ pathname: "/phonics/[skill]", params: { skill: syllables.skill } }}
            className="block rounded-block border border-chalkboard/10 p-4 shadow-block hover:border-crayon-blue hover:shadow-blockHover transition"
          >
            <p className="font-display font-bold"><InlineIcon name="speak" />A leer: {syllables.label}</p>
            <p className="mt-1 text-sm text-chalkboard/70">Sílabas para escuchar, palabras y una oración para leer.</p>
          </Link>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="fichas-heading">
        <h2 id="fichas-heading" className="text-2xl font-bold">
          Las fichas para imprimir
        </h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {fichasForLetter(l.slug).map((f) => (
            <FicheCard key={f.slug} fiche={{ ...f, label: getFichaCategory(f.category)!.name }} locale="es" />
          ))}
        </ul>
        <Link
          href={{ pathname: "/worksheets/bundles/[bundleSlug]", params: { bundleSlug: `paquete-letra-${l.slug}` } }}
          className="mt-4 inline-block font-display font-bold text-crayon-purple hover:underline"
        >
          Todas las fichas de la letra {l.upper} en un solo PDF →
        </Link>
      </section>

      {related.length > 0 && (
        <section className="mt-10" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-2xl font-bold">
            Descubre también
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r?.slug ?? TILDE_SLUG}>
                <Link
                  href={{ pathname: "/alphabet/[letter]", params: { letter: r?.slug ?? TILDE_SLUG } }}
                  className="inline-block rounded-block border border-chalkboard/15 px-4 py-2 font-display font-bold hover:border-crayon-blue transition-colors"
                >
                  {r ? `La letra ${r.upper}` : "La tilde y la diéresis"}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl font-bold">
          Preguntas frecuentes
        </h2>
        <dl className="mt-4 space-y-5">
          {faq.map((f) => (
            <div key={f.question}>
              <dt className="font-display font-bold">{f.question}</dt>
              <dd className="mt-1 text-chalkboard/70">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav aria-label="Letra anterior y siguiente" className="mt-12 flex justify-between text-sm">
        <Link href={{ pathname: "/alphabet/[letter]", params: { letter: prev.slug } }} className="font-display font-bold">
          ← Letra {prev.upper}
        </Link>
        <Link href={{ pathname: "/alphabet/[letter]", params: { letter: next.slug } }} className="font-display font-bold">
          Letra {next.upper} →
        </Link>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lessonJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </main>
  );
}
