"use client";

import { useEffect, useMemo, useState } from "react";
import { InlineIcon } from "@/components/UiIcon";

/** The words of a page, for the read-along (spaces kept with the word before). */
export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

/** How long a word stays marked: a little longer for long words, and at the end of a sentence. */
export function wordMs(word: string): number {
  return 420 + 55 * word.replace(/[^\p{L}\p{N}]/gu, "").length + (/[.!?…]["”»]?$/.test(word) ? 450 : /[,;:]$/.test(word) ? 200 : 0);
}

// The story text in "No sound needed" mode (lib/no-sound.ts), English stories
// only: no audio at all. Each word is marked in turn, as a grown-up's finger
// would follow it, starting when the page opens; "Read again" starts over,
// "Pause" stops, and tapping a word marks that one.
export default function ReadAlong({ text, className }: { text: string; className?: string }) {
  const words = useMemo(() => splitWords(text), [text]);
  const [at, setAt] = useState(0);
  const [running, setRunning] = useState(true);

  // A new page starts again from its first word.
  useEffect(() => {
    setAt(0);
    setRunning(true);
  }, [text]);

  useEffect(() => {
    if (!running) return;
    if (at >= words.length) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(() => setAt((i) => i + 1), wordMs(words[at] ?? ""));
    return () => clearTimeout(timer);
  }, [at, running, words]);

  const done = !running && at >= words.length;

  return (
    <>
      <p className={className} data-read-along>
        {words.map((w, i) => (
          <span key={`${i}-${w}`}>
            <span
              onClick={() => {
                setRunning(false);
                setAt(i);
              }}
              className={`story-word cursor-pointer ${i === at && !done ? "story-word-on" : ""}`}
              data-on={i === at && !done ? "" : undefined}
            >
              {w}
            </span>{" "}
          </span>
        ))}
      </p>
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => {
            if (running) setRunning(false);
            else {
              if (at >= words.length - 1) setAt(0);
              setRunning(true);
            }
          }}
          className="flex items-center gap-2 rounded-block bg-crayon-blue px-4 py-2 font-bold text-white"
        >
          <InlineIcon name={running ? "stop" : "eye"} />
          {running ? "Pause" : done ? "Read again" : "Read with me"}
        </button>
      </div>
    </>
  );
}
