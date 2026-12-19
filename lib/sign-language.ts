// ASL fingerspelling A–Z for the English-only /sign-language section
// (Deaf & Hard of Hearing and non-speaking children, ages 3–8).
//
// The handshape pictures are the public-domain "Sign language A.svg" …
// "Sign language Z.svg" set from Wikimedia Commons (artist: wpclipart.com),
// saved as public/asl/<letter>.png: Commons' own 500 px PNG render of each
// file (the originals were rate-limited), losslessly recompressed, drawing
// unchanged. Licence checked file by file through the Commons API on
// 2026-12-18: every file is "Public domain", attribution not required (we
// credit it anyway, see SIGN_CREDITS). J and Z have their motion arrow drawn
// in the picture.
//
// The "how to make it" lines describe the standard ASL handshape for a
// right-handed signer, palm facing the person watching (except where the
// letter points sideways or down). They were written for parents, not drawn
// from the pictures, so a Deaf ASL user should review them before launch
// (claude-notes.md).

export type SignLetter = {
  /** Lowercase letter, also the picture's file name and the /alphabet/[letter] slug. */
  slug: string;
  upper: string;
  /** "A is for …": a word with a cartoon in public/words/. */
  word: string;
  /** One or two short sentences a parent can follow. */
  how: string;
  /** J and Z are drawn in the air: the hand moves. */
  motion?: "j" | "z";
};

const LETTERS: Omit<SignLetter, "upper">[] = [
  { slug: "a", word: "Apple", how: "Make a fist. Rest your thumb against the side of your pointer finger." },
  { slug: "b", word: "Ball", how: "Hold your four fingers straight up, close together. Fold your thumb across your palm." },
  { slug: "c", word: "Cat", how: "Curve your fingers and thumb into the shape of a C, like holding a cup." },
  { slug: "d", word: "Dog", how: "Point your pointer finger up. Curve the other fingers down so they touch your thumb in a circle." },
  { slug: "e", word: "Elephant", how: "Bend all four fingertips down so they rest on your thumb, which is tucked under them." },
  { slug: "f", word: "Fish", how: "Touch the tip of your pointer finger to your thumb to make a circle. Hold the other three fingers up and apart." },
  { slug: "g", word: "Goat", how: "Make a fist, then point your pointer finger and thumb out to the side, parallel, like a little beak." },
  { slug: "h", word: "Horse", how: "Point your pointer and middle fingers out to the side, together. Keep the other fingers closed." },
  { slug: "i", word: "Igloo", how: "Make a fist with your thumb in front and lift only your little finger straight up." },
  {
    slug: "j",
    word: "Jellyfish",
    how: "Make the I handshape, then draw a J in the air with your little finger: down, then curve up toward you.",
    motion: "j",
  },
  { slug: "k", word: "Kite", how: "Hold your pointer and middle fingers up in a V. Put your thumb up between them, touching the middle finger." },
  { slug: "l", word: "Lion", how: "Hold your pointer finger up and your thumb out to the side so they make an L." },
  { slug: "m", word: "Monkey", how: "Make a fist and tuck your thumb under your first three fingers." },
  { slug: "n", word: "Nest", how: "Make a fist and tuck your thumb under your first two fingers." },
  { slug: "o", word: "Orange", how: "Curve all your fingers so the tips touch your thumb and make a round O." },
  { slug: "p", word: "Pig", how: "Make the K handshape, then turn your hand so the fingers point down." },
  { slug: "q", word: "Quilt", how: "Make the G handshape, then turn your hand so the pointer finger and thumb point down." },
  { slug: "r", word: "Rabbit", how: "Hold your pointer and middle fingers up and cross the middle finger over the pointer finger." },
  { slug: "s", word: "Sun", how: "Make a fist with your thumb wrapped across the front of your fingers." },
  { slug: "t", word: "Tiger", how: "Make a fist and tuck your thumb between your pointer and middle fingers." },
  { slug: "u", word: "Umbrella", how: "Hold your pointer and middle fingers straight up, side by side and touching." },
  { slug: "v", word: "Van", how: "Hold your pointer and middle fingers straight up and apart, like a V." },
  { slug: "w", word: "Whale", how: "Hold your pointer, middle and ring fingers up and apart. Your thumb holds your little finger down." },
  { slug: "x", word: "Xylophone", how: "Make a fist, then lift your pointer finger and bend it like a little hook." },
  { slug: "y", word: "Yak", how: "Make a fist, then stretch out only your thumb and little finger." },
  {
    slug: "z",
    word: "Zebra",
    how: "Point your pointer finger and draw a Z in the air: across, down at a slant, and across again.",
    motion: "z",
  },
];

export const SIGN_LETTERS: SignLetter[] = LETTERS.map((l) => ({ ...l, upper: l.slug.toUpperCase() }));

export function signLetter(slug: string): SignLetter | undefined {
  return SIGN_LETTERS.find((l) => l.slug === slug);
}

/** The handshape picture, served from public/asl/. */
export function signImage(slug: string): string {
  return `/asl/${slug}.png`;
}

/** A page's own 1200 × 630 share image (og:image, twitter:image), made by scripts/og-asl.mjs. */
export function aslShareImage(
  name: "sign-language" | "asl-worksheets" | "match-the-sign" | "teach-asl-alphabet" | "deaf-alphabet-activities",
  alt: string,
) {
  return { url: `https://alphabes.com/og/${name}.jpg`, width: 1200, height: 630, alt };
}

export const SIGN_CREDITS = {
  title: "ASL handshape pictures",
  author: "wpclipart.com",
  license: "Public domain",
  source: "https://commons.wikimedia.org/wiki/File:Sign_language_A.svg",
  original: "http://www.wpclipart.com/sign_language/American_ABCs/index.html",
} as const;

// ------------------------------------------------------------------ worksheets
// The printable ASL sheets (Phase 2): /worksheets/sign-language and one page
// per sheet, PDFs in public/worksheets-pdf/sign-language/ made by
// `npm run worksheets:asl` (scripts/worksheets-en/asl.ts).

/** Five letters per matching sheet. Z, the 26th, goes on a last "challenge" sheet with the fist letters children mix up most. */
export const ASL_MATCHING_GROUPS: { slug: string; label: string; letters: string[] }[] = [
  { slug: "a-e", label: "A–E", letters: ["a", "b", "c", "d", "e"] },
  { slug: "f-j", label: "F–J", letters: ["f", "g", "h", "i", "j"] },
  { slug: "k-o", label: "K–O", letters: ["k", "l", "m", "n", "o"] },
  { slug: "p-t", label: "P–T", letters: ["p", "q", "r", "s", "t"] },
  { slug: "u-y", label: "U–Y", letters: ["u", "v", "w", "x", "y"] },
  { slug: "z-challenge", label: "Z + Challenge", letters: ["z", "m", "n", "s", "t"] },
];

export const ASL_PDF_DIR = "/worksheets-pdf/sign-language";

export const aslChartSlug = "asl-alphabet-chart";
export const aslLetterSlug = (l: string) => `asl-letter-${l}`;
export const aslColoringSlug = (l: string) => `asl-letter-${l}-coloring`;
export const aslMatchingSlug = (group: string) => `asl-matching-${group}`;
