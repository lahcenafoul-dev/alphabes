"use client";

import { speak } from "@/lib/speech";
import { flashLook } from "@/lib/no-sound";
import { InlineIcon } from "@/components/UiIcon";

// "Listen & Repeat" on the English letter pages and flashcards. In "No sound
// needed" mode (lib/no-sound.ts) it is "Look & Point" instead: nothing is
// said, and the thing to look at glows (the elements matching `look`, or else
// the nearest [data-look] around the button); `lookExtra` shows under it.
// Both versions are in the server HTML; app/globals.css shows one of them
// from the first paint (html.no-sound, lib/no-sound-head.ts).
export default function SpeakButton({
  text,
  className,
  ariaLabel,
  lookLabel,
  look,
  lookExtra,
}: {
  text: string;
  className?: string;
  ariaLabel?: string;
  /** The button's name in "No sound needed" mode. */
  lookLabel?: string;
  /** A CSS selector for what glows in "No sound needed" mode. */
  look?: string;
  lookExtra?: React.ReactNode;
}) {
  return (
    <>
      <span className="sound-only contents">
        <button type="button" onClick={() => speak(text)} className={className} aria-label={ariaLabel}>
          <InlineIcon name="listen" />
          Listen &amp; Repeat
        </button>
      </span>
      <span className="no-sound-only">
        <button
          type="button"
          data-look-point
          onClick={(e) => {
            const near = e.currentTarget.closest("[data-look]");
            flashLook(look ? document.querySelectorAll(look) : near ? [near] : []);
          }}
          className={className}
          aria-label={lookLabel}
        >
          <InlineIcon name="eye" />
          Look &amp; Point
        </button>
        {lookExtra}
      </span>
    </>
  );
}
