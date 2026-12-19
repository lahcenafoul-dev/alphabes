import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { generateMetadata as signPage } from "@/app/[locale]/sign-language/page";
import { categoryMetadataEn } from "@/app/[locale]/worksheets/[category]/category-en";
import { gameMetadataEn } from "@/app/[locale]/games/[slug]/game-en";
import { generateMetadata as blogPage } from "@/app/[locale]/blog/[slug]/page";
import { aslPosts } from "@/lib/blog-posts-asl";
import { blocksText } from "@/lib/guide-blocks";
import { PARENT_GUIDE } from "@/lib/parent-guide";
import { completeSocial } from "@/lib/social-metadata";
import type { Metadata } from "next";

// setRequestLocale only runs inside Next.js.
vi.mock("@/lib/i18n/server", () => ({ initLocale: (l: string) => l }));

const parent = Promise.resolve({ openGraph: { images: [{ url: "https://alphabes.com/opengraph-image" }] } }) as never;

/** Width and height of a JPEG, from its SOF marker. */
function jpegSize(file: string): [number, number] {
  const b = readFileSync(file);
  for (let i = 2; i < b.length; ) {
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error("no size");
}

describe("share images of the ASL pages", () => {
  const image = (m: Metadata) => {
    const [og] = m.openGraph!.images as { url: string; alt: string }[];
    const [tw] = m.twitter!.images as { url: string }[];
    expect(tw.url).toBe(og.url);
    expect((m.twitter as { card: string }).card).toBe("summary_large_image");
    expect(og.alt).toBeTruthy();
    const file = og.url.replace("https://alphabes.com/", "public/");
    expect(existsSync(file), file).toBe(true);
    expect(jpegSize(file)).toEqual([1200, 630]);
    return og.url;
  };

  it("gives each of the five pages its own 1200 × 630 image, on Open Graph and Twitter", async () => {
    const urls = [
      image(await signPage({ params: Promise.resolve({ locale: "en" }) } as never, parent)),
      image(completeSocial("en", categoryMetadataEn("sign-language"))),
      image(completeSocial("en", gameMetadataEn("match-the-sign"))),
    ];
    for (const p of aslPosts) urls.push(image(await blogPage({ params: Promise.resolve({ locale: "en", slug: p.slug }) } as never, parent)));
    expect(urls).toHaveLength(5);
    expect(new Set(urls).size).toBe(5);
  });

  it("leaves the other games on the site image", () => {
    expect(gameMetadataEn("find-the-letter").openGraph).toBeUndefined();
  });
});

describe("parent guide section on Deaf, hard of hearing and non-speaking children", () => {
  it("is on the English guide only, and links to the chart and both posts", () => {
    const block = PARENT_GUIDE.en.blocks.find((b) => b.id === "no-sound")!;
    const links = block.list!.flat().flatMap((x) => (typeof x === "object" && "href" in x ? [x.href] : []));
    expect(links).toEqual(["/sign-language", ...aslPosts.map((p) => `/blog/${p.slug}`)]);
    expect(blocksText([block])).not.toMatch(/hearing.impaired|\bmute\b|deaf and dumb|\bdeaf\b/);
    for (const l of ["fr", "es", "pt"] as const) expect(PARENT_GUIDE[l].blocks.some((b) => b.id === "no-sound")).toBe(false);
  });
});
