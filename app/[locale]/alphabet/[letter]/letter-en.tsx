import Link from "next/link";
import type { Metadata } from "next";
import { getAllLetterSlugs, getLetterContent } from "@/lib/letters-data";
import SpeakButton from "@/components/SpeakButton";
import NoSoundSwap from "@/components/NoSoundSwap";
import { signImage } from "@/lib/sign-language";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { alternatesFor } from "@/lib/i18n/routes";
import { getWorksheetsByLetter } from "@/lib/worksheets-data";
import { getCursiveWorksheetForLetter } from "@/lib/static-worksheets-data";
import WordIllustration from "@/components/WordIllustration";
import { HOW_TO_WRITE, SOUND_WORDS, VOWELS, lookAlikeFor } from "@/lib/letter-writing";
import { LETTER_TEACHING_EN } from "@/lib/letter-teaching-en";

// Lowercase only: "A" and "a" would be the same file on a case-insensitive disk (Windows), and the
// build then kept one of them at random, so the other 404ed on Cloudflare (2026-12-09). The
// middleware 301s an uppercase letter URL to the lowercase one.
/** English letter params: every letter, lowercase. */
export function englishLetterParams(): string[] {
  return getAllLetterSlugs().map((letter) => letter.toLowerCase());
}

export function letterMetadataEn(letter: string): Metadata {
  const content = getLetterContent(letter);
  if (!content) return {};
  const title = `Letter ${content.uppercase} — Sound, Words & Activities`;
  const description = `Teach the letter ${content.uppercase}${content.lowercase}: its sound ${content.ipa || ""}, example words, tracing, and a printable worksheet.`.trim();
  return {
    title,
    description,
    alternates: alternatesFor("en", "/alphabet/[letter]", { letter: content.slug }),
    openGraph: { title, description, url: `https://alphabes.com/alphabet/${content.slug}` },
  };
}

function neighbor(slug: string, dir: -1 | 1): string | null {
  const all = getAllLetterSlugs();
  const idx = all.indexOf(slug);
  const nextIdx = (idx + dir + all.length) % all.length;
  return all[nextIdx] ?? null;
}

