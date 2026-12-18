// The ASL (American Sign Language) worksheets, English only (see asl.ts):
//   - the alphabet chart (one page, all 26 handshapes);
//   - one letter sheet per letter: big handshape, "A is for Apple", the
//     cartoon, then tracing rows (the shared header and rows of
//     scripts/tracing-layout.ts, with its own hero);
//   - one "Color the sign" sheet per letter: the handshape outline, a hollow
//     letter pair and the word picture, to colour in;
//   - matching sheets: draw a line from each handshape to its letter, five
//     letters per sheet.
// Nothing on any sheet asks the child to say anything: they look, trace,
// sign and colour. The handshapes are the public-domain pictures in
// public/asl/ (lib/sign-language.ts); the credit is in every footer.
import { readFileSync } from "fs";
import { join } from "path";
import { ASL_MATCHING_GROUPS, SIGN_CREDITS, SIGN_LETTERS, type SignLetter } from "../../lib/sign-language";
import { pictureKey } from "../../lib/picture-key";
import { esc, rng, shuffle } from "../fiches-fr/templates";
import { pictureEmoji, pictureHero } from "../picture-emoji";
import { tracingSheet, type TracingRow } from "../tracing-layout";

const INK = "#1f2a44";
const PURPLE = "#4428C9";
const CREDIT = `Handshapes: ${SIGN_CREDITS.author}, public domain`;
const FOOTER_LEFT = "alphabes.com · Free ASL worksheets · No sound needed";

let handshapes: Map<string, string> | null = null;

/** The handshape PNG as a data URL (the PDF page has no server to load it from). */
function hand(slug: string): string {
  if (!handshapes) {
    handshapes = new Map(
      SIGN_LETTERS.map((l) => [l.slug, `data:image/png;base64,${readFileSync(join(process.cwd(), "public", "asl", `${l.slug}.png`)).toString("base64")}`]),
    );
  }
  return handshapes.get(slug)!;
}

function wordPicture(word: string, cls: string): string {
  const key = pictureKey(word);
  const src = pictureHero(key);
  return src ? `<img class="${cls}" src="${src}" alt="">` : `<div class="${cls} asl-emoji">${pictureEmoji(key)}</div>`;
}

