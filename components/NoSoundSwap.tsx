"use client";

import type { ReactNode } from "react";
import { useNoSound } from "@/lib/no-sound";

// Shows `sound` normally and `noSound` in "No sound needed" mode
// (lib/no-sound.ts). The server HTML always has `sound`, so static pages keep
// their text for search engines; the swap happens in the browser.
export default function NoSoundSwap({ sound, noSound }: { sound: ReactNode; noSound: ReactNode }) {
  const [on] = useNoSound("en");
  return <>{on ? noSound : sound}</>;
}