export default function LetterEn({ letter }: { letter: string }) {
  // The page only renders letters listed by englishLetterParams().
  const content = getLetterContent(letter)!;

  const prev = neighbor(content.slug, -1);
  const next = neighbor(content.slug, 1);
  const letterWorksheets = getWorksheetsByLetter(content.slug);
  const cursiveWorksheet = getCursiveWorksheetForLetter(content.slug);
  const tracingWorksheet = letterWorksheets.find((w) => w.worksheetType === "tracing");
  const coloringWorksheet = letterWorksheets.find((w) => w.worksheetType === "coloring");

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `Letter ${content.uppercase} lesson`,
    educationalLevel: "Preschool-Kindergarten",
    learningResourceType: "Lesson",
    teaches: `Recognizing and sounding out the letter ${content.uppercase}`,
    isAccessibleForFree: true,
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://alphabes.com" },
    { name: "Alphabet", url: "https://alphabes.com/alphabet" },
    { name: `Letter ${content.uppercase}`, url: `https://alphabes.com/alphabet/${content.slug}` },
  ]);

  const faqJsonLd = content.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60">
        <ol className="flex gap-2">
          <li><Link href="/">Home</Link> /</li>
          <li><Link href="/alphabet">Alphabet</Link> /</li>
          <li aria-current="page" className="font-bold">Letter {content.uppercase}</li>
        </ol>
      </nav>

      <header className="mt-6 flex items-center gap-6">
        <div data-look="letter" className="letter-block bg-crayon-blue w-24 h-24 text-5xl shrink-0">
          {content.uppercase}
        </div>
        <div>
          <h1 className="text-4xl font-extrabold">
            Letter {content.uppercase} {content.lowercase}
          </h1>
          {content.ipa && (
            <p className="mt-1 text-chalkboard/70">
              Sound: {content.phonicsSound} {content.ipa}
            </p>
          )}
        </div>
      </header>

      <p className="mt-4 text-chalkboard/80 max-w-2xl">
        {content.uppercase} is {VOWELS.includes(content.slug) ? "a vowel" : "a consonant"}. Children
        learn three things about it: its name, the sound it makes ({content.ipa}), and how to write
        it in uppercase and lowercase.
        {content.exampleWords.length > 0 && (
          <NoSoundSwap
            sound={` You can hear its sound at the start of ${content.exampleWords
              .slice(0, 2)
              .map((w) => w.word.toLowerCase())
              .join(" and ")}.`}
            noSound={` You can see it at the start of ${content.exampleWords
              .slice(0, 2)
              .map((w) => w.word.toLowerCase())
              .join(" and ")}.`}
          />
        )}
      </p>

      <SpeakButton
        text={content.uppercase}
        className="mt-6 inline-flex items-center gap-2 rounded-block bg-crayon-blue text-paper px-5 py-2.5 font-display font-bold shadow-block hover:shadow-blockHover transition"
        ariaLabel={`Listen and repeat the letter ${content.uppercase}`}
        lookLabel={`Look at the letter ${content.uppercase} and point to it`}
        look='[data-look="letter"]'
        lookExtra={
          <div className="mt-4 flex max-w-md items-center gap-4 rounded-block bg-owl-lilac p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={signImage(content.slug)} alt={`The ASL handshape for the letter ${content.uppercase}`} width={96} height={96} className="h-24 w-24 flex-none rounded-block bg-white object-contain p-1" />
            <p className="text-sm text-chalkboard/80">
              Point to {content.uppercase} and to the pictures below. This is {content.uppercase} in ASL fingerspelling: can you make it with your hand?{" "}
              <Link href="/sign-language" className="font-bold text-crayon-blue underline">ASL alphabet</Link>
            </p>
          </div>
        }
      />

      {content.exampleWords.length > 0 && (
        <section className="mt-10" aria-labelledby="words-heading">
          <h2 id="words-heading" className="text-2xl font-bold">
            Example Words
          </h2>
          <ul className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {content.exampleWords.map((w) => (
              <li
                key={w.word}
                data-look="letter"
                className="flex flex-col items-center rounded-block border border-chalkboard/10 bg-white p-3 text-center shadow-[0_2px_12px_rgba(31,42,68,0.08)] sm:p-4"
              >
                <WordIllustration word={w.word} title={w.imageAlt} className="block h-auto w-full max-w-[9rem]" />
                <p className="mt-3 font-display text-lg font-bold leading-tight">{w.word}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <TeachLetter slug={content.slug} upper={content.uppercase} lower={content.lowercase} />

      <section className="mt-10" aria-labelledby="activities-heading">
        <h2 id="activities-heading" className="text-2xl font-bold">
          Activities
        </h2>
        <div className="mt-4 grid sm:grid-cols-2 gap-4">
          <ActivityCard
            title="Letter Recognition"
            description={`Find every ${content.uppercase} and ${content.lowercase} on the screen.`}
            href="/games/find-the-letter"
          />
          <ActivityCard
            title="Tracing"
            description={`Trace the uppercase and lowercase ${content.uppercase}.`}
            href={tracingWorksheet ? `/worksheets/${tracingWorksheet.slug}` : undefined}
          />
          <ActivityCard
            title="Beginning Sound"
            description={
              <NoSoundSwap
                sound={`Listen and pick the pictures that start with ${content.phonicsSound}.`}
                noSound={`Look at the word and pick the letter it starts with.`}
              />
            }
            href="/games/beginning-sound"
          />
          <ActivityCard
            title="Coloring Worksheet"
            description={`Color a page featuring the letter ${content.uppercase}.`}
            href={coloringWorksheet ? `/worksheets/${coloringWorksheet.slug}` : undefined}
          />
        </div>
      </section>

      <section className="mt-10 rounded-block bg-crayon-green/10 p-6">
        <h2 className="text-2xl font-bold">Printable Worksheet</h2>
        <p className="mt-2 text-chalkboard/70">
          A tracing and coloring worksheet for the letter {content.uppercase}.
        </p>
        <Link
          href={`/worksheets/alphabet#${content.slug}`}
          className="mt-4 inline-block rounded-block bg-chalkboard text-paper font-display font-bold px-5 py-2.5 shadow-block hover:shadow-blockHover transition"
        >
          Get the Worksheet
        </Link>
      </section>

      <section className="mt-10" aria-labelledby="worksheets-heading">
        <h2 id="worksheets-heading" className="text-2xl font-bold">
          Worksheets for Letter {content.uppercase}
        </h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {letterWorksheets.map((w) => (
            <li key={w.slug}>
              <Link
                href={`/worksheets/${w.slug}`}
                className="block rounded-block border border-chalkboard/10 p-3 text-center text-sm font-display font-bold shadow-block hover:border-crayon-blue"
              >
                {w.typeLabel}
              </Link>
            </li>
          ))}
          {cursiveWorksheet && (
            <li key={cursiveWorksheet.slug}>
              <Link
                href={`/worksheets/${cursiveWorksheet.slug}`}
                className="block rounded-block border border-chalkboard/10 p-3 text-center text-sm font-display font-bold shadow-block hover:border-crayon-blue"
              >
                Cursive Writing
              </Link>
            </li>
          )}
        </ul>
      </section>

      {content.faq.length > 0 && (
        <section className="mt-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-bold">
            FAQ
          </h2>
          <dl className="mt-4 space-y-5">
            {content.faq.map((f) => (
              <div key={f.question}>
                <dt className="font-display font-bold">{f.question}</dt>
                <dd className="mt-1 text-chalkboard/70">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <nav aria-label="Letter navigation" className="mt-12 flex justify-between text-sm">
        {prev ? (
          <Link href={`/alphabet/${prev}`} className="font-display font-bold">
            ← Letter {prev.toUpperCase()}
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/alphabet/${next}`} className="font-display font-bold">
            Letter {next.toUpperCase()} →
          </Link>
        ) : <span />}
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}
    </main>
  );
}

/**
 * "How to teach the letter X": the sound (lib/letter-teaching-en.ts), how to
 * write it and the letters it gets mixed up with (lib/letter-writing.ts, the
 * same texts as the worksheet pages), and an activity to do at home.
 */
function TeachLetter({ slug, upper, lower }: { slug: string; upper: string; lower: string }) {
  const teach = LETTER_TEACHING_EN[slug];
  const write = HOW_TO_WRITE[slug];
  const sound = SOUND_WORDS[slug];
  const lookAlikes = [lookAlikeFor(lower), lookAlikeFor(upper)].filter(
    (g, i, all): g is NonNullable<typeof g> => !!g && all.findIndex((o) => o?.id === g.id) === i,
  );
  if (!teach || !write) return null;
  return (
    <section className="mt-10 rounded-block bg-crayon-yellow/15 p-6" aria-labelledby="teach-heading">
      <h2 id="teach-heading" className="text-2xl font-bold">
        How to teach the letter {upper}
      </h2>
      <ol className="mt-4 space-y-5 text-chalkboard/80">
        <li>
          <NoSoundSwap
            sound={
              <>
                <h3 className="font-display font-bold text-chalkboard">1. Say the sound together</h3>
                <p className="mt-1">{teach.say}</p>
              </>
            }
            noSound={
              <>
                <h3 className="font-display font-bold text-chalkboard">1. Look at the letter together</h3>
                <p className="mt-1">
                  Point to {upper} and to the pictures that start with it, and show its ASL handshape for your child
                  to copy. Nothing needs to be said out loud.
                </p>
              </>
            }
          />
          {sound && (
            <p className="mt-2">
              Words that start with this sound: {sound.words.join(", ")}.
              {sound.name && ` In ${sound.name.join(" and ")}, ${upper} says its name instead.`}
              {sound.note && ` ${sound.note}`}
            </p>
          )}
        </li>
        <li>
          <h3 className="font-display font-bold text-chalkboard">2. Show how to write it</h3>
          <p className="mt-1">
            <strong>Uppercase {upper}:</strong> {write.upper}
          </p>
          <p className="mt-1">
            <strong>Lowercase {lower}:</strong> {write.lower}
          </p>
          <p className="mt-2">
            Write it big first, in the air, in sand or with a finger on the table, then on paper.{" "}
            <NoSoundSwap
              sound="Say the steps out loud while your child copies them."
              noSound="Show each step slowly while your child copies them."
            />
          </p>
        </li>
        <li>
          <h3 className="font-display font-bold text-chalkboard">3. Play with it at home</h3>
          <p className="mt-1">{teach.play}</p>
        </li>
        {lookAlikes.map((g) => (
          <li key={g.id}>
            <h3 className="font-display font-bold text-chalkboard">Watch out for {g.title}</h3>
            <p className="mt-1">{g.tip}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ActivityCard({
  title,
  description,
  href,
}: {
  title: string;
  description: React.ReactNode;
  href?: string;
}) {
  const content = (
    <>
      <p className="font-display font-bold">{title}</p>
      <p className="mt-1 text-sm text-chalkboard/70">{description}</p>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="block rounded-block border border-chalkboard/10 p-4 shadow-block hover:border-crayon-blue hover:shadow-blockHover transition"
      >
        {content}
      </Link>
    );
  }

  return <div className="rounded-block border border-chalkboard/10 p-4">{content}</div>;
}