export const ASL_CSS = `
.asl-page { position: relative; overflow: hidden; background: #fff; color: ${INK}; display: flex; flex-direction: column; font-family: script, sans-serif; width: 215.9mm; height: 279.4mm; padding: 12mm 15.95mm 0 }
.asl-display { font-family: display, script, sans-serif }
.asl-top { display: flex; align-items: center; gap: 5mm }
.asl-badge { width: 15mm; height: 15mm; border-radius: 4mm; color: #fff; background: ${PURPLE}; display: flex; align-items: center; justify-content: center; font-size: 8mm; font-weight: 800; line-height: 1; padding-top: 1mm; flex: none }
.asl-title { margin: 0; font-size: 9.5mm; font-weight: 800; line-height: 1 }
.asl-brand { margin-left: auto; font-size: 5.5mm; font-weight: 700; color: #3b82f6 }
.asl-who { margin-top: 6mm; display: flex; gap: 10mm; font-size: 4.2mm; color: #4b5563 }
.asl-who span { flex: 1; display: flex; gap: 2mm; align-items: flex-end }
.asl-who span::after { content: ""; flex: 1; border-bottom: 0.3mm solid #9aa6b5; height: 4mm }
.asl-who span.asl-date { flex: 0 0 58mm }
.asl-instr { margin: 6mm 0 0; font-size: 5.2mm; font-weight: 700 }
.asl-body { flex: 1; display: flex; flex-direction: column; justify-content: center; min-height: 0; padding-top: 4mm }
.asl-footer { display: flex; justify-content: space-between; gap: 4mm; white-space: nowrap; font-size: 3.4mm; color: #1f2937; padding: 3mm 0 8mm }
.asl-emoji { font-family: emoji; text-align: center }
.asl-hand { object-fit: contain; display: block }

/* Chart */
.asl-chart { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2.6mm }
.asl-cell { border: 0.35mm solid #d9d2fb; border-radius: 3mm; height: 30.5mm; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 1.6mm 1mm 1.2mm }
.asl-cell .asl-hand { width: 28mm; height: 21mm }
.asl-cell b { font-family: display, script; font-size: 6.4mm; font-weight: 800; line-height: 1; color: ${PURPLE} }
.asl-cell.asl-note { border-style: dashed; justify-content: center; text-align: center; font-size: 3.4mm; color: #4b5563; padding: 2mm }

/* Letter sheet hero */
.asl-hero { margin-top: 6mm; display: flex; align-items: center; justify-content: space-between; gap: 4mm }
.asl-hero .asl-hand { width: 62mm; height: 70mm }
.asl-hero .asl-mid { text-align: center; flex: 1 }
.asl-pair { font-size: 34mm; font-weight: 800; line-height: 0.9; color: ${PURPLE} }
.asl-isfor { margin-top: 3mm; font-size: 7mm; font-weight: 600; line-height: 1.1 }
.asl-hero .asl-word { width: 44mm; height: 44mm; object-fit: contain; display: block; flex: none }
.asl-hero .asl-word.asl-emoji { font-size: 36mm; line-height: 44mm }
.asl-how { margin: 3mm 0 0; font-size: 4mm; color: #4b5563; line-height: 1.35 }
.asl-motion { color: #b42363; font-weight: 700 }

/* Color the sign */
.asl-color { display: flex; flex-direction: column; align-items: center; gap: 4mm }
.asl-color .asl-hand { width: 150mm; height: 128mm }
.asl-color-row { display: flex; align-items: center; justify-content: center; gap: 10mm; width: 100% }
.asl-color-row svg { display: block }
.asl-color-row .asl-word { width: 42mm; height: 42mm; object-fit: contain; display: block }
.asl-color-row .asl-word.asl-emoji { font-size: 34mm; line-height: 42mm }
.asl-color-word { font-family: display, script; font-size: 9mm; font-weight: 700; text-align: center }

/* Matching */
.asl-match { display: flex; justify-content: space-between; padding: 0 6mm }
.asl-match > div { display: flex; flex-direction: column; gap: 3.5mm }
.asl-item { display: flex; align-items: center; gap: 5mm; height: 33mm }
.asl-item .asl-hand { width: 40mm; height: 31mm; border: 0.35mm solid #d9d2fb; border-radius: 3mm; padding: 1.5mm; background: #fff }
.asl-dot { width: 3.4mm; height: 3.4mm; border-radius: 50%; background: #8c9bab; flex: none }
.asl-letter-tile { width: 26mm; height: 26mm; border: 0.5mm solid #cbd5e1; border-radius: 4mm; display: flex; align-items: center; justify-content: center; font-family: display, script; font-weight: 800; font-size: 16mm; line-height: 1; padding-top: 1.5mm }
.asl-stars { display: flex; align-items: center; gap: 3mm; font-size: 4.2mm; color: #4b5563; margin-top: 5mm }
.asl-stars b { font-size: 7mm; color: #cbd5e1; font-weight: 400; font-family: sans-serif }
`;

const STARS_HTML = `<div class="asl-stars">How did I do? Color the stars: <b>★</b><b>★</b><b>★</b></div>`;

function shell(opts: { badge: string; title: string; instruction?: string; body: string; footerRight: string }): string {
  return `<section class="page asl-page">
  <div class="asl-top asl-display">
    <div class="asl-badge">${esc(opts.badge)}</div>
    <h1 class="asl-title">${esc(opts.title)}</h1>
    <span class="asl-brand">AlphaBes</span>
  </div>
  <div class="asl-who"><span>Name:</span><span class="asl-date">Date:</span></div>
  ${opts.instruction ? `<p class="asl-instr asl-display">${esc(opts.instruction)}</p>` : ""}
  <div class="asl-body">${opts.body}</div>
  <footer class="asl-footer"><span>${esc(FOOTER_LEFT)}</span><span>${esc(CREDIT)} · ${esc(opts.footerRight)}</span></footer>
</section>`;
}

const img = (l: SignLetter) => `<img class="asl-hand" src="${hand(l.slug)}" alt="">`;

// ------------------------------------------------------------------ chart

export const CHART_TITLE = "ASL Alphabet Chart";

export function chartPage(): string {
  const cells = SIGN_LETTERS.map((l) => `<div class="asl-cell">${img(l)}<b>${l.upper}${l.slug}</b></div>`).join("");
  const note = `<div class="asl-cell asl-note" style="grid-column: span 4">J and Z move: the arrow shows the path the hand draws in the air. Left-handed children sign with their left hand.</div>`;
  return shell({
    badge: "ASL",
    title: CHART_TITLE,
    instruction: "Look at each hand. Can you make the same shape?",
    body: `<div class="asl-chart">${cells}${note}</div>`,
    footerRight: "Chart",
  });
}

