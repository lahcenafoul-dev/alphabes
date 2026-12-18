import Link from "next/link";

// On the Beginning Sound page and in the game, only in "No sound needed" mode
// (the .no-sound-only wrapper, app/globals.css): the game is about hearing
// the first sound of a word, so it is hidden from the game lists then.
export default function BeginningSoundNote({ className = "" }: { className?: string }) {
  return (
    <div className="no-sound-only">
      <p data-no-sound-note className={`max-w-2xl rounded-block bg-owl-lilac p-4 text-sm text-owl-ink ${className}`}>
        <strong>No sound needed is on.</strong> Beginning Sound is about hearing the first sound of a word, so it is
        hidden from the game lists in this mode. Try{" "}
        <Link href="/games/match-the-sign" className="font-bold text-owl-purple underline">Match the Sign</Link> or{" "}
        <Link href="/games/find-the-letter" className="font-bold text-owl-purple underline">Find the Letter</Link> instead.
      </p>
    </div>
  );
}
