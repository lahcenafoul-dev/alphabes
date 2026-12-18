import { existsSync } from "fs";
import { describe, expect, it } from "vitest";
import { getBlogPost, getRelatedPosts, type BlogPost } from "@/lib/blog-data";
import { aslPosts } from "@/lib/blog-posts-asl";
import { staticWorksheets } from "@/lib/static-worksheets-data";

const { sitemapEntries } = await import("@/lib/sitemap");
const urls = new Set((await sitemapEntries()).map((e) => e.url));

const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

// Title, every heading, paragraph and list item, and the FAQ.
function texts(post: BlogPost): string[] {
  const out = [post.title];
  for (const s of post.sections) {
    for (const b of [s, ...(s.subsections ?? [])]) out.push(b.heading, ...b.paragraphs, ...(b.list ?? []), ...(b.after ?? []));
  }
  for (const f of post.faq) out.push(f.question, f.answer);
  return out;
}

describe.each(aslPosts.map((p) => [p.slug, p] as const))("ASL guide %s", (slug, post) => {
  it("is in the sitemap", () => {
    expect(urls.has(`https://alphabes.com/blog/${slug}`)).toBe(true);
  });

  it("links only to pages that exist", () => {
    const hrefs = [...post.relatedLinks.map((l) => l.href), ...texts(post).flatMap((t) => [...t.matchAll(INLINE_LINK)].map((m) => m[2]))];
    // The printable chart is a single sheet: noindex, so not in the sitemap, but linked on purpose.
    const sheets = new Set(staticWorksheets.map((w) => `/worksheets/${w.slug}`));
    for (const href of hrefs) expect(urls.has(`https://alphabes.com${href}`) || (href === "/worksheets/asl-alphabet-chart" && sheets.has(href)), href).toBe(true);
  });

  it("is 1,200 to 1,500 words, with a title and description that fit", () => {
    const words = texts(post).join(" ").replace(INLINE_LINK, "$1").split(/\s+/).filter(Boolean).length;
    expect(words).toBeGreaterThanOrEqual(1200);
    expect(words).toBeLessThanOrEqual(1500);
    expect((post.metaTitle ?? post.title).length).toBeLessThanOrEqual(60);
    expect(post.metaDescription!.length).toBeLessThanOrEqual(155);
  });

  it("uses respectful words", () => {
    const all = [...texts(post), post.excerpt, post.metaDescription].join(" ");
    expect(all).not.toMatch(/\b(mute|dumb|hearing[- ]impaired|nonverbal|non-verbal)\b/i);
  });

  it("has handshape pictures that exist, with alt text", () => {
    for (const s of post.sections) for (const b of [s, ...(s.subsections ?? [])]) for (const img of b.figure?.images ?? []) {
      expect(existsSync(`public${img.src}`), img.src).toBe(true);
      expect(img.alt).not.toBe("");
    }
  });

  it("is linked both ways with at least two older posts", () => {
    const older = getRelatedPosts(post).filter((p) => !aslPosts.includes(p));
    expect(older.length).toBeGreaterThanOrEqual(2);
    for (const p of older) expect(getRelatedPosts(getBlogPost(p.slug)!).map((r) => r.slug), p.slug).toContain(slug);
  });
});
