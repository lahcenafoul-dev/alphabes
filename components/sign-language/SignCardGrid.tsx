"use client";

// The ASL A–Z grid on /sign-language: each card shows the handshape, the
// letter (Aa) and the word's cartoon. A click opens a dialog with a big
// handshape and how to make it. Works without sound. J and Z have their
// motion arrow in the picture, and the hand gently traces the letter's path
// (globals.css, off with reduced motion).
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import WordIllustration from "@/components/WordIllustration";
import { SIGN_LETTERS, signImage, type SignLetter } from "@/lib/sign-language";

export function Handshape({ letter, className, big }: { letter: SignLetter; className?: string; big?: boolean }) {
  return (
    <span className={`inline-block ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={signImage(letter.slug)}
        alt={`ASL handshape for the letter ${letter.upper}`}
        width={big ? 320 : 120}
        height={big ? 320 : 120}
        loading={big ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-contain ${letter.motion ? `asl-trace-${letter.motion}` : ""}`}
      />
    </span>
  );
}

export default function SignCardGrid() {
  const [open, setOpen] = useState<SignLetter | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {SIGN_LETTERS.map((l) => (
          <li key={l.slug}>
            <button
              type="button"
              onClick={() => setOpen(l)}
              aria-label={`Letter ${l.upper}: show how to sign it`}
              className="flex w-full flex-col items-center rounded-block border-2 border-owl-purple/15 bg-white p-3 shadow-block transition hover:border-owl-purple hover:shadow-blockHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-owl-purple"
            >
              <Handshape letter={l} className="h-24 w-24" />
              <span className="mt-2 font-display text-3xl font-extrabold text-owl-purple-dark">
                {l.upper}
                {l.slug}
              </span>
              <span className="mt-1 flex items-center gap-2 text-sm font-bold text-owl-ink/80">
                <WordIllustration word={l.word} size={40} className="h-10 w-10" />
                {l.word}
              </span>
              {l.motion && (
                <span className="mt-1 rounded-full bg-owl-lilac px-2 py-0.5 text-xs font-bold text-owl-purple-dark">
                  Moving letter
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A click on the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) setOpen(null);
        }}
        aria-labelledby="sign-dialog-title"
        className="w-[min(92vw,30rem)] rounded-block bg-paper p-0 shadow-block backdrop:bg-owl-ink/60"
      >
        {open && (
          <div className="p-6 text-center">
            <h2 id="sign-dialog-title" className="font-display text-4xl font-extrabold text-owl-purple-dark">
              {open.upper}
              {open.slug} <span className="text-2xl text-owl-ink/70">is for {open.word}</span>
            </h2>
            <Handshape letter={open} big className="mx-auto mt-4 h-64 w-64 max-[380px]:h-52 max-[380px]:w-52" />
            <WordIllustration word={open.word} size={96} className="mx-auto mt-2 h-24 w-24" />
            <p className="mt-4 text-left text-lg leading-relaxed">
              <strong>How to make it: </strong>
              {open.how}
            </p>
            {open.motion && (
              <p className="mt-2 text-left text-sm text-owl-muted">
                {open.upper} is a moving letter: the arrow shows the path your hand draws.
              </p>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href={`/alphabet/${open.slug}`}
                className="rounded-block bg-owl-purple px-5 py-3 font-display font-bold text-white shadow-block hover:shadow-blockHover"
              >
                Learn the letter {open.upper}
              </Link>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="rounded-block border-2 border-owl-ink/20 px-5 py-3 font-display font-bold hover:border-owl-purple"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
