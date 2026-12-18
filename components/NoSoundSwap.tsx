import type { ReactNode } from "react";

// Shows `sound` normally and `noSound` in "No sound needed" mode
// (lib/no-sound.ts). Both are in the server HTML (the sound text stays for
// search engines); app/globals.css shows the right one from the first paint,
// using the class lib/no-sound-head.ts puts on <html>. `block` for content
// with headings or paragraphs (a div wrapper instead of a span); either way
// the wrapper is display: contents, so the layout is unchanged.
export default function NoSoundSwap({ sound, noSound, block }: { sound: ReactNode; noSound: ReactNode; block?: boolean }) {
  const Tag = block ? "div" : "span";
  return (
    <>
      <Tag className="sound-only contents">{sound}</Tag>
      <Tag className="no-sound-only">{noSound}</Tag>
    </>
  );
}
