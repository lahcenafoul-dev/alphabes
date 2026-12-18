// Guides for the ASL section (/sign-language), spread into `blogPosts` in
// lib/blog-data.ts. Inline links use the [label](/path) form. Wording rules:
// "Deaf and hard of hearing", "non-speaking"; no medical advice and no
// statistics (tests/seo/blog-asl.test.ts checks the words). The handshape
// descriptions follow lib/sign-language.ts.
import type { BlogFigure, BlogPost } from "@/lib/blog-data";
import { signImage } from "@/lib/sign-language";

const AUTHOR = "AlphaBes Team";
const CREDIT = "Handshape drawings: wpclipart.com, public domain";

/** A row of handshapes, each with its letter underneath. */
function handshapes(letters: string, caption: string): BlogFigure {
  return {
    images: letters.split("").map((l) => ({
      src: signImage(l),
      alt: `ASL handshape for the letter ${l.toUpperCase()}`,
      label: l.toUpperCase(),
    })),
    caption,
    credit: CREDIT,
  };
}

export const aslPosts: BlogPost[] = [
  // ------------------------------------------------------------------ 1
  {
    slug: "how-to-teach-the-asl-alphabet-to-kids",
    title: "How to Teach the ASL Alphabet to Kids: A Simple Guide",
    metaDescription:
      "Teach the ASL alphabet for kids aged 3 to 8 in five minutes a day: which letters to start with, the tricky look-alikes, and games to practice.",
    excerpt:
      "Five minutes a day, five letters a week: which handshapes to start with, how to tell the look-alikes apart, and games that make fingerspelling stick.",
    categorySlug: "alphabet",
    author: AUTHOR,
    publishedAt: "2026-12-18",
    sections: [
      {
        heading: "What Fingerspelling Is (and What It Isn't)",
        paragraphs: [
          "Fingerspelling means spelling a word with your hand, one handshape for each letter. In American Sign Language (ASL), people use it for names, places and words that don't have a common sign of their own. The ASL alphabet for kids is the same one adults use: 26 handshapes, all made with one hand.",
          "It's a small part of ASL, though. Most signs stand for whole words, and ASL is a full language with its own grammar, not English on the hands. A child who knows all 26 letters knows an alphabet, in the same way that a child who can sing the ABC song isn't reading yet. If you'd like your child to learn the language itself, Deaf teachers and local ASL classes are the place to go.",
          "The alphabet is still a lovely place to start. Your child can spell their own name with it, and each handshape is one more way to remember a printed letter.",
        ],
      },
      {
        heading: "Is My Child Ready?",
        paragraphs: ["If your child likes copying what your hands do, you can begin. What you expect from them depends on their age."],
        subsections: [
          {
            heading: "Ages 3 to 4: play with a few letters",
            paragraphs: [
              "Small fingers don't always go where they're told. At this age, choose one or two letters a week, starting with the first letter of your child's name, and accept anything close. With ASL letters for preschoolers, recognizing a handshape comes before making it neatly, so “Which one is B?” is a better question than “Can you make a perfect B?”. If you're introducing the sign language alphabet to toddlers, just sign the letters yourself during books and songs, and let them join in when they want to.",
            ],
          },
          {
            heading: "Ages 5 to 8: learn the whole alphabet",
            paragraphs: [
              "Most children this age can copy a handshape from a picture, remember several at a time and enjoy spelling real words. The weekly plan below is written for them. If your child is still learning the printed letters, teach both together; our guide to [teaching letter recognition](/blog/best-ways-to-teach-letter-recognition) has ideas for the print side.",
            ],
          },
        ],
      },
      {
        heading: "A 5-Minute Daily Routine",
        paragraphs: [
          "To teach fingerspelling to kids at home, you need a chart and five quiet minutes. Open the [ASL alphabet chart](/sign-language), where tapping a letter shows the handshape up close, or print the [one-page chart](/worksheets/asl-alphabet-chart) and put it on the fridge. Then plan five letters a week:",
        ],
        list: [
          "Day 1: learn two new letters. Look at each picture, make the shape yourself, then help your child copy it.",
          "Day 2: warm up with yesterday's letters, then add one more.",
          "Day 3: add one more. Sign a letter and let your child point to it on the chart.",
          "Day 4: add the fifth letter. Swap roles: your child signs, you guess.",
          "Day 5: nothing new. Mix up all five, then spell a short word with letters they know, such as “cab”.",
        ],
        after: [
          "At that pace the alphabet takes a little over five weeks. If the day 5 review is shaky, spend another week on the same five. Nobody is counting.",
        ],
      },
      {
        heading: "Start With the Easy Letters",
        paragraphs: [
          "A to Z is not the friendliest order. Begin with shapes that are easy to make and don't look like each other: A, B, C, L, O, V and Y. C and O look like the printed letters, L and V do too, B is a flat hand with the thumb folded in, and Y, with only the thumb and little finger out, usually gets a giggle.",
        ],
        figure: handshapes("abcly", "Five good first letters: A, B, C, L and Y."),
        after: [
          "Pair each shape with print. When you sign B, point to the letter on the [letter B page](/alphabet/b) and to the picture next to it. Hand, letter, picture: three ways to remember the same thing. The [letter A page](/alphabet/a) works the same way.",
        ],
      },
      {
        heading: "Then the Tricky Ones",
        paragraphs: [
          "Some handshapes differ by one small detail, usually where the thumb goes. Teach one letter of the group first, wait until it's solid, then put the next one beside it and play spot the difference.",
        ],
        subsections: [
          {
            heading: "M and N: count the fingers",
            paragraphs: [
              "Both are fists with the thumb tucked under the fingers. M has three fingers over the thumb; N has two. A child can remember it from print: a lowercase m has three legs and an n has two.",
            ],
            figure: handshapes("mn", "M has three fingers over the thumb, N has two."),
          },
          {
            heading: "A, S, T and E: find the thumb",
            paragraphs: ["All four look like a fist from across the room. Ask your child, “Where is the thumb hiding?”"],
            list: [
              "A: resting against the side of the fist.",
              "S: wrapped across the front of the fingers.",
              "T: tucked between the pointer and middle fingers.",
              "E: folded underneath, with the fingertips bent down to rest on it.",
            ],
            figure: handshapes("aste", "Four fists, four different places for the thumb."),
          },
          {
            heading: "U, V and R: look at the two fingers",
            paragraphs: [
              "Each one uses the pointer and middle fingers. In U they stand side by side, in V they spread apart, and in R they cross.",
            ],
          },
          {
            heading: "K and P: one shape, two directions",
            paragraphs: [
              "K is two fingers up with the thumb between them. P is the same handshape turned so the fingers point down. Teach K first, then let your child tip their hand over to discover P.",
            ],
          },
        ],
      },
      {
        heading: "J and Z: The Letters That Move",
        paragraphs: [
          "Twenty-four letters stay still. J and Z are drawn in the air. For J, make an I with the little finger up, then draw the hook of a J with it. For Z, point your pointer finger and draw the zigzag. Children tend to love these two, so save them as a reward after the fist letters. One small, clear movement is enough; no need to paint the whole wall.",
        ],
      },
      {
        heading: "Games to Practice",
        paragraphs: ["Once your child knows five or six letters, swap some of the practice for play:"],
        list: [
          "Match the Sign: our free [online matching game](/games/match-the-sign) shows a hand and three letters, or a letter and three hands. There's no timer and no sound.",
          "Spell your name: one letter at a time, with a little pause after each. It pairs well with [learning to write their name](/blog/teaching-your-child-to-write-their-name).",
          "I spy with signs: instead of saying “something beginning with B”, sign the B and let your child look around the room.",
          "Secret snack: fingerspell a short word like “egg” or “jam” before you open the fridge.",
          "Coloring sheets: the [ASL worksheets](/worksheets/sign-language) include a coloring page and a tracing page for every letter, plus matching pages. Let your child make the handshape with their free hand while they color.",
        ],
      },
      {
        heading: "Common Mistakes",
        paragraphs: [],
        list: [
          "Rushing. Clear beats fast. Hold each letter long enough for someone to read it.",
          "Bouncing the hand. Beginners often push the hand forward with every letter. Keep it in one place, near the shoulder, and only change the shape. Resting the elbow on a table helps at first.",
          "Getting the mirror wrong. The chart shows the hand as the person watching sees it, not as your child sees their own hand. Sit side by side to copy a shape, then face each other to check it against the picture.",
          "Correcting every finger. If you could read the letter, say so, and fix one detail another day.",
        ],
      },
      {
        heading: "Right-Handed or Left-Handed?",
        paragraphs: [
          "Your child should fingerspell with the hand they draw with. Most charts, ours included, show a right hand, so a left-handed child's letters will look flipped compared to the picture. That's correct, and people who sign are used to reading both. The one thing to avoid is switching hands in the middle of a word.",
        ],
      },
    ],
    faq: [
      {
        question: "How long does it take a child to learn the ASL alphabet?",
        answer:
          "With five letters a week, a school-age child can meet all 26 in a little over five weeks. Remembering them easily takes longer and comes from using them, so keep spelling names and short words. Younger children may spread it over many months.",
      },
      {
        question: "Should my child learn the printed alphabet first?",
        answer:
          "No, the two can go together. Show the printed letter, the handshape and a picture at the same time, and each one helps your child remember the others.",
      },
      {
        question: "Is the ASL alphabet used in every country?",
        answer:
          "No. ASL is used mainly in the United States and parts of Canada. Other countries have their own sign languages and often their own alphabets. British Sign Language, for example, spells with two hands.",
      },
      {
        question: "Do I need to know ASL to teach the letters?",
        answer:
          "No. You can learn the handshapes alongside your child with a chart. For conversation, grammar and everyday signs, learn from people who use ASL, ideally Deaf teachers.",
      },
      {
        question: "My child can't make some of the shapes. Is that a problem?",
        answer:
          "It's common in young children, because handshapes such as R, K and E ask a lot of small fingers. Accept a close version, help gently with your own hand, and come back to it in a few weeks. If you have concerns about your child's hands or development, ask your child's doctor or teacher.",
      },
    ],
    relatedArticleSlugs: ["best-ways-to-teach-letter-recognition", "teaching-your-child-to-write-their-name"],
    relatedLinks: [
      { label: "ASL alphabet chart, A to Z", href: "/sign-language" },
      { label: "Match the Sign game", href: "/games/match-the-sign" },
      { label: "Free ASL worksheets", href: "/worksheets/sign-language" },
      { label: "Printable ASL alphabet chart", href: "/worksheets/asl-alphabet-chart" },
    ],
  },
];
