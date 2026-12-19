// The parent guide (/parent-guide, /fr/guide-parents, /es/guia-para-familias,
// /pt/guia-para-familias), content-quality branch, 2026-12-09: how to teach
// letters, sounds and first reading at home with the site, age by age.
// Written separately in each language, around what children learn at school
// there: French école maternelle and CP (letter sounds, then the cursive),
// Spanish-speaking schools (the syllables ma, me, mi), Brazilian educação
// infantil and alfabetização (letra bastão, famílias silábicas). Rendered by
// components/GuideBlocks.tsx.
import type { Locale } from "@/i18n/routing";
import { localizedPath } from "@/lib/i18n/routes";
import type { Block } from "@/lib/guide-blocks";

export type ParentGuide = { title: string; description: string; h1: string; intro: string; updated: string; blocks: Block[] };

const p = (locale: Locale, path: Parameters<typeof localizedPath>[1]) => localizedPath(locale, path);

const en: ParentGuide = {
  title: "Parent Guide: How to Teach Letters and Sounds at Home",
  description:
    "A practical guide for parents of children aged 3 to 8: where to start, a 10-minute routine, letter names or sounds first, worksheets, reading stories together and screen time.",
  h1: "A parent's guide to letters, sounds and first reading",
  intro:
    "You don't need to be a teacher to help your child learn to read. A few minutes a day, a lot of talking and some play go a long way. This guide explains how we suggest using AlphaBes at home, from the first letters at age 3 to reading short stories at 6 or 7.",
  updated: "Updated December 2026",
  blocks: [
    {
      id: "ages",
      heading: "Where to start, age by age",
      list: [
        [{ strong: "Ages 3 to 4: " }, "play with sounds before letters. Sing, rhyme, clap the beats in names, and notice the first sound of words (\"ball starts with /b/\"). Point out the letters of your child's own name. Short stories with repeating lines, like our level 1 ", { href: p("en", "/stories"), text: "stories" }, ", are ideal."],
        [{ strong: "Ages 4 to 5: " }, "start linking letters and sounds, a few letters at a time. The ", { href: p("en", "/alphabet"), text: "alphabet pages" }, " give each letter's sound, words and an activity. Tracing with a finger, then with a crayon, builds the shapes."],
        [{ strong: "Ages 5 to 6: " }, "blend sounds into short words (c-a-t) and pull them apart again. The ", { href: p("en", "/phonics"), text: "phonics pages" }, " follow that order: letter sounds, beginning sounds, CVC words, blending, then short vowels."],
        [{ strong: "Ages 6 to 8: " }, "read short stories on their own, with you nearby. Level 3 stories are longer, with a problem to solve and questions to talk about at the end."],
      ],
      paragraphs: [["These ages are a guide, not a test. Children get there at different times, and a child who starts later often catches up quickly."]],
    },
    {
      id: "routine",
      heading: "A 10-minute routine that works",
      paragraphs: [["Short and regular beats long and rare. Five days a week for ten minutes does more than one hour on Saturday. One way to fill those ten minutes:"]],
      list: [
        [{ strong: "2 minutes: " }, "say the letter of the week and its sound together, and look at its example words."],
        [{ strong: "3 minutes: " }, "play: find things around the house that start with that sound, or play one of the short ", { href: p("en", "/games"), text: "games" }, " together."],
        [{ strong: "3 minutes: " }, "trace or write it, on a ", { href: p("en", "/worksheets"), text: "worksheet" }, " or in sand, flour or shaving foam."],
        [{ strong: "2 minutes: " }, "read a short story and ask one question about it."],
      ],
    },
    {
      id: "names-sounds",
      heading: "Letter names or letter sounds first?",
      paragraphs: [
        ["Both matter, but sounds are what children use to read. The name of M is \"em\"; the sound is /m/. When your child sounds out \"mat\", they need /m/-/a/-/t/, not \"em-ay-tee\"."],
        ["Say consonant sounds short and clean: /b/, not \"buh\". The letter pages and their \"listen\" buttons show how. The ABC song is still a good way to learn the order of the letters."],
      ],
    },
    {
      id: "case",
      heading: "Uppercase or lowercase?",
      paragraphs: [
        ["Capital letters are easier to draw, which is why many children write their name in capitals first. But most of what we read is lowercase, so teach both from the start and show them side by side: B and b, G and g."],
        ["Some lowercase letters are easy to mix up (b, d, p and q; m, n and u). That is normal until about age 7. Each letter page has a tip for its look-alikes."],
      ],
    },
    {
      id: "worksheets",
      heading: "Getting the most out of printable worksheets",
      list: [
        ["One sheet at a time is enough. Stop while your child is still enjoying it."],
        ["Trace with a finger first, then with a thick crayon or pencil. Little hands tire quickly."],
        ["Say the sound out loud while writing the letter, so the shape and the sound go together."],
        ["Praise the effort and the one letter that came out well, rather than correcting every line."],
        ["Keep the finished sheets in a folder. Looking back at them a month later shows real progress."],
      ],
    },
    {
      id: "reading",
      heading: "Reading stories together",
      paragraphs: [
        [{ strong: "Before: " }, "look at the cover and the pictures, and ask what might happen."],
        [{ strong: "During: " }, "read with expression and pause on the lines that repeat, so your child can say them with you. Point to the words now and then."],
        [{ strong: "After: " }, "use the questions under each story. There are no wrong answers; the aim is to talk. Each story page also has a short summary and an idea to try together."],
        ["Reading the same story many times is not wasted time. Children learn the words by heart, and that is one of the ways they start to read them."],
      ],
    },
    {
      id: "screens",
      heading: "Screens: short, together, and next to paper",
      paragraphs: [
        ["The games on AlphaBes are short on purpose: a few minutes each. Sit with your child when you can and talk about what they see. Then move away from the screen: draw the letter, hunt for it in a book, say its sound in the car."],
        ["Young children should not browse alone. If your child uses AlphaBes on a phone or tablet, stay nearby, and use a child account or parental controls on the device."],
      ],
    },
    {
      id: "no-sound",
      heading: "Deaf, hard of hearing and non-speaking children",
      paragraphs: [
        ["Letters can be learned by looking, signing and pointing too. Our English pages have a \"No sound needed\" mode, free and without an account. When it's on:"],
      ],
      list: [
        ["Nothing plays. On the letter pages, \"Listen & Repeat\" becomes \"Look & Point\", with the letter's ASL handshape."],
        ["Stories mark the words one by one as you read along together."],
        ["Only games that work without audio are shown, and your child is never asked to say anything out loud."],
        [{ strong: "Where to find it: " }, "on a computer, click the crossed-out speaker at the top of the page. On a phone, open the menu and tap \"No sound needed\". With an account, you can also switch it on from your child's page in the dashboard."],
        [{ strong: "Go further: " }, "see the ", { href: p("en", "/sign-language"), text: "ASL alphabet chart" }, ", then read ", { href: "/blog/how-to-teach-the-asl-alphabet-to-kids", text: "how to teach the ASL alphabet" }, " and our ", { href: "/blog/alphabet-activities-for-deaf-and-hard-of-hearing-children", text: "alphabet activities for Deaf and hard of hearing children" }, "."],
      ],
    },
    {
      id: "progress",
      heading: "Signs of progress, and when to ask for advice",
      paragraphs: [
        ["Good signs: your child notices letters in the street, plays with rhymes, tells you the first sound of a word, pretends to read a story they know, or tries to write their name."],
        ["If, by around age 6, your child still finds it very hard to hear the sounds in words despite regular practice, or if you have any doubt about their hearing, vision or speech, talk to their teacher or doctor. Getting advice early is never a bad idea."],
      ],
    },
  ],
};

