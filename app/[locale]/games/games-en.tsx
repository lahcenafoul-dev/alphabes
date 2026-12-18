import type { Metadata } from "next";
import SlidingPuzzleTeaser from "@/components/games/SlidingPuzzleTeaser";
import { NumberGamesSection } from "@/components/number-games/NumberGamePage";
import Link from "next/link";
import { games } from "@/lib/games-data";
import { absoluteUrl, alternatesFor } from "@/lib/i18n/routes";
import JsonLd from "@/components/JsonLd";
import { buildCollectionPageJsonLd, buildLocaleBreadcrumbJsonLd } from "@/lib/json-ld";
import { gamesHubItems } from "@/lib/hub-json-ld";
import { InlineIcon } from "@/components/UiIcon";

export const gamesMetadataEn: Metadata = {
  title: "Learning Games",
  description: "Six simple educational games for practicing letters, sounds and signs: Find the Letter, Match Letter and Picture, Beginning Sound, Letter Tracing, Alphabet Quiz, and Match the Sign (ASL).",
  alternates: alternatesFor("en", "/games"),
};

export default function GamesEn() {
  const url = absoluteUrl("en", "/games");
  const jsonLd = [
    buildLocaleBreadcrumbJsonLd("en", [{ name: "Games", url }]),
    buildCollectionPageJsonLd("en", {
      name: "Alphabet Games for Kids",
      description: gamesMetadataEn.description as string,
      url,
      items: gamesHubItems("en", games),
    }),
  ];
  return (
    <main id="main-content" className="mx-auto max-w-6xl px-6 py-12">
      <JsonLd data={jsonLd} />
      <h1 className="text-4xl font-extrabold">Alphabet Games for Kids</h1>
      <p className="mt-2 text-chalkboard/70 max-w-2xl">
        Six games that work on desktop and mobile, built to reinforce letter recognition and phonics, and the ASL alphabet.
      </p>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {games.map((g) => (
          <div key={g.slug} className={`rounded-block border border-chalkboard/10 p-6 shadow-block ${g.slug === "beginning-sound" ? "sound-only" : ""}`}>
            <h2 className="font-display font-bold text-lg">{g.title}</h2>
            <p className="mt-2 text-sm text-chalkboard/70">{g.description}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${g.isPremium ? "bg-crayon-purple/20 text-crayon-purple" : "bg-crayon-green/20 text-crayon-green"}`}>
                {g.isPremium ? "Pro" : "Free"}
              </span>
              <Link
                href={`/games/${g.slug}`}
                className="rounded-block bg-chalkboard text-paper font-display font-bold px-4 py-2 text-sm shadow-block hover:shadow-blockHover transition"
              >
                <InlineIcon name="play" className="fill-current" />
                Play
              </Link>
            </div>
          </div>
        ))}
      </div>

      <NumberGamesSection locale="en" />

      <SlidingPuzzleTeaser locale="en" />
    </main>
  );
}
