"use client";

// Match the Sign (/games/match-the-sign, English only, free): ASL
// fingerspelling handshapes and their letters. Two modes: "Hand → Letter"
// shows a handshape and three letters, "Letter → Hand" shows a letter and three
// handshapes. Fully visual, no sound at all: a right answer pops a star and the
// owl hops, a wrong one shakes and fades so the child picks again, and the end
// screen has confetti. Big tap targets, no timer. When a signed-in parent picks
// a child, the score (first-try answers, in %) is saved to that child's
// dashboard (lib/games/child-progress.ts).
import { useEffect, useRef, useState } from "react";
import Owl, { type OwlMood } from "@/components/home/Owl";
import { Confetti, bigButton } from "@/components/number-games/GameFrame";
import { SIGN_LETTERS, signImage, type SignLetter } from "@/lib/sign-language";
import { pickDistractors, shuffle } from "@/lib/games/utils";
import { loadGameChildren, saveGameScore, type GameChild } from "@/lib/games/child-progress";
import { setCurrentChild, setNoSound } from "@/lib/no-sound";

const SLUG = "match-the-sign";
const ROUNDS = 10;
const CHOICES = 3;

export type SignMode = "hand-to-letter" | "letter-to-hand";
type Round = { answer: SignLetter; choices: SignLetter[] };

// Handshapes that are easy to mix up: M/N, U/V, K/P, A/S/T/E, R/U, G/H.
const LOOK_ALIKE_GROUPS = ["mn", "uv", "kp", "aste", "ru", "gh"];
/** The letters whose handshape looks like this one's ("u" → v and r). */
export function lookAlikes(slug: string): string[] {
  const found = LOOK_ALIKE_GROUPS.filter((g) => g.includes(slug)).flatMap((g) => g.split(""));
  return [...new Set(found)].filter((s) => s !== slug);
}
/** Rounds from this one on (1-based) are harder: one choice looks like the answer. */
export const HARD_FROM = 6;

/**
 * Ten different letters, each with two other letters to choose from. Rounds
 * 1–5 get random ones; from round 6, one of the two looks like the answer
 * (M/N, U/V…) when the letter has a look-alike.
 */
export function buildRounds(): Round[] {
  const order = shuffle(SIGN_LETTERS).slice(0, ROUNDS);
  return order.map((answer, i) => {
    const similar = i + 1 >= HARD_FROM ? shuffle(lookAlikes(answer.slug))[0] : undefined;
    const tricky = similar ? SIGN_LETTERS.find((l) => l.slug === similar) : undefined;
    const others = SIGN_LETTERS.filter((l) => l !== tricky);
    const distractors = tricky
      ? [tricky, ...pickDistractors(others, answer, CHOICES - 2)]
      : pickDistractors(SIGN_LETTERS, answer, CHOICES - 1);
    return { answer, choices: shuffle([answer, ...distractors]) };
  });
}

const STAR = "M12 2l2.6 6.6L21 9.3l-5 4.4 1.6 6.8L12 17l-5.6 3.5L8 13.7 3 9.3l6.4-.7z";