const fr: ParentGuide = {
  title: "Guide pour les parents : apprendre les lettres et les sons à la maison",
  description:
    "Un guide pratique pour les parents d'enfants de 3 à 8 ans : par où commencer, une routine de 10 minutes, le nom ou le son des lettres, script et cursive, les fiches, les histoires et les écrans.",
  h1: "Guide pour les parents : les lettres, les sons et les premières lectures",
  intro:
    "Pas besoin d'être enseignant pour aider son enfant à entrer dans la lecture. Quelques minutes par jour, beaucoup de conversation et un peu de jeu suffisent souvent. Ce guide explique comment utiliser AlphaBes à la maison, en lien avec ce que votre enfant apprend à l'école, de la petite section au CP.",
  updated: "Mis à jour en décembre 2026",
  blocks: [
    {
      id: "ages",
      heading: "Par où commencer, selon l'âge",
      list: [
        [{ strong: "Petite et moyenne section (3-5 ans) : " }, "on joue avec les sons avant les lettres. Comptines, rimes, syllabes frappées dans les mains (« pa-pil-lon »), et repérage des lettres du prénom. Les histoires du niveau 1, avec leurs phrases qui reviennent, sont faites pour cet âge."],
        [{ strong: "Grande section (5-6 ans) : " }, "on relie chaque lettre à son son et on commence à écrire. Les ", { href: p("fr", "/alphabet"), text: "pages de l'alphabet" }, " donnent pour chaque lettre son nom, son son, des mots et une activité à faire à la maison."],
        [{ strong: "CP (6-7 ans) : " }, "on assemble les sons en syllabes puis en mots (b et a, ba). Les ", { href: p("fr", "/phonics"), text: "pages des sons" }, " (ou, on, ch…) accompagnent ce travail."],
        [{ strong: "CE1 (7-8 ans) : " }, "votre enfant lit seul de courtes ", { href: p("fr", "/stories"), text: "histoires" }, ". Restez à côté, pour l'aider sur un mot difficile et en parler à la fin."],
      ],
      paragraphs: [["Ces âges sont des repères, pas un examen : chaque enfant avance à son rythme, et celui qui démarre plus tard rattrape souvent vite."]],
    },
    {
      id: "routine",
      heading: "Une routine de 10 minutes",
      paragraphs: [["Mieux vaut peu et souvent : dix minutes, cinq jours par semaine, valent mieux qu'une heure le samedi. Par exemple :"]],
      list: [
        [{ strong: "2 minutes : " }, "dire ensemble la lettre de la semaine et son son, regarder ses mots."],
        [{ strong: "3 minutes : " }, "jouer : chercher dans la maison des objets qui commencent par ce son, ou faire un des ", { href: p("fr", "/games"), text: "jeux" }, " ensemble."],
        [{ strong: "3 minutes : " }, "tracer la lettre sur une ", { href: p("fr", "/worksheets"), text: "fiche" }, ", ou du doigt dans le sable ou la farine."],
        [{ strong: "2 minutes : " }, "lire une courte histoire et poser une question."],
      ],
    },
    {
      id: "names-sounds",
      heading: "Le nom ou le son des lettres ?",
      paragraphs: [
        ["Les deux comptent, mais c'est le son qui sert à lire. La lettre M s'appelle « emme » et fait [m]. Pour lire « mardi », l'enfant a besoin de [m]-[a], pas de « emme-a »."],
        ["Dites les consonnes brèves, ou dans une syllabe : « ma, mo, mi » plutôt que « meu ». Les boutons « Le son » des pages de lettres font entendre la bonne façon. La comptine de l'alphabet reste utile pour l'ordre des lettres."],
      ],
    },
    {
      id: "writing",
      heading: "Capitales, script et cursive",
      paragraphs: [
        ["En maternelle, les enfants commencent souvent par écrire leur prénom en capitales, plus faciles à tracer. On lit surtout en script (les petites lettres des livres), et à l'école on apprend à écrire en cursive, en lettres attachées, à partir de la grande section."],
        ["À la maison, suivez l'école : si la maîtresse a commencé la cursive, faites de la cursive. Les pages de lettres montrent les trois écritures côte à côte, et les fiches de tracé existent en script et en cursive."],
      ],
    },
    {
      id: "worksheets",
      heading: "Bien utiliser les fiches à imprimer",
      list: [
        ["Une fiche par séance suffit. Arrêtez pendant que votre enfant a encore envie."],
        ["D'abord du doigt, puis avec un gros crayon : les petites mains se fatiguent vite."],
        ["Dites le son à voix haute en traçant la lettre, pour que la forme et le son aillent ensemble."],
        ["Félicitez l'effort et la lettre la plus réussie, plutôt que de corriger chaque trait."],
        ["Gardez les fiches dans une pochette : les revoir un mois plus tard montre les progrès."],
      ],
    },
    {
      id: "reading",
      heading: "Lire les histoires ensemble",
      paragraphs: [
        [{ strong: "Avant : " }, "regardez la couverture et les images, et demandez ce qui va se passer."],
        [{ strong: "Pendant : " }, "lisez avec le ton, et faites une pause sur les phrases qui reviennent pour que votre enfant les dise avec vous. Montrez les mots du doigt de temps en temps."],
        [{ strong: "Après : " }, "utilisez les questions sous chaque histoire. Il n'y a pas de mauvaise réponse : le but est d'en parler. Chaque page d'histoire propose aussi un résumé et une idée d'activité."],
        ["Relire la même histoire n'est pas du temps perdu : l'enfant retient les mots, et c'est une des façons dont il apprend à les lire."],
      ],
    },
    {
      id: "screens",
      heading: "Les écrans : peu de temps, ensemble, et avec du papier",
      paragraphs: [
        ["Les jeux d'AlphaBes sont courts exprès : quelques minutes chacun. Quand c'est possible, jouez à côté de votre enfant et parlez de ce qu'il voit. Puis quittez l'écran : dessinez la lettre, cherchez-la dans un livre, dites son son en voiture."],
        ["Un jeune enfant ne doit pas naviguer seul sur internet. S'il utilise AlphaBes sur un téléphone ou une tablette, restez près de lui et activez le contrôle parental de l'appareil."],
      ],
    },
    {
      id: "progress",
      heading: "Les signes de progrès, et quand demander conseil",
      paragraphs: [
        ["De bons signes : votre enfant remarque des lettres dans la rue, joue avec les rimes, trouve le premier son d'un mot, fait semblant de lire une histoire qu'il connaît, essaie d'écrire son prénom."],
        ["Si, vers 6 ans, votre enfant a toujours beaucoup de mal à entendre les sons des mots malgré un entraînement régulier, ou si vous avez un doute sur son audition, sa vue ou son langage, parlez-en à l'enseignant ou au médecin. Demander conseil tôt n'est jamais une mauvaise idée."],
      ],
    },
  ],
};

