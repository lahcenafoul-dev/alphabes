// The 1200 × 630 share images (og:image, twitter:image) of the ASL pages, in
// public/og/. Run: npm run og:asl [output folder]. Needs the internet once, for
// the Baloo 2 and Nunito fonts (Google Fonts). The handshapes are public/asl/
// (credited on the pages, lib/sign-language.ts); the owl is the one of
// components/home/Owl.tsx ("happy").
import { createRequire } from "module";
import { mkdirSync, readFileSync } from "fs";
import path from "path";

const ROOT = process.cwd();
const { chromium } = createRequire(path.join(ROOT, "package.json"))("playwright");
const OUT = path.resolve(process.argv[2] ?? "public/og");
mkdirSync(OUT, { recursive: true });

const IMAGES = [
  { file: "sign-language", title: "ASL Alphabet for Kids", sub: "Free fingerspelling chart, A to Z", hands: "abcly" },
  { file: "asl-worksheets", title: "Free ASL Worksheets", sub: "Chart, tracing, coloring and matching pages to print", hands: "bdfkw" },
  { file: "match-the-sign", title: "Match the Sign", sub: "A free ASL alphabet game. No sound needed.", hands: "lovyi" },
  { file: "teach-asl-alphabet", title: "How to Teach the ASL Alphabet to Kids", sub: "A simple guide for ages 3 to 8", hands: "abcmn" },
  { file: "deaf-alphabet-activities", title: "Alphabet Activities for Deaf and Hard of Hearing Kids", sub: "10 visual ideas to try at home", hands: "abcuy" },
];

const hand = (l) => `data:image/png;base64,${readFileSync(path.join(ROOT, `public/asl/${l}.png`)).toString("base64")}`;
const owl = `<svg class="owl" viewBox="-4 0 158 130"><ellipse cx="28" cy="80" rx="18" ry="30" fill="#8E78FF"/><ellipse cx="122" cy="80" rx="18" ry="30" fill="#8E78FF"/><path d="M30 26l16 16M120 26l-16 16" stroke="#B8A9FF" stroke-width="12" stroke-linecap="round"/><ellipse cx="75" cy="76" rx="50" ry="48" fill="#B8A9FF"/><ellipse cx="75" cy="96" rx="30" ry="22" fill="#ECE7FF"/><circle cx="56" cy="62" r="17" fill="#fff"/><circle cx="94" cy="62" r="17" fill="#fff"/><path d="M46 64q10-12 20 0M84 64q10-12 20 0" stroke="#1D1846" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M68 76l7 10 7-10z" fill="#FFB020"/></svg>`;

const page = ({ title, sub, hands }) => `<!doctype html><html lang="en"><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@700;800&display=block">
<style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#5A3CF0;color:#fff;position:relative}
.top{position:absolute;left:64px;top:44px;right:300px;height:300px;display:flex;flex-direction:column;justify-content:center}
.brand{font:800 34px 'Baloo 2';color:#FFC94D;line-height:1}
h1{font:800 ${title.length > 40 ? 62 : title.length > 30 ? 72 : title.length > 20 ? 78 : 88}px/1 'Baloo 2';letter-spacing:-1px;margin-top:14px}
p{font:700 32px/1.25 'Nunito';margin-top:14px;color:#ECE7FF}
.owl{position:absolute;right:56px;top:64px;width:220px}
.hands{position:absolute;left:64px;right:64px;bottom:44px;display:flex;gap:22px}
.card{flex:1 1 0;min-width:0;height:224px;background:#fff;border-radius:28px;display:flex;align-items:center;justify-content:center;padding:18px;gap:14px}
.card img{height:188px;max-width:110px;object-fit:contain}.card b{font:800 64px/1 'Baloo 2';color:#4428C9}</style></head>
<body><div class="top"><div class="brand">AlphaBes</div><h1>${title}</h1><p>${sub}</p></div>${owl}
<div class="hands">${[...hands].map((l) => `<div class="card"><img src="${hand(l)}"><b>${l.toUpperCase()}</b></div>`).join("")}</div></body></html>`;

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const img of IMAGES) {
  await tab.setContent(page(img), { waitUntil: "load" });
  await tab.evaluate(() => document.fonts.ready);
  const problems = await tab.evaluate(() => {
    const out = [];
    for (const f of ["800 60px 'Baloo 2'", "700 32px 'Nunito'"]) if (!document.fonts.check(f) || ![...document.fonts].some((x) => f.includes(x.family.replace(/"/g, "")) && x.status === "loaded")) out.push(`font not loaded: ${f}`);
    const t = document.querySelector(".top"), h = document.querySelector(".hands").getBoundingClientRect();
    if (t.scrollHeight > t.clientHeight) out.push("title too tall");
    if (document.querySelector("p").getBoundingClientRect().bottom > h.top - 8) out.push("text touches the hands");
    if (Math.max(...[...document.querySelectorAll(".card, .card *")].map((e) => e.getBoundingClientRect().right)) > 1137) out.push("a card runs past the margin");
    return out;
  });
  if (problems.length) throw new Error(`${img.file}: ${problems.join(", ")}`);
  await tab.screenshot({ path: path.join(OUT, `${img.file}.jpg`), type: "jpeg", quality: 88 });
  console.log(img.file);
}
await browser.close();