function Star({ on, className }: { on: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d={STAR} fill={on ? "#FFB020" : "#ECE7FF"} stroke={on ? "#E09400" : "#D9D1FF"} strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

function Hand({ letter, alt, className, moving }: { letter: SignLetter; alt: string; className: string; moving?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={signImage(letter.slug)}
      alt={alt}
      width={320}
      height={320}
      draggable={false}
      className={`object-contain ${moving && letter.motion ? `asl-trace-${letter.motion}` : ""} ${className}`}
    />
  );
}

export default function MatchTheSignGame() {
  const [mode, setMode] = useState<SignMode>("hand-to-letter");
  const [rounds, setRounds] = useState<Round[]>(() => buildRounds());
  const [roundNum, setRoundNum] = useState(1);
  const [stars, setStars] = useState<boolean[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "right" | "wrong">("idle");
  const [finished, setFinished] = useState(false);
  const [reaction, setReaction] = useState(0);
  const [children, setChildren] = useState<GameChild[]>([]);
  const [childId, setChildId] = useState("");
  const [saved, setSaved] = useState<"no" | "yes" | "failed">("no");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    let live = true;
    void loadGameChildren().then((list) => {
      if (!live) return;
      setChildren(list);
      setChildId((c) => c || (list[0]?.id ?? ""));
    });
    return () => {
      live = false;
    };
  }, []);
  // A child whose profile says "No sound needed" turns the mode on (the game has no sound, the rest of the site follows).
  // The player is remembered as this device's current child (the child page switch uses it).
  useEffect(() => {
    if (!children.length) return;
    setCurrentChild(childId);
    if (children.find((c) => c.id === childId)?.noSound) setNoSound(true);
  }, [children, childId]);
  // Keyboard players land on "Next" once the round is solved.
  useEffect(() => {
    if (status === "right") nextRef.current?.focus();
  }, [status]);

  const round = rounds[roundNum - 1];
  const solved = status === "right";
  const score = stars.filter(Boolean).length;
  const handToLetter = mode === "hand-to-letter";

  function pick(slug: string) {
    if (solved || wrong.includes(slug)) return;
    clearTimeout(timer.current);
    setReaction((r) => r + 1);
    if (slug === round.answer.slug) {
      setStatus("right");
      setStars((s) => [...s, wrong.length === 0]);
    } else {
      setStatus("wrong");
      setWrong((w) => [...w, slug]);
      timer.current = setTimeout(() => setStatus("idle"), 1200);
    }
  }

  function next() {
    setWrong([]);
    setStatus("idle");
    if (roundNum >= ROUNDS) {
      setFinished(true);
      if (childId) {
        const percent = Math.round((score / ROUNDS) * 100);
        void saveGameScore(SLUG, childId, percent).then((ok) => setSaved(ok ? "yes" : "failed"));
      }
      return;
    }
    setRoundNum((n) => n + 1);
  }

  function restart(nextMode: SignMode = mode) {
    clearTimeout(timer.current);
    setMode(nextMode);
    setRounds(buildRounds());
    setRoundNum(1);
    setStars([]);
    setWrong([]);
    setStatus("idle");
    setFinished(false);
    setSaved("no");
  }

  const mood: OwlMood = status === "right" ? "happy" : status === "wrong" ? "sad" : "idle";
  const childName = children.find((c) => c.id === childId)?.firstName;

  return (
    <div className="mx-auto w-full min-w-0 max-w-[640px]">
      {/* Mode and player */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Game mode" className="flex rounded-full bg-owl-lilac p-1">
          {(
            [
              ["hand-to-letter", "Hand → Letter"],
              ["letter-to-hand", "Letter → Hand"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => mode !== m && restart(m)}
              className={`min-h-[48px] whitespace-nowrap rounded-full px-3.5 font-display text-base font-bold sm:px-5 sm:text-lg ${bigButton} ${
                mode === m ? "bg-owl-purple text-white shadow-block" : "text-owl-purple-dark hover:bg-white/70"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {children.length > 0 && (
          <label className="flex items-center gap-2 text-sm font-bold">
            Playing:
            <select
              value={childId}
              onChange={(e) => setChildId(e.target.value)}
              className="min-h-[44px] rounded-block border border-chalkboard/20 bg-white px-3 font-bold"
            >
              {children.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.firstName}
                </option>
              ))}
              <option value="">No one (don&apos;t save)</option>
            </select>
          </label>
        )}
      </div>

      {/* Phones (< 640 px): no big owl during the rounds, so the question and all
          three choices fit on one screen (375 × 667); a small owl shows with the
          feedback instead, and the big one comes back on the end screen. */}
      <div className={`relative mt-3 ${finished ? "pt-[70px]" : ""} sm:pt-[86px]`}>
        <div className={`absolute right-4 top-0 z-10 w-[110px] sm:right-10 sm:block sm:w-[140px] ${finished ? "" : "hidden"}`}>
          <Owl key={`${mood}-${reaction}`} mood={finished ? "happy" : mood} />
        </div>
        <section
          aria-label="Match the Sign game"
          className="relative rounded-[28px] bg-white p-4 text-owl-ink shadow-[0_40px_80px_-30px_rgba(29,24,70,.35),0_0_0_1px_rgba(29,24,70,.06)] sm:rounded-[36px] sm:p-7"
        >
          {/* Progress: one star per round, gold when right on the first try */}
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:mb-4">
            <span className="whitespace-nowrap text-sm font-extrabold text-owl-muted">
              {finished ? "All done!" : `Round ${roundNum} of ${ROUNDS}`}
            </span>
            <ol className="flex flex-auto gap-0.5 sm:justify-end sm:gap-1" aria-label={`${score} stars`}>
              {Array.from({ length: ROUNDS }, (_, i) => (
                <li key={i} className={i === stars.length - 1 && solved ? "owl-pop" : undefined}>
                  <Star on={!!stars[i]} className="h-5 w-5 sm:h-6 sm:w-6" />
                </li>
              ))}
            </ol>
          </div>

          {finished ? (
            <div className="owl-pop relative pb-2 pt-6 text-center" aria-live="polite" data-testid="game-finished">
              <Confetti />
              <div className="flex justify-center gap-1" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <Star key={i} on={score >= [1, 5, 8][i]} className="owl-pop h-14 w-14 sm:h-16 sm:w-16" />
                ))}
              </div>
              <p className="m-0 mt-3 font-display text-[56px] font-extrabold leading-none text-owl-purple sm:text-[64px]">
                {score} / {ROUNDS}
              </p>
              <p className="mb-2 mt-3 font-display text-2xl font-bold sm:text-[28px]">
                {score >= 8 ? "Super signing!" : score >= 5 ? "Great signing!" : "Good practice! Let's play again."}
              </p>
              {saved === "yes" && childName && <p className="text-sm font-bold text-owl-green-dark">Saved to {childName}&apos;s progress.</p>}
              {saved === "failed" && <p className="text-sm text-owl-muted">The score couldn&apos;t be saved this time.</p>}
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => restart()} className={`owl-btn owl-btn-purple min-h-[56px] px-8 py-4 text-[22px] ${bigButton}`}>
                  Play again
                </button>
                <button
                  type="button"
                  onClick={() => restart(handToLetter ? "letter-to-hand" : "hand-to-letter")}
                  className={`owl-btn owl-btn-outline min-h-[56px] px-6 py-4 text-lg ${bigButton}`}
                >
                  Try {handToLetter ? "Letter → Hand" : "Hand → Letter"}
                </button>
              </div>
            </div>
          ) : (
            <div key={`${mode}-${roundNum}`} className="owl-slide-in">
              <p className="m-0 mb-3 font-display text-[21px] font-bold leading-[1.15] sm:text-[28px]">
                {handToLetter ? "Which letter is this sign?" : "Which hand shows this letter?"}
              </p>

              {/* The question: a big hand, or a big letter */}
              <div className="mb-3 flex justify-center sm:mb-5">
                {handToLetter ? (
                  <div className="flex h-40 w-40 items-center justify-center rounded-[24px] bg-owl-cream p-2 sm:h-56 sm:w-56">
                    <Hand letter={round.answer} alt="An ASL handshape. Which letter is it?" className="h-full w-full" moving />
                  </div>
                ) : (
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-[20px] bg-owl-purple font-display text-[56px] font-extrabold leading-none text-white shadow-[0_5px_0_#4428C9] sm:h-40 sm:w-40 sm:rounded-[24px] sm:text-[110px] sm:shadow-[0_6px_0_#4428C9]"
                    aria-label={`The letter ${round.answer.upper}`}
                    role="img"
                  >
                    {round.answer.upper}
                  </div>
                )}
              </div>

              {/* The three choices */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {round.choices.map((c, i) => {
                  const isRight = solved && c.slug === round.answer.slug;
                  const isWrong = wrong.includes(c.slug);
                  const justWrong = isWrong && status === "wrong" && wrong[wrong.length - 1] === c.slug;
                  return (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => pick(c.slug)}
                      aria-label={handToLetter ? `Letter ${c.upper}` : `Hand ${i + 1} of ${CHOICES}`}
                      aria-disabled={isWrong || solved ? true : undefined}
                      data-answer={c.slug === round.answer.slug ? "right" : "wrong"}
                      className={`relative flex min-w-0 items-center justify-center rounded-[22px] border-[3px] font-display font-extrabold text-owl-ink ${bigButton} ${
                        handToLetter ? "h-24 text-[56px] sm:h-28 sm:text-[68px]" : "h-28 p-1.5 sm:h-40 sm:p-2.5"
                      } ${
                        isRight
                          ? "owl-win border-owl-green bg-[#E3F8F0]"
                          : justWrong
                            ? "owl-shake border-owl-pink bg-[#FFEAF1]"
                            : isWrong
                              ? "border-owl-lilac bg-white opacity-40"
                              : solved
                                ? "border-owl-lilac bg-white opacity-60"
                                : "border-owl-lilac bg-white hover:-translate-y-1 hover:shadow-[0_14px_24px_-12px_rgba(29,24,70,.35)] active:translate-y-0.5"
                      }`}
                    >
                      {handToLetter ? c.upper : <Hand letter={c} alt="" className="h-full w-full" />}
                      {isRight && (
                        <span className="owl-pop absolute -right-2 -top-3" aria-hidden="true">
                          <Star on className="h-10 w-10 drop-shadow" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex min-h-[72px] items-center justify-center gap-2 text-center sm:mt-5" aria-live="polite">
                {status !== "idle" && (
                  <div className="w-14 flex-none sm:hidden" aria-hidden="true">
                    <Owl key={`${mood}-${reaction}`} mood={mood} />
                  </div>
                )}
                {status === "right" && (
                  <div className="owl-pop flex flex-wrap items-center justify-center gap-3.5" data-testid="round-right">
                    <span className="font-display text-xl font-bold text-owl-green-dark sm:text-2xl">
                      Yes! That&apos;s {round.answer.upper}.
                    </span>
                    <button ref={nextRef} type="button" onClick={next} className={`owl-btn owl-btn-green min-h-[56px] ${bigButton}`}>
                      {roundNum >= ROUNDS ? "See my stars" : "Next"}
                    </button>
                  </div>
                )}
                {status === "wrong" && (
                  <span className="owl-pop font-display text-xl font-bold text-[#C2185B] sm:text-[22px]">Not this one. Try again!</span>
                )}
                {status === "idle" && <span className="font-extrabold text-owl-muted">Tap your answer</span>}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
