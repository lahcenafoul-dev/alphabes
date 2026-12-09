import type { LetterTeaching } from "@/lib/letter-teaching";

// "How to teach this letter" on the French, Spanish and Portuguese letter
// pages: the sound, how to write the lowercase letter, and an activity at
// home (texts in lib/letter-teaching.ts). The English page has its own
// version, built on lib/letter-writing.ts.

type Lang = "fr" | "es" | "pt";

const LABELS: Record<Lang, { heading: (l: string) => string; say: string; write: (l: string) => string; play: string; school: string }> = {
  fr: {
    heading: (l) => `Comment apprendre la lettre ${l} à votre enfant`,
    say: "1. Dire le son ensemble",
    write: (l) => `2. Montrer comment écrire le ${l} en script`,
    play: "3. Jouer avec la lettre à la maison",
    school:
      "Faites-le d'abord en grand, dans l'air, dans le sable ou du doigt sur la table, puis sur papier, en disant les étapes à voix haute. À l'école, votre enfant apprendra aussi la cursive : la fiche de tracé propose les deux écritures.",
  },
  es: {
    heading: (l) => `Cómo enseñar la letra ${l}`,
    say: "1. Decir el sonido juntos",
    write: (l) => `2. Mostrar cómo se escribe la ${l} minúscula`,
    play: "3. Jugar con la letra en casa",
    school:
      "Primero en grande, en el aire, en arena o con el dedo sobre la mesa, y después en papel, diciendo los pasos en voz alta. Muchas escuelas enseñan también la letra cursiva o ligada: la ficha de trazo trae las dos.",
  },
  pt: {
    heading: (l) => `Como ensinar a letra ${l}`,
    say: "1. Falar o som juntos",
    write: (l) => `2. Mostrar como se escreve o ${l} minúsculo`,
    play: "3. Brincar com a letra em casa",
    school:
      "Primeiro bem grande, no ar, na areia ou com o dedo na mesa, e depois no papel, falando os passos em voz alta. Na escola, a criança costuma começar pela letra bastão (maiúscula); a minúscula e a cursiva vêm depois, e as atividades para imprimir trazem as três.",
  },
};

export default function LetterTeachingSection({ locale, upper, lower, teach }: { locale: Lang; upper: string; lower: string; teach?: LetterTeaching }) {
  if (!teach) return null;
  const t = LABELS[locale];
  return (
    <section className="mt-10 rounded-block bg-crayon-green/10 p-6" aria-labelledby="teach-heading">
      <h2 id="teach-heading" className="text-2xl font-bold">
        {t.heading(upper)}
      </h2>
      <ol className="mt-4 space-y-5 text-chalkboard/80">
        <li>
          <h3 className="font-display font-bold text-chalkboard">{t.say}</h3>
          <p className="mt-1">{teach.say}</p>
        </li>
        <li>
          <h3 className="font-display font-bold text-chalkboard">{t.write(lower)}</h3>
          <p className="mt-1">{teach.write}</p>
          <p className="mt-2">{t.school}</p>
        </li>
        <li>
          <h3 className="font-display font-bold text-chalkboard">{t.play}</h3>
          <p className="mt-1">{teach.play}</p>
        </li>
      </ol>
    </section>
  );
}
