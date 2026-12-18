"use client";

import { useState } from "react";
import { getAllLetterSlugs, getLetterContent } from "@/lib/letters-data";
import { shuffle, pickDistractors } from "@/lib/games/utils";
import { speak } from "@/lib/speech";
import BeginningSoundNote from "@/components/games/BeginningSoundNote";
import { InlineIcon } from "@/components/UiIcon";

const LETTERS = getAllLetterSlugs();
const TOTAL_ROUNDS = 10;

type Round = { word: string; correctLetter: string; choices: string[] };

function buildRound(): Round {
  const letter = LETTERS[Math.floor(Math.random() * LETTERS.length)];
  const content = getLetterContent(letter)!;
  const word = content.exampleWords[0].word;
  const distractors = pickDistractors(LETTERS, letter, 3);
  return { word, correctLetter: letter, choices: shuffle([letter, ...distractors]) };
}

export default function BeginningSoundGame() {
  const [roundNum, setRoundNum] = useState(1);
  const [round, setRound] = useState<Round>(() => buildRound());
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [finished, setFinished] = useState(false);
  // The letter just tapped, so it can flash green or shake.
  const [picked, setPicked] = useState<string | null>(null);

  function handlePick(letter: string) {
    if (feedback) return;
    setPicked(letter);
    if (letter === round.correctLetter) {
      setScore((s) => s + 1);
      setFeedback("correct");
      setTimeout(() => {
        if (roundNum >= TOTAL_ROUNDS) {
          setFinished(true);
        } else {
          setRoundNum((n) => n + 1);
          setRound(buildRound());
        }
        setFeedback(null);
        setPicked(null);
      }, 600);
    } else {
      setFeedback("wrong");
      setTimeout(() => {
        setFeedback(null);
        setPicked(null);
      }, 500);
    }
  }

  function playAgain() {
    setRoundNum(1);
    setScore(0);
    setFinished(false);
    setRound(buildRound());
  }

  if (finished) {
    return (
      <div className="text-center py-8">
        <p className="text-2xl font-display font-bold"><InlineIcon name="party" />All done!</p>
        <p className="mt-2 text-chalkboard/70">
          You got {score} out of {TOTAL_ROUNDS} beginning sounds right.
        </p>
        <button
          onClick={playAgain}
          className="mt-6 rounded-block bg-crayon-blue text-white px-6 py-3 font-display font-bold shadow-block hover:shadow-blockHover transition"
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-bold text-chalkboard/70">
          Round {roundNum}/{TOTAL_ROUNDS} · Score: {score}
        </p>
      </div>

      <BeginningSoundNote className="mx-auto mt-3" />
      <div className="mt-4 text-center">
        <p className="text-3xl font-display font-bold">{round.word}</p>
        {/* Hidden in "No sound needed" mode (app/globals.css); the word is on screen. */}
        <button
          type="button"
          onClick={() => speak(round.word, 0.8)}
          className="sound-only mt-3 rounded-block bg-crayon-blue text-white px-5 py-2.5 font-bold"
        >
          <InlineIcon name="listen" />
          Listen
        </button>
      </div>

      <p className="mt-4 text-center text-chalkboard/70">Which letter does this word start with?</p>

      <p
        aria-live="polite"
        className={`mt-2 h-6 text-center text-sm font-bold ${
          feedback === "correct" ? "text-crayon-green" : feedback === "wrong" ? "text-crayon-red" : "text-transparent"
        }`}
      >
        {feedback === "correct" ? (
          <>
            <InlineIcon name="check" />
            Correct!
          </>
        ) : feedback === "wrong" ? (
          <>
            <InlineIcon name="cross" />
            Try again
          </>
        ) : "placeholder"}
      </p>

      <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-md mx-auto">
        {round.choices.map((letter) => (
          <button
            key={letter}
            type="button"
            onClick={() => handlePick(letter)}
            aria-label={`Letter ${letter.toUpperCase()}`}
            className={`letter-block bg-wood aspect-square text-2xl w-full ${
              picked === letter && feedback === "correct" ? "owl-win ring-4 ring-crayon-green" : picked === letter && feedback === "wrong" ? "owl-shake ring-4 ring-crayon-red" : ""
            }`}
          >
            {letter.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