// ------------------------------------------------------------------ letter sheet

export const letterTitle = (l: SignLetter) => `ASL Letter ${l.upper}`;

export function letterPage(l: SignLetter): string {
  const hero = `<div class="asl-hero">
    ${img(l)}
    <div class="asl-mid asl-display">
      <div class="asl-pair">${l.upper}${l.slug}</div>
      <div class="asl-isfor">${l.upper} is for ${esc(l.word)}</div>
    </div>
    ${wordPicture(l.word, "asl-word")}
  </div>
  <p class="asl-how"><b>How to make it:</b> ${esc(l.how)}${l.motion ? ` <span class="asl-motion">${l.upper} moves: follow the arrow.</span>` : ""}</p>`;
  const rows: TracingRow[] = [
    { label: `Trace the uppercase ${l.upper}`, text: l.upper, kind: "letter", size: 18 },
    { label: `Trace the lowercase ${l.slug}`, text: l.slug, kind: "letter", size: 18 },
    { label: "Trace the word", text: l.word, kind: "word", size: l.word.length > 8 ? 10 : 12 },
    { label: `Make the sign for ${l.upper} with your hand, then color a star`, kind: "html", html: STARS_HTML.replace("How did I do? Color the stars: ", "") },
  ];
  return tracingSheet({
    page: "letter",
    badge: l.upper,
    title: letterTitle(l),
    name: "Name:",
    date: "Date:",
    pair: `${l.upper}${l.slug}`,
    isFor: `${l.upper} is for `,
    word: l.word,
    letter: l.upper,
    picture: pictureKey(l.word),
    hero,
    rows,
    footer: [FOOTER_LEFT, `${CREDIT} · Letter ${l.upper}`],
  });
}

// ------------------------------------------------------------------ color the sign

export const coloringTitle = (l: SignLetter) => `Color the Sign: ASL ${l.upper}`;

/** The letter pair as hollow outlines, to colour in. */
// Like the French, Spanish and Portuguese coloring sheets: one text, filled
// white with paint-order="stroke", so the fill covers the inner half of the
// stroke and the font's overlapping contours. (Two stacked texts looked right
// in Chromium but came out faint and doubled in the PDF.)
function hollowPair(l: SignLetter): string {
  // M and W are the widest pairs; asl.ts fails a sheet whose letters leave the box.
  const size = /[mw]/.test(l.slug) ? 44 : 50;
  return `<svg width="100mm" height="56mm" viewBox="0 0 100 56"><text class="asl-hollow" x="50" y="40" text-anchor="middle" font-family="script" font-weight="700" font-size="${size}" fill="#fff" paint-order="stroke" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round">${l.upper}${l.slug}</text></svg>`;
}

export function coloringPage(l: SignLetter): string {
  const body = `<div class="asl-color">
    ${img(l)}
    <div class="asl-color-row">
      ${hollowPair(l)}
      <div>${wordPicture(l.word, "asl-word")}<div class="asl-color-word">${esc(l.word)}</div></div>
    </div>
  </div>`;
  return shell({
    badge: l.upper,
    title: coloringTitle(l),
    instruction: `Color the hand and the letters. Then make the sign for ${l.upper}!`,
    body,
    footerRight: `Letter ${l.upper}`,
  });
}

// ------------------------------------------------------------------ matching

export const matchingTitle = (label: string) => `ASL Matching: ${label}`;

export function matchingPage(group: (typeof ASL_MATCHING_GROUPS)[number]): string {
  const letters = group.letters.map((s) => SIGN_LETTERS.find((l) => l.slug === s)!);
  const rand = rng(`asl-match-${group.slug}`);
  // Never leave a pair face to face: reshuffle until no letter is opposite its hand.
  let order = shuffle(
    letters.map((_, i) => i),
    rand,
  );
  while (order.some((o, i) => o === i)) order = shuffle(order, rand);
  const hands = letters.map((l) => `<div class="asl-item">${img(l)}<span class="asl-dot"></span></div>`).join("");
  const tiles = order.map((o) => `<div class="asl-item"><span class="asl-dot"></span><div class="asl-letter-tile">${letters[o].upper}</div></div>`).join("");
  return shell({
    badge: "ASL",
    title: matchingTitle(group.label),
    instruction: "Draw a line from each hand to its letter. Then make each sign!",
    body: `<div class="asl-match"><div>${hands}</div><div>${tiles}</div></div>${STARS_HTML}`,
    footerRight: "Matching",
  });
}
