import type { Metadata } from "next";
import Link from "next/link";
import { alphabetData } from "@/lib/alphabet-data";
import SpeakButton from "@/components/SpeakButton";
import { absoluteUrl, alternatesFor } from "@/lib/i18n/routes";
import JsonLd from "@/components/JsonLd";
import { buildCollectionPageJsonLd } from "@/lib/json-ld";
import { getSheetKind } from "@/lib/sheets/catalog";
import WordIllustration from "@/components/WordIllustration";
import GuideBlocks from "@/components/GuideBlocks";
import { TOPIC_GUIDES_EN } from "@/lib/topic-guides-en";

export const flashcardsMetadataEn: Metadata = {
  title: "Flashcards",
  description: "Printable and on-screen alphabet flashcards for letter and vocabulary practice.",
  alternates: alternatesFor("en", "/flashcards"),
};

export default function FlashcardsEn() {
  // The letter lessons each card links to.
  const collectionJsonLd = buildCollectionPageJsonLd("en", {
    name: "Alphabet Flashcards",
    description: flashcardsMetadataEn.description as string,
    url: absoluteUrl("en", "/flashcards"),
    items: alphabetData.map(({ letter, word }) => ({
      name: `Letter ${letter.toUpperCase()}: ${word}`,
      url: absoluteUrl("en", "/alphabet/[letter]", { letter }),
    })),
  });
  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 py-12">
      <JsonLd data={collectionJsonLd} />
      <h1 className="text-4xl font-extrabold">Alphabet Flashcards</h1>
      <p className="mt-2 text-chalkboard/70 max-w-2xl">
        Flip through letter flashcards to practice recognition, or print a set for offline use.
      </p>
      <p className="mt-3 text-sm">
        Want cards to print?{" "}
        <Link href={`/worksheets/${getSheetKind("flash-cards").slug.en}`} className="font-display font-bold text-crayon-blue hover:underline">
          See the printable flash cards by theme →
        </Link>
      </p>
      <div className="mt-8 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {alphabetData.map(({ letter, word }) => (
          <div
            key={letter}
            data-look
            className="letter-block bg-crayon-yellow aspect-[3/4] flex-col gap-1 p-2 text-center"
          >
            <Link
              href={`/alphabet/${letter}`}
              className="flex flex-col items-center gap-1"
              aria-label={`Letter ${letter.toUpperCase()}: ${word}. View the lesson.`}
            >
              <span className="text-3xl font-extrabold">{letter.toUpperCase()}</span>
              <span aria-hidden="true">
                <WordIllustration word={word} className="mx-auto h-12 w-12" />
              </span>
              <span className="text-xs font-display font-bold">{word}</span>
            </Link>
            <SpeakButton
              text={`${letter.toUpperCase()}. ${word}.`}
              ariaLabel={`Listen to letter ${letter.toUpperCase()} and the word ${word}`}
              lookLabel={`Look at letter ${letter.toUpperCase()} and the ${word}, and point to them`}
              className="mt-1 text-xs underline underline-offset-2"
            />
          </div>
        ))}
      </div>
      <GuideBlocks blocks={TOPIC_GUIDES_EN.flashcards} className="mt-12 max-w-3xl space-y-6 leading-relaxed" />
    </main>
  );
}
