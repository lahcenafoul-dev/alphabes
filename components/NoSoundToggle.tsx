"use client";

// The "No sound needed" switch (lib/no-sound.ts), English pages only:
// - "site" / "owl": in the header (components/SiteHeader.tsx and the home
//   page's header in components/home/OwlHome.tsx). The label shows from
//   1536 px; below that, only the muted-speaker icon, with the full name as
//   its accessible name and tooltip. Below 390 px the header has no room for
//   it, so it is only in the mobile menu's row there.
// - "row": a labelled row inside the mobile menu (components/MobileMenu.tsx).
// It turns the mode on for this device; a signed-in parent can also set it
// per child on the child's dashboard page. Before the page's script starts,
// app/globals.css already shows it "on" when html.no-sound is set.
import { useNoSound } from "@/lib/no-sound";

/** A speaker with a slash through it. */
export function MutedSpeakerIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`flex-none ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" />
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
      <path d="M2.5 2.5l19 19" strokeWidth="2.2" />
    </svg>
  );
}

export default function NoSoundToggle({ variant = "site" }: { variant?: "site" | "owl" | "row" }) {
  const [on, setOn] = useNoSound("en");

  if (variant === "row") {
    return (
      <button
        type="button"
        aria-pressed={on}
        data-no-sound-row
        onClick={() => setOn(!on)}
        className="flex w-full items-center justify-between gap-3 rounded-block px-3 py-2 text-left hover:bg-owl-lilac"
      >
        <span className="flex items-center gap-2.5">
          <MutedSpeakerIcon />
          No sound needed
        </span>
        <span aria-hidden="true" className={`relative h-7 w-12 flex-none rounded-full transition-colors ${on ? "bg-owl-purple" : "bg-chalkboard/25"}`}>
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left] ${on ? "left-6" : "left-1"}`} />
        </span>
      </button>
    );
  }

  const shape = variant === "owl" ? "rounded-full" : "rounded-block";
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="No sound needed"
      title={on ? "No sound needed: on" : "No sound needed: off"}
      data-no-sound-toggle
      onClick={() => setOn(!on)}
      className={`inline-flex h-10 min-w-10 shrink-0 items-center max-[389px]:hidden justify-center gap-1.5 border-2 px-2 font-display text-sm font-bold leading-tight transition ${shape} ${
        on ? "border-owl-purple bg-owl-purple text-white" : "border-owl-lilac bg-white text-owl-purple-dark hover:border-owl-purple"
      }`}
    >
      <MutedSpeakerIcon className="h-5 w-5" />
      <span aria-hidden="true" className="hidden whitespace-nowrap min-[1536px]:inline">
        No sound needed
      </span>
    </button>
  );
}
