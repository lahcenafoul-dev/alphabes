// Guides for the ASL section (/sign-language), spread into `blogPosts` in
// lib/blog-data.ts. Inline links use the [label](/path) form. Wording rules:
// "Deaf and hard of hearing", "non-speaking"; no medical advice and no
// statistics (tests/seo/blog-asl.test.ts checks the words). The handshape
// descriptions follow lib/sign-language.ts.
import type { BlogFigure, BlogPost } from "@/lib/blog-data";
import { aslShareImage, signImage } from "@/lib/sign-language";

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
    shareImage: aslShareImage("teach-asl-alphabet", "How to Teach the ASL Alphabet to Kids, with five ASL handshapes and their letters"),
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
    relatedArticleSlugs: [
      "best-ways-to-teach-letter-recognition",
      "teaching-your-child-to-write-their-name",
      "alphabet-activities-for-deaf-and-hard-of-hearing-children",
    ],
    relatedLinks: [
      { label: "ASL alphabet chart, A to Z", href: "/sign-language" },
      { label: "Match the Sign game", href: "/games/match-the-sign" },
      { label: "Free ASL worksheets", href: "/worksheets/sign-language" },
      { label: "Printable ASL alphabet chart", href: "/worksheets/asl-alphabet-chart" },
    ],
  },

  // ------------------------------------------------------------------ 2
  {
    slug: "alphabet-activities-for-deaf-and-hard-of-hearing-children",
    title: "Alphabet Activities for Deaf and Hard of Hearing Kids",
    metaDescription:
      "Ten visual alphabet activities for Deaf and hard of hearing children, with ideas for non-speaking kids: signs, print, pictures and movement.",
    excerpt:
      "Ten ways to learn letters by looking, signing, touching and moving, with ideas for non-speaking children and a guide to our “No sound needed” mode.",
    categorySlug: "learning-activities",
    author: AUTHOR,
    publishedAt: "2026-12-19",
    shareImage: aslShareImage("deaf-alphabet-activities", "Alphabet Activities for Deaf and Hard of Hearing Kids, with five ASL handshapes and their letters"),
    sections: [
      {
        heading: "Learning Letters Without Sound: What Changes",
        paragraphs: [
          "Open almost any alphabet toy and it starts to sing. Most letter games assume a child will learn by listening, which leaves many Deaf and hard of hearing children watching a toy that isn't talking to them. The letters themselves are not the problem. They were always something to look at.",
          "When you teach letters to a deaf child at home, a few habits change:",
        ],
        list: [
          "Look first, then explain. Your child can't watch your hands and the page at the same time. Show the letter, wait for their eyes to come back to you, then sign or talk about it.",
          "Put three things together: the printed letter, its handshape and a picture. B on a card, the B handshape, a ball.",
          "Use the language your family uses. If you sign, sign. If you speak, sign and gesture in a mix, carry on. Letters fit into all of it.",
          "Sit where your child can see your face and hands, with the light on you and not behind you.",
        ],
        after: [
          "The alphabet activities below work for Deaf children, hard of hearing children, and hearing brothers and sisters who want to join in. If you were searching for visual phonics alternatives, meaning letter games that don't depend on hearing a sound, this is that list. How reading is taught at school is a separate question, and one for your child's teacher.",
        ],
      },
      {
        heading: "10 Visual Alphabet Activities at Home",
        paragraphs: ["Pick one or two a day. Most take five to ten minutes and use things you already have."],
        subsections: [
          {
            heading: "1. Match pictures to letters",
            paragraphs: [
              "Lay out three letter cards and three small objects or pictures: A with an apple, B with a ball, C with a cup. Your child puts each object on its letter. Add a fourth pair when three is easy.",
            ],
          },
          {
            heading: "2. Fingerspell it, then find it in print",
            paragraphs: [
              "Make a handshape and let your child find the same letter on a page, then swap roles. Keep the [ASL alphabet chart](/sign-language) open next to you if you're learning too. Our guide on [how to teach the ASL alphabet](/blog/how-to-teach-the-asl-alphabet-to-kids) suggests which letters to start with.",
            ],
            figure: handshapes("abc", "A for apple, B for ball, C for cup: sign the letter, then find it in print."),
          },
          {
            heading: "3. Trace with a finger",
            paragraphs: [
              "Pour a thin layer of salt or flour on a tray and draw a letter in it. Your child traces over it, shakes the tray and makes their own. Sandpaper letters or shaving foam on a window work just as well.",
            ],
          },
          {
            heading: "4. Go on a letter hunt",
            paragraphs: [
              "Choose a letter, show it on a card and hunt for it on cereal boxes, street signs and T-shirts. Let your child take a photo of each one, then scroll through the photos together at bedtime.",
            ],
          },
          {
            heading: "5. Read along and point",
            paragraphs: [
              "Choose a short book. Move your finger under each word, and sign or say what it means once your child looks up. Pause when the letter of the day appears and let your child tap it.",
            ],
          },
          {
            heading: "6. Color a handshape",
            paragraphs: [
              "The free [ASL worksheets](/worksheets/sign-language) have a coloring page for every letter. Ask your child to copy the handshape before they pick a crayon, then hang the page where they can see it.",
            ],
          },
          {
            heading: "7. Sort the letters",
            paragraphs: [
              "Tip a pile of magnetic letters onto the table and sort them: letters with curves and letters with only straight lines, tall ones and short ones, letters in my name and letters that aren't. There's no wrong moment to stop.",
            ],
          },
          {
            heading: "8. Play with sign flashcards",
            paragraphs: [
              "Draw or print a letter on one card and its handshape on another. Turn them all face down and play memory. For a screen version, [Match the Sign](/games/match-the-sign) shows a hand and three letters to choose from, with no sound and no timer. Our [picture flashcards](/flashcards) give you a word for each letter.",
            ],
          },
          {
            heading: "9. Tell the story from the pictures",
            paragraphs: [
              "Look through a picture book without reading the words at all. Who is this? What happened? Act it out, sign it, pull the faces. Then go back and find the first letter of the main character's name.",
            ],
          },
          {
            heading: "10. Make the most of their name",
            paragraphs: [
              "Write your child's name on their door, their cup and their drawings, always spelled the same way. Build it with magnets, fingerspell it at breakfast, and leave out a letter for them to spot.",
            ],
          },
        ],
      },
      {
        heading: "For Non-Speaking Children: Many Ways to Answer",
        paragraphs: [
          "Plenty of children, Deaf or hearing, don't use speech or don't use it all the time. Alphabet activities for a non-speaking child need only one change: never make talking the only way to answer. “Say B” becomes “Show me B”, and there are many ways to show it:",
        ],
        list: [
          "Pointing to one of two or three cards, or looking at it if pointing is hard.",
          "Signing the letter, or making their own version of the handshape.",
          "Tapping it on a screen or on a communication device, if they use one.",
          "Drawing it, tracing it or handing you the right magnet.",
        ],
        after: [
          "Give your child time. Ask once, then count slowly to ten in your head before you help. And treat every kind of answer as a full answer: a point is not a stepping stone to a “real” one.",
        ],
      },
      {
        heading: "How to Use AlphaBes With “No Sound Needed” Mode",
        paragraphs: [
          "AlphaBes has audio on many of its English pages, so we added a switch that turns it off and puts something to look at in its place. With “No sound needed” on:",
        ],
        list: [
          "Nothing plays. On letter pages, “Listen & Repeat” becomes “Look & Point”: the letter and its pictures light up, and the ASL handshape appears below.",
          "[Stories](/stories) mark the words one at a time, like a finger moving along the line. Your child can pause, or tap any word.",
          "Games work without audio. Beginning Sound, which is about hearing the first sound of a word, is hidden from the list, and the Alphabet Quiz skips its questions about sounds.",
          "Your child is never asked to say anything out loud.",
        ],
        after: [
          "To turn it on from a computer, click the crossed-out speaker at the top of the page. On a phone, open the menu and tap “No sound needed”. The site remembers the choice on that device. If you have an account, you can also switch it on from your child's page in the dashboard; it then comes on whenever you choose that child in a story or in Match the Sign, on any device.",
        ],
      },
      {
        heading: "Work With the People Around Your Child",
        paragraphs: [
          "Home practice goes further when it matches the rest of your child's week. Ask their teacher which letters the class is learning, and which signs they use for them. If your child sees a speech and language therapist, ask how they like your child to answer, so you can do the same at home. Questions about hearing belong with your child's audiologist.",
          "Get to know Deaf adults too. Many places have Deaf mentors, family sign classes, story times in sign or a local Deaf club. Your child sees grown-ups who live, work and joke in sign, and you get to ask the questions a worksheet can't answer.",
        ],
      },
    ],
    faq: [
      {
        question: "Can a deaf child learn the alphabet without hearing letter sounds?",
        answer:
          "Yes. Letters can be learned by sight, through print, handshapes and pictures. For how reading and spelling will be taught after that, talk to your child's teacher, who knows your child.",
      },
      {
        question: "Should we learn the signs for whole words or the alphabet first?",
        answer:
          "Use whole signs from the start, because they let your child talk about things that matter: more, milk, finished, play. The alphabet can come alongside, beginning with the letters of your child's name.",
      },
      {
        question: "Which sign language alphabet should we use?",
        answer:
          "The one used where you live. The handshapes on AlphaBes are from American Sign Language. Other countries have their own sign languages, so ask your child's school or a local Deaf organization if you're not sure.",
      },
      {
        question: "Can hearing brothers and sisters join in?",
        answer:
          "Please let them. All ten activities work for a mixed group, and a sibling who can fingerspell is one more person your child can chat with.",
      },
      {
        question: "Is “No sound needed” mode free?",
        answer:
          "Yes. Anyone can switch it on from the top of an English page, without an account. You only need a free account to save it on a child's profile.",
      },
    ],
    relatedArticleSlugs: [
      "how-to-teach-the-asl-alphabet-to-kids",
      "screen-free-alphabet-games-at-home",
      "reading-aloud-to-build-early-reading-skills",
    ],
    relatedLinks: [
      { label: "ASL alphabet chart, A to Z", href: "/sign-language" },
      { label: "Match the Sign game", href: "/games/match-the-sign" },
      { label: "Free ASL worksheets", href: "/worksheets/sign-language" },
      { label: "Illustrated stories", href: "/stories" },
      { label: "Alphabet flashcards", href: "/flashcards" },
    ],
  },
];
