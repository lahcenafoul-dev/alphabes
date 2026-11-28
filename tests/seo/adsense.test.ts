import { readdirSync, readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ADSENSE_CLIENT, ADSENSE_SCRIPT_SRC, AD_SLOTS, AGE_TREATMENT_CHILD, isRealSlot } from "@/lib/adsense";

let access = { loggedIn: false, pro: false, suspended: false };
vi.mock("@/lib/billing/access", () => ({ getAccess: async () => access }));
vi.mock("@/lib/prisma", () => ({ getPrisma: () => ({}) }));

const read = (f: string) => readFileSync(f, "utf8");
const pageFiles = (dir: string) =>
  (readdirSync(dir, { recursive: true }) as string[])
    .map((f) => `${dir}/${f.split("\\").join("/")}`)
    .filter((f) => f.endsWith(".tsx"));

describe("AdSense", () => {
  it("authorizes Google as the only direct seller in ads.txt", () => {
    const lines = read("public/ads.txt").trim().split(/\r?\n/);
    expect(lines).toEqual(["google.com, pub-9542065245953914, DIRECT, f08c47fec0942fa0"]);
    expect(ADSENSE_CLIENT).toBe("ca-pub-9542065245953914");
  });

  it("loads adsbygoogle.js with the publisher ID, through the Pro-aware loader", () => {
    expect(ADSENSE_SCRIPT_SRC).toBe(
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9542065245953914",
    );
    expect(read("components/AdsLoader.tsx")).toContain("adsAllowed()");
    expect(read("components/LocaleDocument.tsx")).toContain("<AdsLoader />");
    expect(read("components/LocaleDocument.tsx")).toContain('"google-adsense-account": ADSENSE_CLIENT');
  });

  it("tags every ad unit for child treatment (TFAT = 1)", () => {
    expect(AGE_TREATMENT_CHILD).toBe("1");
    expect(read("components/AdUnit.tsx")).toContain("data-tag-for-age-treatment={AGE_TREATMENT_CHILD}");
  });

  it("has no ad unit outside components/AdUnit.tsx", () => {
    const files = [...pageFiles("app"), ...pageFiles("components")].filter((f) => f !== "components/AdUnit.tsx");
    expect(files.filter((f) => /<ins\b/.test(read(f)))).toEqual([]);
  });

  it("renders nothing for a placeholder slot", () => {
    expect(isRealSlot("[SLOT1]")).toBe(false);
    expect(isRealSlot("")).toBe(false);
    expect(isRealSlot("1234567890")).toBe(true);
    expect(Object.keys(AD_SLOTS)).toEqual(["learning", "reading"]);
  });

  it("shows ads only on the parent content pages", () => {
    const withAds = pageFiles("app/[locale]")
      .filter((f) => read(f).includes("<AdUnit"))
      .map((f) => f.replace("app/[locale]/", ""))
      .sort();
    expect(withAds).toEqual([
      "alphabet/[letter]/page.tsx",
      "alphabet/page.tsx",
      "blog/[slug]/page.tsx",
      "blog/page.tsx",
      "kindergarten/[topic]/page.tsx",
      "kindergarten/page.tsx",
      "numbers/page.tsx",
      "phonics/[skill]/page.tsx",
      "phonics/page.tsx",
      "preschool/[topic]/page.tsx",
      "preschool/page.tsx",
      "stories/page.tsx",
      "worksheets/[category]/page.tsx",
      "worksheets/page.tsx",
    ]);
    // Activities lists the games, so it stays ad-free too.
    expect(withAds).not.toContain("activities/page.tsx");
    // Never in a component (games, the story reader, tracing, quizzes…).
    expect(pageFiles("components").filter((f) => read(f).includes("<AdUnit"))).toEqual([]);
  });

  it("keeps the interactive phonics pages (FR/ES/PT sound and syllable games) ad-free", () => {
    const src = read("app/[locale]/phonics/[skill]/page.tsx");
    expect(src).toContain('const ad = locale === "en" ? <AdUnit slot={AD_SLOTS.learning} /> : null;');
    expect(src.split("<AdUnit").length - 1).toBe(1); // that English-only unit is the only one
  });

  it("uses the real ad-unit slots", () => {
    expect(AD_SLOTS).toEqual({ learning: "7307290043", reading: "4681126704" });
    expect(Object.values(AD_SLOTS).every(isRealSlot)).toBe(true);
  });

  it("keeps the single worksheet page (print and download buttons) ad-free", () => {
    const src = read("app/[locale]/worksheets/[category]/page.tsx");
    expect(src).toMatch(/if \(isSheetSlug\(locale, category\)\) return <SheetPage [^>]*\/>;/);
  });
});

