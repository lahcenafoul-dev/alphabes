// Titles and descriptions of the Spanish and Portuguese letter pages
// (/es/abecedario/[letter], /pt/alfabeto/[letter]), rewritten 2026-12-26 from
// Search Console data: they say who the page is for (children) and what is on
// it, with the letter's own words and syllables, so they stand apart from the
// dictionary results. Titles ≤ 60 characters, descriptions ≤ 155
// (tests/seo/letter-meta.test.ts).
import { letterWithWord as withWordEs, type SpanishLetter } from "@/lib/letters-es";
import { CEDILHA_SLUG, letterWithWord as withWordPt, type PortugueseLetter } from "@/lib/letters-pt";

type LetterMeta = { title: string; description: string };

/** "ma, me, mi, mo, mu" from "ma, me, mi, mo, mu. Como en…"; undefined when the text doesn't start with a list of syllables. */
function syllablesOf(spoken: string): string | undefined {
  const first = spoken.split(".")[0];
  return /^\p{L}{2,3}(, \p{L}{2,3})+$/u.test(first) ? first : undefined;
}

/** Spanish "y", which becomes "e" before an i sound (iguana e isla) but not before hie- or hue-. */
function andEs(word: string): string {
  return /^h?[ií](?!e)/i.test(word) ? "e" : "y";
}

export function letterMetaEs(l: SpanishLetter): LetterMeta {
  const [w1, w2] = l.words.map((w) => w.word.toLowerCase());
  const syllables = syllablesOf(l.soundSpoken);
  const sound =
    l.slug === "h" ? `no suena (${syllables})` : l.kind === "vocal" ? "su sonido" : `su sonido (${syllables})`;
  return {
    title: `Letra ${l.upper} para niños: ${withWordEs(l, l.words[0])}, sonido y fichas gratis`,
    description: `La letra ${l.upper} para niños de 3 a 8 años: ${sound}, palabras como ${w1} ${andEs(w2)} ${w2}, juegos y fichas para imprimir gratis.`,
  };
}

export function letterMetaPt(l: PortugueseLetter): LetterMeta {
  const [w1, w2] = l.words.map((w) => w.word.toLowerCase());
  const syllables = syllablesOf(l.soundSpoken);
  // W: "de waffle", not "como em kiwi".
  const titleWord = l.words.find((w) => withWordPt(l, w).startsWith(`${l.upper} de `)) ?? l.words[0];
  const cedilha = l.slug === CEDILHA_SLUG;
  const sound = l.slug === "h" ? "letra sem som no começo" : syllables ? `o som (${syllables})` : "o som para ouvir";
  return {
    title: cedilha
      ? "Ç (cê-cedilha) para crianças: sons e atividades grátis"
      : `Letra ${l.upper} para crianças: ${withWordPt(l, titleWord)} e atividades grátis`,
    description: `${cedilha ? "O Ç" : `A letra ${l.upper}`} para crianças de 3 a 8 anos: ${sound}, palavras como ${w1} e ${w2}, jogos e atividades para imprimir grátis.`,
  };
}
