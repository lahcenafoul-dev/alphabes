import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SignCardGrid, { Handshape } from "@/components/sign-language/SignCardGrid";
import { buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { alternatesFor } from "@/lib/i18n/routes";
import { initLocale, type LocaleParams } from "@/lib/i18n/server";
import { SIGN_CREDITS, SIGN_LETTERS, aslShareImage, signImage } from "@/lib/sign-language";
import { aslPosts } from "@/lib/blog-posts-asl";
import { withSocialMetadata } from "@/lib/social-metadata";

// ASL fingerspelling A–Z, free, for Deaf & Hard of Hearing and non-speaking
// children (ages 3–8) and their families. English only: the page isn't in
// the French, Spanish or Portuguese page lists, so the middleware 404s
// /fr/sign-language and the others, and nothing in those languages links here.
const BASE_URL = "https://alphabes.com";
const URL = `${BASE_URL}/sign-language`;

const title = "ASL Alphabet for Kids: Free Fingerspelling Chart | AlphaBes";
// Social cards have room for the longer title.
const ogTitle = "ASL Alphabet for Kids – Free Fingerspelling Chart, Games & Worksheets | AlphaBes";
const description =
  "Free ASL alphabet chart for kids: learn fingerspelling A–Z with each handshape, its letter and a picture word. No sound needed.";

async function pageMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  initLocale((await params).locale);
  return {
    title,
    description,
    alternates: alternatesFor("en", "/sign-language"),
    openGraph: {
      title: ogTitle,
      description,
      url: URL,
      images: [aslShareImage("sign-language", "ASL Alphabet for Kids: free fingerspelling chart, with five ASL handshapes and their letters")],
    },
  };
}

const faq = [
  {
    q: "What is fingerspelling?",
    a: "Fingerspelling is spelling a word letter by letter with one hand, using a handshape for each letter of the alphabet. In American Sign Language (ASL) it is used for names, places and words that don't have their own sign yet. Most everyday words have their own sign, so fingerspelling is one part of ASL, not the whole language.",
  },
  {
    q: "What age can my child start learning the ASL alphabet?",
    a: "Many children enjoy copying handshapes from about age 3, and small hands get steadier between 4 and 6. There is no deadline: a child can learn the letters at the same time as the printed alphabet, or later. Go at your child's pace.",
  },
  {
    q: "Is the ASL alphabet the same in every country?",
    a: "No. This chart is American Sign Language, used in the United States and much of Canada. British Sign Language (BSL), for example, uses two hands for its alphabet, and many countries have their own sign language and fingerspelling.",
  },
  {
    q: "Which hand should my child use?",
    a: "Your child's dominant hand: the one they draw with. A left-handed child signs with the left hand, so the pictures look mirrored to them, and that's correct.",
  },
  {
    q: "How do J and Z work?",
    a: "J and Z are the two moving letters. For J, make the I handshape and draw a J in the air with the little finger. For Z, point the index finger and draw a Z. The arrows on the chart show the path.",
  },
  {
    q: "Is this a replacement for an ASL teacher or Deaf community?",
    a: "No. The chart is a friendly way to practice letters at home. To learn ASL as a language, look for Deaf ASL teachers, local Deaf community events and family sign classes, which many schools for the Deaf offer.",
  },
];

