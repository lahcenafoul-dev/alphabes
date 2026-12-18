// "No sound needed" mode (English site only): for Deaf and hard of hearing
// and non-speaking children. Stored on this device (localStorage) and, for a
// signed-in parent, on each child profile (ChildProfile.noSound, set on the
// child's dashboard page). When it is on, on English pages:
// - nothing plays: lib/speech.ts and lib/sounds.ts check isNoSoundActive();
// - "Listen & Repeat" becomes "Look & Point", listen buttons are hidden;
// - every sound cue has a visual one (flash, shake, stars);
// - stories highlight the text word by word;
// - the child is never asked to say anything out loud.
// French, Spanish and Portuguese pages ignore it (they keep their sound).
import { useCallback, useSyncExternalStore } from "react";

export const NO_SOUND_STORAGE_KEY = "alphabes-no-sound";
/** The child picked as player or reader on this device (games, story reader). */
export const CURRENT_CHILD_STORAGE_KEY = "alphabes-current-child";
/** Set on <html> on English pages while the mode is on (lib/no-sound-head.ts before the first paint, then setNoSound). */
export const NO_SOUND_CLASS = "no-sound";
const EVENT = "alphabes-no-sound-change";

function read(): boolean {
  try {
    return localStorage.getItem(NO_SOUND_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Turns the mode on or off on this device (every open tab follows). */
export function setNoSound(on: boolean) {
  try {
    if (on) localStorage.setItem(NO_SOUND_STORAGE_KEY, "1");
    else localStorage.removeItem(NO_SOUND_STORAGE_KEY);
  } catch {
    // Storage blocked: the mode still applies until the page is left.
    memory = on;
  }
  // Anything already being read aloud stops at once.
  if (on) window.speechSynthesis?.cancel();
  syncHtmlClass();
  window.dispatchEvent(new Event(EVENT));
}

// Fallback when localStorage can't be written (private browsing on old Safari).
let memory: boolean | null = null;

function isEnglishPage(): boolean {
  return (document.documentElement.lang || "en").toLowerCase().startsWith("en");
}

/** Puts the "no-sound" class on <html> to match the setting (English pages only). */
export function syncHtmlClass() {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle(NO_SOUND_CLASS, isNoSoundOn() && isEnglishPage());
}

/** Remembers which child is playing or reading on this device ("" for no one). */
export function setCurrentChild(childId: string) {
  try {
    if (childId) localStorage.setItem(CURRENT_CHILD_STORAGE_KEY, childId);
    else localStorage.removeItem(CURRENT_CHILD_STORAGE_KEY);
  } catch {
    // Not remembered: the child page switch then leaves this device as it is.
  }
}

/** The child last picked as player or reader on this device, or "". */
export function currentChild(): string {
  try {
    return localStorage.getItem(CURRENT_CHILD_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

/**
 * The child page switch: on turns this device on; off turns it off only when
 * that child is the one currently picked here, so another child keeps it.
 */
export function applyChildSetting(childId: string, on: boolean) {
  if (on) setNoSound(true);
  else if (currentChild() === childId) setNoSound(false);
}

/** Whether the mode is on for this device, whatever the page's language. */
export function isNoSoundOn(): boolean {
  if (typeof window === "undefined") return false;
  return memory ?? read();
}

/** Whether the mode applies here: on, and the page is in English. */
export function isNoSoundActive(): boolean {
  if (typeof document === "undefined") return false;
  return isNoSoundOn() && isEnglishPage();
}

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== NO_SOUND_STORAGE_KEY) return;
    syncHtmlClass();
    onChange();
  };
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * The mode for a component: `[on, set]`. The server render (and the first
 * render in the browser) is always "off", so static pages hydrate cleanly,
 * then it switches. `locale` other than "en" always reads "off".
 */
export function useNoSound(locale: string = "en"): [boolean, (on: boolean) => void] {
  const on = useSyncExternalStore(subscribe, isNoSoundOn, () => false);
  const set = useCallback((value: boolean) => setNoSound(value), []);
  return [on && locale === "en", set];
}

/** Makes the elements glow for a moment (the "look" cue of "No sound needed" mode). */
export function flashLook(targets: Iterable<Element>) {
  for (const el of targets) {
    el.classList.remove("look-flash");
    // Restart the animation on a second tap.
    void (el as HTMLElement).offsetWidth;
    el.classList.add("look-flash");
    setTimeout(() => el.classList.remove("look-flash"), 1900);
  }
}
