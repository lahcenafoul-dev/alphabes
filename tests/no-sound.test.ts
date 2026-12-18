import { readFileSync } from "fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CURRENT_CHILD_STORAGE_KEY, NO_SOUND_CLASS, NO_SOUND_STORAGE_KEY, applyChildSetting, isNoSoundActive, isNoSoundOn, setCurrentChild, setNoSound } from "@/lib/no-sound";
import { NO_SOUND_HEAD_SCRIPT } from "@/lib/no-sound-head";
import { letterGameGuide, numberGameGuide } from "@/lib/game-guide";
import { speak, speakIn } from "@/lib/speech";
import { chime } from "@/lib/sounds";
import { splitWords, wordMs } from "@/components/stories/ReadAlong";
import SpeakButton from "@/components/SpeakButton";
import { loadGameChildren } from "@/lib/games/child-progress";
import { loadReader } from "@/app/[locale]/stories/[slug]/story-reader";
import { buildQuestion } from "@/components/games/AlphabetQuizGame";

/** A browser with localStorage, a page language and speech, enough for lib/no-sound.ts. */
function fakeBrowser(lang: string) {
  const store = new Map<string, string>();
  const synth = { cancel: vi.fn(), speak: vi.fn(), getVoices: () => [], addEventListener: vi.fn(), removeEventListener: vi.fn() };
  const audioContext = vi.fn();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
  vi.stubGlobal("window", {
    speechSynthesis: synth,
    AudioContext: audioContext,
    dispatchEvent: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
  const classes = new Set<string>();
  vi.stubGlobal("document", {
    documentElement: {
      lang,
      classList: {
        add: (c: string) => void classes.add(c),
        contains: (c: string) => classes.has(c),
        toggle: (c: string, force: boolean) => void (force ? classes.add(c) : classes.delete(c)),
      },
    },
  });
  vi.stubGlobal("SpeechSynthesisUtterance", class {
    constructor(public text: string) {}
  });
  return { store, synth, audioContext, classes };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("No sound needed mode", () => {
  it("is off by default and on the server", () => {
    expect(isNoSoundOn()).toBe(false);
    expect(isNoSoundActive()).toBe(false);
    fakeBrowser("en");
    expect(isNoSoundActive()).toBe(false);
  });

  it("is stored on the device and applies on English pages only", () => {
    const { store, synth } = fakeBrowser("en");
    setNoSound(true);
    expect(store.get(NO_SOUND_STORAGE_KEY)).toBe("1");
    expect(synth.cancel).toHaveBeenCalled();
    expect(isNoSoundActive()).toBe(true);
    (document.documentElement as { lang: string }).lang = "fr";
    expect(isNoSoundActive()).toBe(false);
    setNoSound(false);
    expect(store.has(NO_SOUND_STORAGE_KEY)).toBe(false);
  });

  it("silences speech and the game sounds when on", async () => {
    const { synth, audioContext } = fakeBrowser("en");
    setNoSound(true);
    speak("A");
    expect(synth.speak).not.toHaveBeenCalled();
    const onEnd = vi.fn();
    expect(await speakIn("en", "Hello", 1, onEnd)).toBe("ok");
    await new Promise((r) => setTimeout(r, 5));
    expect(onEnd).toHaveBeenCalled();
    expect(synth.speak).not.toHaveBeenCalled();
    chime();
    expect(audioContext).not.toHaveBeenCalled();
  });

  it("still speaks when off", () => {
    const { synth } = fakeBrowser("en");
    speak("A");
    expect(synth.speak).toHaveBeenCalledTimes(1);
  });

  it("server-renders both versions, the no-sound one hidden by CSS until html.no-sound", () => {
    const html = renderToStaticMarkup(createElement(SpeakButton, { text: "A", lookLabel: "Look at A" }));
    expect(html).toMatch(/<span class="sound-only contents"><button[^>]*>.*Listen &amp; Repeat/);
    expect(html).toMatch(/<span class="no-sound-only"><button[^>]*data-look-point[^>]*>.*Look &amp; Point/);
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toContain("html.no-sound .sound-only { display: none !important; }");
    expect(css).toContain(".no-sound-only { display: none !important; }");
  });

  it("sets the html class before the first paint, with the same key and class", () => {
    const { classes } = fakeBrowser("en");
    new Function(NO_SOUND_HEAD_SCRIPT)();
    expect(classes.has(NO_SOUND_CLASS)).toBe(false);
    localStorage.setItem(NO_SOUND_STORAGE_KEY, "1");
    new Function(NO_SOUND_HEAD_SCRIPT)();
    expect(classes.has(NO_SOUND_CLASS)).toBe(true);
    // Toggling keeps the class in step.
    setNoSound(false);
    expect(classes.has(NO_SOUND_CLASS)).toBe(false);
    setNoSound(true);
    expect(classes.has(NO_SOUND_CLASS)).toBe(true);
    const layout = readFileSync("components/LocaleDocument.tsx", "utf8");
    expect(layout).toMatch(/<head>\s*\{\/\*[\s\S]*?\*\/\}\s*<script dangerouslySetInnerHTML=\{\{ __html: NO_SOUND_HEAD_SCRIPT \}\} \/>\s*<\/head>/);
  });

  it("never sets the html class on French pages", () => {
    const { classes } = fakeBrowser("fr");
    setNoSound(true);
    expect(classes.has(NO_SOUND_CLASS)).toBe(false);
  });

  it("child page switch: on turns the device on; off only for the current child", () => {
    const { store } = fakeBrowser("en");
    applyChildSetting("sam", true);
    expect(isNoSoundOn()).toBe(true);
    setCurrentChild("lea");
    applyChildSetting("sam", false);
    expect(isNoSoundOn()).toBe(true);
    setCurrentChild("sam");
    expect(store.get(CURRENT_CHILD_STORAGE_KEY)).toBe("sam");
    applyChildSetting("sam", false);
    expect(isNoSoundOn()).toBe(false);
    setCurrentChild("");
    expect(store.has(CURRENT_CHILD_STORAGE_KEY)).toBe(false);
  });

  it("tells parents of the sound games that the listen button is hidden in the mode", () => {
    const line = "In No sound needed mode, the listen button is hidden.";
    expect(JSON.stringify(letterGameGuide("en", "beginning-sound"))).toContain(line);
    for (const k of ["count", "missing", "match", "compare", "balloons"] as const) expect(JSON.stringify(numberGameGuide("en", k))).toContain(line);
    for (const slug of ["find-the-letter", "match-letter-picture", "match-the-sign", "letter-tracing"]) expect(JSON.stringify(letterGameGuide("en", slug))).not.toContain(line);
    expect(JSON.stringify(numberGameGuide("fr", "count"))).not.toContain(line);
  });

  it("marks story words at a child's pace", () => {
    expect(splitWords("  Pip  ran to the pond. ")).toEqual(["Pip", "ran", "to", "the", "pond."]);
    expect(wordMs("pond.")).toBeGreaterThan(wordMs("pond"));
    expect(wordMs("a")).toBeGreaterThanOrEqual(400);
  });

  it("passes a child's profile setting to the games and the story reader", async () => {
    const fetcher = vi.fn(async () =>
      new Response(JSON.stringify({ children: [{ id: "a", firstName: "Sam", language: "EN", noSound: true }, { id: "b", firstName: "Lea", language: "EN", noSound: false }] })),
    ) as unknown as typeof fetch;
    expect(await loadGameChildren(fetcher)).toEqual([{ id: "a", firstName: "Sam", noSound: true }, { id: "b", firstName: "Lea" }]);
    expect((await loadReader("en", fetcher)).children).toEqual([{ id: "a", firstName: "Sam", noSound: true }, { id: "b", firstName: "Lea" }]);
  });

  it("asks no sound questions in the alphabet quiz", () => {
    for (let i = 0; i < 200; i++) expect(buildQuestion(true).kind).toBeUndefined();
  });

  it("has its migration: one new column, off for existing children", () => {
    const sql = readFileSync("prisma/migrations/20261218130000_child_no_sound/migration.sql", "utf8");
    expect(sql).toContain(`ALTER TABLE "ChildProfile" ADD COLUMN "noSound" BOOLEAN NOT NULL DEFAULT false;`);
    expect(readFileSync("prisma/schema.prisma", "utf8")).toMatch(/noSound\s+Boolean\s+@default\(false\)/);
  });
});