describe("GET /api/ads", () => {
  beforeEach(() => {
    access = { loggedIn: false, pro: false, suspended: false };
  });

  const get = async () => {
    const { GET } = await import("@/app/api/ads/route");
    const res = await GET();
    return { body: await res.json(), cache: res.headers.get("cache-control") };
  };

  it("shows ads to visitors and free accounts, never to Pro", async () => {
    expect(await get()).toEqual({ body: { ads: true }, cache: "private, no-store" });
    access = { loggedIn: true, pro: false, suspended: false };
    expect((await get()).body).toEqual({ ads: true });
    access = { loggedIn: true, pro: true, suspended: false };
    expect((await get()).body).toEqual({ ads: false });
  });
});

describe("consent: Google's message or our banner", () => {
  type Listener = (data: unknown, success: boolean) => void;
  let listener: Listener | null;

  async function load(ads: boolean | "error", tcf: boolean) {
    vi.resetModules();
    listener = null;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        if (ads === "error") throw new Error("offline");
        return new Response(JSON.stringify({ ads }));
      }),
    );
    const win: Record<string, unknown> = {};
    if (tcf) win.__tcfapi = (_cmd: string, _v: number, cb: Listener) => (listener = cb);
    vi.stubGlobal("window", win);
    return import("@/lib/ads-client");
  }

  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("uses our banner for Pro subscribers and when the check fails, with no ads", async () => {
    for (const ads of [false, "error"] as const) {
      const lib = await load(ads, true);
      expect(await lib.adsAllowed()).toBe(false);
      const seen: unknown[] = [];
      lib.watchGoogleConsent((s) => seen.push(s));
      await vi.runAllTimersAsync();
      expect(seen).toEqual([{ applies: false }]);
    }
  });

  it("uses our banner when Google's message never appears", async () => {
    const lib = await load(true, false);
    const seen: unknown[] = [];
    lib.watchGoogleConsent((s) => seen.push(s));
    await vi.advanceTimersByTimeAsync(6000);
    expect(seen).toEqual([{ applies: false }]);
  });

  it("uses our banner outside the EEA/UK/CH", async () => {
    const lib = await load(true, true);
    const seen: unknown[] = [];
    lib.watchGoogleConsent((s) => seen.push(s));
    await vi.advanceTimersByTimeAsync(10);
    listener!({ gdprApplies: false, eventStatus: "tcloaded" }, true);
    await vi.advanceTimersByTimeAsync(6000);
    expect(seen).toEqual([{ applies: false }]);
  });

  it("follows Google's message in the EEA/UK/CH, including later changes", async () => {
    const lib = await load(true, true);
    const seen: unknown[] = [];
    lib.watchGoogleConsent((s) => seen.push(s));
    await vi.advanceTimersByTimeAsync(10);
    listener!({ gdprApplies: true, eventStatus: "cmpuishown" }, true);
    const yes = { purpose: { consents: { 1: true } }, vendor: { consents: { 755: true } } };
    listener!({ gdprApplies: true, eventStatus: "useractioncomplete", ...yes }, true);
    listener!({ gdprApplies: true, eventStatus: "useractioncomplete", purpose: { consents: { 1: false } } }, true);
    await vi.advanceTimersByTimeAsync(6000); // the "never answers" timer must not fire
    expect(seen).toEqual([
      { applies: true, analytics: null },
      { applies: true, analytics: true },
      { applies: true, analytics: false },
    ]);
  });
});