export default async function SignLanguagePage({ params }: { params: LocaleParams }) {
  initLocale((await params).locale);

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", url: BASE_URL },
      { name: "Alphabet", url: `${BASE_URL}/alphabet` },
      { name: "Sign Language (ASL)", url: URL },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: "ASL Alphabet for Kids: Fingerspelling A–Z",
      description,
      url: URL,
      inLanguage: "en",
      educationalLevel: "Preschool to Grade 2",
      learningResourceType: "Chart",
      teaches: "American Sign Language fingerspelling handshapes for the letters A to Z",
      typicalAgeRange: "3-8",
      isAccessibleForFree: true,
      accessMode: ["visual", "textual"],
      accessibilityFeature: ["alternativeText"],
      accessibilityHazard: "none",
      image: `${BASE_URL}${signImage("a")}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-12 max-[389px]:px-4">
        <nav aria-label="Breadcrumb" className="text-sm text-chalkboard/60">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/">Home</Link> /</li>
            <li><Link href="/alphabet">Alphabet</Link> /</li>
            <li aria-current="page" className="font-bold">Sign Language (ASL)</li>
          </ol>
        </nav>

        <header className="mt-6 max-w-3xl">
          <p className="inline-block rounded-full bg-owl-lilac px-3 py-1 text-sm font-bold text-owl-purple-dark">
            Free · No sound needed · Ages 3–8
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">ASL Alphabet for Kids: Fingerspelling A–Z</h1>
          <p className="mt-4 text-lg text-chalkboard/75">
            A free American Sign Language alphabet chart for Deaf &amp; Hard of Hearing children, non-speaking children,
            and every child who likes to learn with their hands. Tap a letter to see the handshape up close and how to
            make it.
          </p>
        </header>

        <section aria-labelledby="chart-heading" className="mt-10">
          <h2 id="chart-heading" className="text-2xl font-extrabold">The ASL fingerspelling chart</h2>
          <SignCardGrid />
        </section>

        <section aria-labelledby="more-heading" className="mt-12">
          <h2 id="more-heading" className="text-2xl font-extrabold">Games &amp; Worksheets</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div className="rounded-block bg-owl-lilac/60 p-6">
              <h3 className="text-xl font-extrabold">Play: Match the Sign</h3>
              <p className="mt-2">
                See a handshape and tap its letter, or see a letter and find its hand. Stars and confetti, big buttons,
                and no sound at all.
              </p>
              <Link
                href="/games/match-the-sign"
                className="mt-4 inline-block rounded-block bg-owl-purple px-5 py-3 font-display font-bold text-white shadow-block hover:shadow-blockHover"
              >
                Play Match the Sign
              </Link>
            </div>
            <div className="rounded-block bg-owl-lilac/60 p-6">
              <h3 className="text-xl font-extrabold">Print and practice</h3>
              <p className="mt-2">
                Free ASL worksheets: the whole chart on one page, a tracing sheet and a coloring page for every letter,
                and matching pages where your child draws a line from each hand to its letter.
              </p>
              <Link
                href="/worksheets/sign-language"
                className="mt-4 inline-block rounded-block bg-owl-purple px-5 py-3 font-display font-bold text-white shadow-block hover:shadow-blockHover"
              >
                See the ASL worksheets
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="parents-heading" className="mt-14 max-w-3xl leading-relaxed">
          <h2 id="parents-heading" className="text-2xl font-extrabold">For parents: what fingerspelling is</h2>
          <p className="mt-3">
            Fingerspelling means spelling a word with one hand, a handshape for each letter. In American Sign Language
            it is used for names, places and new words. Most words in ASL have their own sign, so the alphabet is a
            doorway into the language, not the language itself.
          </p>
          <p className="mt-3">
            For young children, the handshapes are a second way to meet each letter. A child who sees the letter B, the
            flat B hand and a picture of a ball builds three links at once, and none of them needs sound. That makes the
            chart a good fit for Deaf &amp; Hard of Hearing children, for non-speaking children, and for any child who
            learns best by looking and doing.
          </p>

          <h3 className="mt-8 text-xl font-extrabold">Practice 5 minutes a day</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-6">
            <li><strong>Pick two or three letters</strong>, for example the letters in your child&apos;s name. Show each handshape and let your child copy it.</li>
            <li><strong>Match it to the picture:</strong> sign B, then point to the ball. Then let your child show you a sign and you point to the picture.</li>
            <li><strong>Play &quot;which one?&quot;:</strong> make a handshape and let your child point to the right letter on the chart.</li>
            <li><strong>Spell their name</strong> once a day, slowly, one letter at a time. Clap, wave or give a thumbs up when they finish.</li>
            <li><strong>Stop while it&apos;s still fun.</strong> Five minutes most days beats a long session once a week.</li>
          </ol>
          <p className="mt-3">
            Similar letters (M and N, U and V, K and P) are easier side by side: show both and let your child spot the
            difference. Small hands won&apos;t make every shape perfectly at first, and that&apos;s fine.
          </p>
          <p className="mt-3">
            Next, see each letter&apos;s own page in the <Link href="/alphabet" className="font-bold text-owl-purple-dark underline">alphabet A–Z</Link>,
            with tracing and picture words.
          </p>
        </section>

        <section aria-labelledby="words-heading" className="mt-14 max-w-3xl">
          <h2 id="words-heading" className="text-2xl font-extrabold">How to sign each letter, in words</h2>
          <p className="mt-2 text-chalkboard/70">For a right-handed signer. Left-handed children use their left hand.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {SIGN_LETTERS.map((l) => (
              <li key={l.slug} className="flex gap-3 rounded-block bg-white p-3 shadow-sm">
                <Handshape letter={l} className="h-14 w-14 shrink-0" />
                <p className="text-sm leading-snug">
                  <strong className="font-display text-lg">{l.upper}</strong>{" "}
                  <span className="text-chalkboard/60">({l.word})</span>: {l.how}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq-heading" className="mt-14 max-w-3xl">
          <h2 id="faq-heading" className="text-2xl font-extrabold">Questions families ask</h2>
          <div className="mt-4 space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="rounded-block border border-chalkboard/10 bg-white p-4">
                <summary className="cursor-pointer font-display text-lg font-bold">{f.q}</summary>
                <p className="mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="read-more-heading" className="mt-14 max-w-3xl rounded-block bg-owl-lilac/60 p-6">
          <h2 id="read-more-heading" className="text-2xl font-extrabold">Read more</h2>
          <ul className="mt-4 space-y-4">
            {aslPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="font-display text-lg font-bold text-owl-purple-dark underline">
                  {post.title}
                </Link>
                <p className="mt-1 text-chalkboard/80">{post.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="credits-heading" className="mt-14 max-w-3xl text-sm text-chalkboard/70">
          <h2 id="credits-heading" className="text-lg font-extrabold text-chalkboard">Credits</h2>
          <p className="mt-2">
            {SIGN_CREDITS.title}: by{" "}
            <a href={SIGN_CREDITS.original} className="underline" rel="noopener noreferrer" target="_blank">{SIGN_CREDITS.author}</a>,
            released into the public domain, via{" "}
            <a href={SIGN_CREDITS.source} className="underline" rel="noopener noreferrer" target="_blank">Wikimedia Commons</a>.
            Word pictures: AlphaBes.
          </p>
        </section>
      </main>
    </>
  );
}

export const generateMetadata = withSocialMetadata(pageMetadata);
