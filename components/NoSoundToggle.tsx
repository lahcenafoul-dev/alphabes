"use client";

// The "No sound needed" switch in the English headers (components/SiteHeader.tsx
// and the home page's header in components/home/OwlHome.tsx). It turns the
// mode on for this device (lib/no-sound.ts); a signed-in parent can also set
// it per child on the child's dashboard page. The label shows from 1280 px;
// below that the header is full, so only the owl shows, with the full name
// as its accessible name and tooltip. On: filled purple, white owl.
import { useNoSound } from "@/lib/no-sound";

function OwlIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 flex-none">
      <path d="M8 7l4 4M24 7l-4 4" stroke={on ? "#fff" : "#6A4CFF"} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="16" cy="18" rx="11" ry="11" fill={on ? "#fff" : "#6A4CFF"} />
      <circle cx="12" cy="15.5" r="3.6" fill={on ? "#6A4CFF" : "#fff"} />
      <circle cx="20" cy="15.5" r="3.6" fill={on ? "#6A4CFF" : "#fff"} />
      <circle cx="12" cy="15.5" r="1.5" fill={on ? "#fff" : "#1D1846"} />
      <circle cx="20" cy="15.5" r="1.5" fill={on ? "#fff" : "#1D1846"} />
      <path d="M14.4 19.5h3.2L16 21.6z" fill="#FFB020" />
    </svg>
  );
}

export default function NoSoundToggle({ variant = "site" }: { variant?: "site" | "owl" }) {
  const [on, setOn] = useNoSound("en");
  const shape = variant === "owl" ? "rounded-full" : "rounded-block";
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="No sound needed"
      title={on ? "No sound needed: on" : "No sound needed: off"}
      data-no-sound-toggle
      onClick={() => setOn(!on)}
      className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border-2 px-1.5 font-display text-sm font-bold leading-tight transition xl:px-2 ${shape} ${
        on ? "border-owl-purple bg-owl-purple text-white" : "border-owl-lilac bg-white text-owl-purple-dark hover:border-owl-purple"
      }`}
    >
      <OwlIcon on={on} />
      <span aria-hidden="true" className="hidden whitespace-nowrap xl:inline">
        No sound needed
      </span>
    </button>
  );
}