const es: ParentGuide = {
  title: "Guía para familias: cómo enseñar las letras y las sílabas en casa",
  description:
    "Una guía práctica para familias con niños de 3 a 8 años: por dónde empezar, una rutina de 10 minutos, el nombre o el sonido de las letras, las sílabas, las fichas, los cuentos y las pantallas.",
  h1: "Guía para familias: las letras, las sílabas y los primeros cuentos",
  intro:
    "No hace falta ser maestro para ayudar a tu hijo a aprender a leer. Unos minutos al día, mucha conversación y un poco de juego hacen una gran diferencia. Esta guía explica cómo usar AlphaBes en casa, de acuerdo con lo que se aprende en preescolar y en primer grado.",
  updated: "Actualizada en diciembre de 2026",
  blocks: [
    {
      id: "ages",
      heading: "Por dónde empezar, según la edad",
      list: [
        [{ strong: "De 3 a 4 años: " }, "jugar con los sonidos antes que con las letras. Canciones, rimas, aplaudir las sílabas de los nombres (ma-ri-po-sa) y reconocer las letras de su propio nombre. Los cuentos del nivel 1, con frases que se repiten, son perfectos para esta edad."],
        [{ strong: "De 4 a 5 años: " }, "conocer las vocales y empezar con las primeras consonantes. Las ", { href: p("es", "/alphabet"), text: "páginas del abecedario" }, " traen, para cada letra, su nombre, su sonido, palabras y una actividad para hacer en casa."],
        [{ strong: "De 5 a 6 años: " }, "unir consonante y vocal en sílabas (m con a, ma) y leer las primeras palabras (mamá, mesa). Las ", { href: p("es", "/phonics"), text: "páginas de sílabas" }, " siguen ese orden."],
        [{ strong: "De 6 a 8 años: " }, "leer solos ", { href: p("es", "/stories"), text: "cuentos" }, " cortos, con un adulto cerca para ayudar con alguna palabra y conversar al final."],
      ],
      paragraphs: [["Estas edades son una guía, no un examen: cada niño avanza a su ritmo, y el que empieza más tarde muchas veces se pone al día rápido."]],
    },
    {
      id: "routine",
      heading: "Una rutina de 10 minutos",
      paragraphs: [["Poco y seguido funciona mejor que mucho de vez en cuando: diez minutos, cinco días a la semana, rinden más que una hora el sábado. Por ejemplo:"]],
      list: [
        [{ strong: "2 minutos: " }, "decir juntos la letra de la semana, sus sílabas (ma, me, mi, mo, mu) y sus palabras."],
        [{ strong: "3 minutos: " }, "jugar: buscar en casa cosas que empiecen con esa sílaba, o jugar juntos uno de los ", { href: p("es", "/games"), text: "juegos" }, "."],
        [{ strong: "3 minutos: " }, "trazar la letra en una ", { href: p("es", "/worksheets"), text: "ficha" }, ", o con el dedo en arena o harina."],
        [{ strong: "2 minutos: " }, "leer un cuento corto y hacer una pregunta."],
      ],
    },
    {
      id: "names-sounds",
      heading: "¿El nombre de la letra o su sonido?",
      paragraphs: [
        ["Las dos cosas sirven, pero para leer se usa el sonido. La letra M se llama «eme» y suena [m]. Para leer «mesa», tu hijo necesita «me-sa», no «eme-e-ese-a»."],
        ["En español conviene presentar cada consonante con sus vocales, como se hace en la escuela: ma, me, mi, mo, mu. Los botones de las páginas de letras hacen escuchar las sílabas. La canción del abecedario sigue siendo útil para aprender el orden de las letras."],
      ],
    },
    {
      id: "writing",
      heading: "Mayúsculas, minúsculas y letra cursiva",
      paragraphs: [
        ["Muchos niños empiezan escribiendo su nombre en mayúsculas, que son más fáciles de trazar. Pero casi todo lo que leemos va en minúsculas, así que conviene mostrar las dos juntas desde el principio: B y b, G y g."],
        ["Según la escuela, se enseña letra de molde (script) o letra cursiva. En casa, sigue lo que hace la maestra; las fichas de trazo existen en las dos."],
      ],
    },
    {
      id: "worksheets",
      heading: "Cómo aprovechar las fichas para imprimir",
      list: [
        ["Una ficha por vez es suficiente. Paren mientras tu hijo todavía tiene ganas."],
        ["Primero con el dedo, después con un crayón grueso: las manos pequeñas se cansan rápido."],
        ["Digan la sílaba en voz alta mientras trazan la letra, para unir la forma y el sonido."],
        ["Celebra el esfuerzo y la letra que salió mejor, en lugar de corregir cada trazo."],
        ["Guarden las fichas en una carpeta: mirarlas un mes después muestra cuánto avanzó."],
      ],
    },
    {
      id: "reading",
      heading: "Leer cuentos juntos",
      paragraphs: [
        [{ strong: "Antes: " }, "miren la portada y los dibujos, y pregunta qué creen que va a pasar."],
        [{ strong: "Durante: " }, "lee con expresión y haz una pausa en las frases que se repiten, para que tu hijo las diga contigo. De vez en cuando, señala las palabras con el dedo."],
        [{ strong: "Después: " }, "usa las preguntas que aparecen debajo de cada cuento. No hay respuestas incorrectas: la idea es conversar. Cada página de cuento trae también un resumen y una actividad para hacer juntos."],
        ["Leer el mismo cuento muchas veces no es tiempo perdido: los niños aprenden las palabras de memoria, y esa es una de las formas en que empiezan a leerlas."],
      ],
    },
    {
      id: "screens",
      heading: "Pantallas: poco tiempo, en compañía y junto al papel",
      paragraphs: [
        ["Los juegos de AlphaBes son cortos a propósito: unos minutos cada uno. Cuando puedas, juega al lado de tu hijo y conversen sobre lo que ve. Después, dejen la pantalla: dibujen la letra, búsquenla en un libro, digan sus sílabas en el auto."],
        ["Un niño pequeño no debe navegar solo por internet. Si usa AlphaBes en un teléfono o una tableta, quédate cerca y activa el control parental del dispositivo."],
      ],
    },
    {
      id: "progress",
      heading: "Señales de avance, y cuándo pedir consejo",
      paragraphs: [
        ["Buenas señales: tu hijo se fija en las letras de los carteles, juega con las rimas, te dice con qué sílaba empieza una palabra, hace como que lee un cuento que conoce o intenta escribir su nombre."],
        ["Si hacia los 6 años le sigue costando mucho escuchar los sonidos de las palabras a pesar de practicar seguido, o si tienes alguna duda sobre su audición, su vista o su forma de hablar, consúltalo con su maestra o con el pediatra. Pedir consejo a tiempo nunca está de más."],
      ],
    },
  ],
};

