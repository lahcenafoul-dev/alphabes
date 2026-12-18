// Browser side of a game's progress: the signed-in parent's children (for the
// picker) and the score save. The game pages are static, so the browser asks
// for the children itself: signed out (401) or offline means no picker and no
// saving, and the game plays the same. Same rules as the story reader
// (app/[locale]/stories/[slug]/story-reader.tsx).

/** `noSound`: the profile has "No sound needed" on (only set when true). */
export type GameChild = { id: string; firstName: string; noSound?: true };

/** The parent's children, those who learn in English first. Never throws. */
export async function loadGameChildren(fetcher: typeof fetch = fetch): Promise<GameChild[]> {
  try {
    const res = await fetcher("/api/children", { credentials: "same-origin" });
    if (!res.ok) return [];
    const data = (await res.json()) as { children?: { id: string; firstName: string; language?: string; noSound?: boolean }[] };
    const all = data.children ?? [];
    const ordered = [...all.filter((c) => c.language === "EN"), ...all.filter((c) => c.language !== "EN")];
    return ordered.map(({ id, firstName, noSound }) => ({ id, firstName, ...(noSound && { noSound: true as const }) }));
  } catch {
    return [];
  }
}

/** Saves one finished game (score in %) for a child. Never throws: a failed save only logs. */
export async function saveGameScore(slug: string, childId: string, score: number, fetcher: typeof fetch = fetch): Promise<boolean> {
  try {
    const res = await fetcher(`/api/games/${slug}/progress`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ childId, score }),
    });
    if (!res.ok) console.warn("Game progress not saved", res.status);
    return res.ok;
  } catch (e) {
    console.warn("Game progress not saved", e);
    return false;
  }
}
