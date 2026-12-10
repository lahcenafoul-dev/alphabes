import { describe, expect, it } from "vitest";
import { parentGuidePosts } from "@/lib/blog-posts-parents";
import type { BlogPost } from "@/lib/blog-data";

const { sitemapEntries } = await import("@/lib/sitemap");
const urls = new Set((await sitemapEntries()).map((e) => e.url));

const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

function texts(post: BlogPost): string[] {
  const out = [post.title];
  for (const s of post.sections) {
    out.push(s.heading, ...s.paragraphs, ...(s.list ?? []), ...(s.after ?? []));
    for (const sub of s.subsections ?? []) out.push(sub.heading, ...sub.paragraphs, ...(sub.list ?? []), ...(sub.after ?? []));
  }
  for (const f of post.faq) out.push(f.question, f.answer);
  return out;
}

// The parent guides of 2026-12-10 (blog-posts branch), written for the AdSense review.
describe("parent guide blog posts", () => {
  it("are listed in the sitemap", () => {
    for (const p of parentGuidePosts) expect(urls.has(`https://alphabes.com/blog/${p.slug}`), p.slug).toBe(true);
  });

  it("link only to indexed pages (in the sitemap), 3 to 6 of them", () => {
    for (const p of parentGuidePosts) {
      const hrefs = new Set(p.relatedLinks.map((l) => l.href));
      for (const t of texts(p)) for (const m of t.matchAll(INLINE_LINK)) hrefs.add(m[2]);
      expect(hrefs.size, p.slug).toBeGreaterThanOrEqual(3);
      expect(hrefs.size, p.slug).toBeLessThanOrEqual(6);
      for (const href of hrefs) expect(urls.has(`https://alphabes.com${href}`), `${p.slug} → ${href}`).toBe(true);
    }
  });

  it("are 900 to 1,300 words, with a meta description under 160 characters", () => {
    for (const p of parentGuidePosts) {
      const words = texts(p).join(" ").replace(INLINE_LINK, "$1").split(/\s+/).filter(Boolean).length;
      expect(words, p.slug).toBeGreaterThanOrEqual(900);
      expect(words, p.slug).toBeLessThanOrEqual(1300);
      expect(p.metaDescription!.length, p.slug).toBeLessThan(160);
    }
  });
});