const pt: ParentGuide = {
  title: "Guia para as famílias: como ensinar letras e sílabas em casa",
  description:
    "Um guia prático para famílias de crianças de 3 a 8 anos: por onde começar, uma rotina de 10 minutos, nome ou som das letras, famílias silábicas, atividades, histórias e telas.",
  h1: "Guia para as famílias: letras, sílabas e primeiras leituras",
  intro:
    "Não é preciso ser professor para ajudar a criança a aprender a ler. Alguns minutos por dia, muita conversa e um pouco de brincadeira fazem muita diferença. Este guia mostra como usar o AlphaBes em casa, junto com o que a criança aprende na educação infantil e no começo do ensino fundamental.",
  updated: "Atualizado em dezembro de 2026",
  blocks: [
    {
      id: "ages",
      heading: "Por onde começar, conforme a idade",
      list: [
        [{ strong: "De 3 a 4 anos: " }, "brincar com os sons antes das letras. Cantigas, rimas, bater palmas nas sílabas dos nomes (bor-bo-le-ta) e reconhecer as letras do próprio nome. As histórias do nível 1, com frases que se repetem, são feitas para essa idade."],
        [{ strong: "De 4 a 5 anos: " }, "conhecer as letras em letra bastão (maiúsculas), começando pelas vogais. As ", { href: p("pt", "/alphabet"), text: "páginas do alfabeto" }, " trazem, para cada letra, o nome, o som, palavras e uma brincadeira para fazer em casa."],
        [{ strong: "De 5 a 6 anos: " }, "juntar consoante e vogal nas famílias silábicas (ba, be, bi, bo, bu) e ler as primeiras palavras (bola, boca). As ", { href: p("pt", "/phonics"), text: "páginas de sílabas" }, " seguem essa ordem."],
        [{ strong: "De 6 a 8 anos: " }, "no 1º e no 2º ano, ler sozinho ", { href: p("pt", "/stories"), text: "histórias" }, " curtas, com um adulto por perto para ajudar numa palavra e conversar no fim."],
      ],
      paragraphs: [["Essas idades são uma referência, não uma prova: cada criança tem o seu ritmo, e quem começa mais tarde muitas vezes alcança os outros rapidinho."]],
    },
    {
      id: "routine",
      heading: "Uma rotina de 10 minutos",
      paragraphs: [["Pouco e sempre funciona melhor do que muito de vez em quando: dez minutos, cinco dias por semana, rendem mais do que uma hora no sábado. Por exemplo:"]],
      list: [
        [{ strong: "2 minutos: " }, "falar juntos a letra da semana, a família silábica dela (ma, me, mi, mo, mu) e as palavras."],
        [{ strong: "3 minutos: " }, "brincar: procurar em casa coisas que comecem com essa sílaba, ou jogar juntos um dos ", { href: p("pt", "/games"), text: "jogos" }, "."],
        [{ strong: "3 minutos: " }, "cobrir a letra numa ", { href: p("pt", "/worksheets"), text: "atividade para imprimir" }, ", ou com o dedo na areia ou na farinha."],
        [{ strong: "2 minutos: " }, "ler uma história curta e fazer uma pergunta."],
      ],
    },
    {
      id: "names-sounds",
      heading: "O nome da letra ou o som?",
      paragraphs: [
        ["Os dois importam, mas para ler a criança usa o som. A letra M se chama \"eme\" e tem o som [m]. Para ler \"mala\", ela precisa de \"ma-la\", não de \"eme-a-ele-a\"."],
        ["Por isso, apresente cada consoante com as vogais, como a escola faz: ba, be, bi, bo, bu. Os botões das páginas de letras fazem ouvir a família silábica. A música do alfabeto continua útil para aprender a ordem das letras."],
      ],
    },
    {
      id: "writing",
      heading: "Letra bastão, letra de forma e cursiva",
      paragraphs: [
        ["No Brasil, a criança costuma começar pela letra bastão (as maiúsculas), mais fácil de traçar. Depois vêm a letra de forma minúscula, que é a dos livros, e a cursiva, geralmente a partir do 1º ano."],
        ["Em casa, siga o que a escola está fazendo. As páginas de letras mostram as formas lado a lado, e as atividades para imprimir existem em bastão, de forma e cursiva."],
      ],
    },
    {
      id: "worksheets",
      heading: "Como aproveitar as atividades para imprimir",
      list: [
        ["Uma atividade por vez é suficiente. Parem enquanto a criança ainda está com vontade."],
        ["Primeiro com o dedo, depois com um giz de cera grosso: mãos pequenas cansam rápido."],
        ["Falem a sílaba em voz alta enquanto cobrem a letra, para juntar a forma e o som."],
        ["Elogie o esforço e a letra que ficou mais bonita, em vez de corrigir cada traço."],
        ["Guardem as atividades numa pasta: olhar de novo um mês depois mostra o quanto ela avançou."],
      ],
    },
    {
      id: "reading",
      heading: "Ler histórias juntos",
      paragraphs: [
        [{ strong: "Antes: " }, "olhem a capa e as figuras, e pergunte o que vai acontecer."],
        [{ strong: "Durante: " }, "leia com expressão e faça uma pausa nas frases que se repetem, para a criança falar junto. De vez em quando, aponte as palavras com o dedo."],
        [{ strong: "Depois: " }, "use as perguntas que aparecem embaixo de cada história. Não existe resposta errada: o objetivo é conversar. Cada página de história também traz um resumo e uma ideia de brincadeira."],
        ["Ler a mesma história muitas vezes não é perda de tempo: a criança decora as palavras, e esse é um dos caminhos para começar a lê-las."],
      ],
    },
    {
      id: "screens",
      heading: "Telas: pouco tempo, com companhia e junto com o papel",
      paragraphs: [
        ["Os jogos do AlphaBes são curtos de propósito: alguns minutos cada. Sempre que puder, jogue ao lado da criança e converse sobre o que ela vê. Depois, saiam da tela: desenhem a letra, procurem num livro, falem as sílabas no carro."],
        ["Criança pequena não deve navegar sozinha na internet. Se ela usa o AlphaBes no celular ou no tablet, fique por perto e ative o controle parental do aparelho."],
      ],
    },
    {
      id: "progress",
      heading: "Sinais de avanço, e quando pedir orientação",
      paragraphs: [
        ["Bons sinais: a criança repara nas letras das placas, brinca com rimas, diz com que sílaba uma palavra começa, finge ler uma história que conhece ou tenta escrever o próprio nome."],
        ["Se, por volta dos 6 anos, ela ainda tiver muita dificuldade para ouvir os sons das palavras mesmo praticando sempre, ou se você tiver alguma dúvida sobre audição, visão ou fala, converse com a professora ou com o pediatra. Pedir orientação cedo nunca é demais."],
      ],
    },
  ],
};

export const PARENT_GUIDE: Record<Locale, ParentGuide> = { en, fr, es, pt };
