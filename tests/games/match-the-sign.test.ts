import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import MatchTheSignGame, { HARD_FROM, buildRounds, lookAlikes } from "@/components/games/MatchTheSignGame";
import { getGame } from "@/lib/games-data";
import { paramsExist } from "@/lib/i18n/known-params";
import { isPremiumGame } from "@/lib/billing/premium";
import { letterGameGuide } from "@/lib/game-guide";
import { loadGameChildren, saveGameScore } from "@/lib/games/child-progress";

describe("Match the Sign", () => {
  it("plays 10 different letters, each with 3 different choices that include the answer", () => {
    for (let n = 0; n < 50; n++) {
      const rounds = buildRounds();
      expect(rounds).toHaveLength(10);
      expect(new Set(rounds.map((r) => r.answer.slug)).size).toBe(10);
      for (const r of rounds) {
        expect(r.choices).toHaveLength(3);
        expect(new Set(r.choices.map((c) => c.slug)).size).toBe(3);
        expect(r.choices.map((c) => c.slug)).toContain(r.answer.slug);
      }
    }
  });

  it("knows the look-alike handshapes", () => {
    expect(lookAlikes("m")).toEqual(["n"]);
    expect(lookAlikes("u").sort()).toEqual(["r", "v"]);
    expect(lookAlikes("a").sort()).toEqual(["e", "s", "t"]);
    expect(lookAlikes("h")).toEqual(["g"]);
    expect(lookAlikes("b")).toEqual([]);
  });

  it("adds one look-alike from round 6 on, never in rounds 1-5 on purpose", () => {
    let hardWithLookAlike = 0;
    for (let n = 0; n < 200; n++) {
      buildRounds().forEach((r, i) => {
        const similar = lookAlikes(r.answer.slug);
        const tricky = r.choices.filter((c) => similar.includes(c.slug)).length;
        if (i + 1 >= HARD_FROM && similar.length) {
          expect(tricky).toBeGreaterThanOrEqual(1);
          hardWithLookAlike++;
        }
      });
    }
    expect(hardWithLookAlike).toBeGreaterThan(0);
  });

  it("is a free English game, with no French, Spanish or Portuguese page", () => {
    expect(getGame("match-the-sign")?.isPremium).toBe(false);
    expect(isPremiumGame("en", "match-the-sign")).toBe(false);
    expect(paramsExist("/games/[slug]", { slug: "match-the-sign" }, "en")).toBe(true);
    for (const l of ["fr", "es", "pt"] as const) expect(paramsExist("/games/[slug]", { slug: "match-the-sign" }, l)).toBe(false);
  });

  it("has its guide text, never asking the child to listen or speak", () => {
    const blocks = letterGameGuide("en", "match-the-sign");
    expect(blocks.map((b) => b.id)).toEqual(["how", "learns", "age", "faq", "more"]);
    const text = JSON.stringify(blocks);
    expect(text).not.toMatch(/Listen button|say the letter|say its name|name the pictures|hear the/i);
    expect(text).toContain("nothing to say out loud");
  });

  it("renders without audio: no audio element, no speech", () => {
    const html = renderToStaticMarkup(createElement(MatchTheSignGame));
    expect(html).not.toMatch(/<audio|speechSynthesis/);
    expect(html).toContain("Which letter is this sign?");
    expect(html).toContain('aria-pressed="true"');
  });
});

describe("game progress helpers", () => {
  it("lists English learners first and returns [] when signed out or offline", async () => {
    const ok = vi.fn(async () => new Response(JSON.stringify({ children: [{ id: "f", firstName: "Lea", language: "FR" }, { id: "e", firstName: "Sam", language: "EN" }] })));
    expect(await loadGameChildren(ok as unknown as typeof fetch)).toEqual([{ id: "e", firstName: "Sam" }, { id: "f", firstName: "Lea" }]);
    const out = vi.fn(async () => new Response("{}", { status: 401 }));
    expect(await loadGameChildren(out as unknown as typeof fetch)).toEqual([]);
    const offline = vi.fn(async () => {
      throw new Error("offline");
    });
    expect(await loadGameChildren(offline as unknown as typeof fetch)).toEqual([]);
  });

  it("posts the score and never throws", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetcher = vi.fn(async () => new Response("{}"));
    expect(await saveGameScore("match-the-sign", "c1", 80, fetcher as unknown as typeof fetch)).toBe(true);
    expect(fetcher).toHaveBeenCalledWith("/api/games/match-the-sign/progress", expect.objectContaining({ method: "POST", body: JSON.stringify({ childId: "c1", score: 80 }) }));
    const failing = vi.fn(async () => {
      throw new Error("offline");
    });
    expect(await saveGameScore("match-the-sign", "c1", 80, failing as unknown as typeof fetch)).toBe(false);
    warn.mockRestore();
  });
});
