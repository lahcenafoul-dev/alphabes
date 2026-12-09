// Extra teaching text for the English topic pages that were under 200 words
// (content-quality step 6, 2026-12-09): /phonics/<skill>, /preschool/<topic>,
// /kindergarten/<topic>, /flashcards and /activities. Each text is written
// for its page: why the skill matters, when, a short session, what comes
// next, with links. Rendered by components/GuideBlocks.tsx.
import type { Block } from "@/lib/guide-blocks";

const guide = { href: "/parent-guide", text: "parent guide" };

export const PHONICS_GUIDES_EN: Record<string, Block[]> = {
  "letter-sounds": [
    {
      id: "why",
      heading: "Why letter sounds come first",
      paragraphs: [
        ["Reading starts with knowing that each letter stands for a sound. A child who knows that m says /m/, a says /a/ and t says /t/ can already read \"mat\", even without knowing the letters' names. That is why many schools teach sounds before names, or both together."],
        ["Most children are ready between 4 and 5. There is no need to follow A to Z: many programs start with s, a, t, p, i and n, because they make many short words (sat, pin, tap)."],
      ],
    },
    {
      id: "session",
      heading: "A 5-minute daily session",
      list: [
        ["Open a ", { href: "/alphabet", text: "letter page" }, " and listen to the sound together."],
        ["Say three words that start with it, then let your child find one more."],
        ["Write the letter big on paper while saying the sound, not the name."],
        ["Review the letters from earlier days with a quick flashcard round."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["With six or seven sounds known, move on to ", { href: "/phonics/blending", text: "blending" }, " them into words. The ", { href: "/worksheets/phonics", text: "phonics worksheets" }, " pair each letter with pictures, and the ", guide, " suggests an order by age."]],
    },
  ],
  "beginning-sounds": [
    {
      id: "why",
      heading: "Why listening comes before letters",
      paragraphs: [
        ["Hearing the first sound of a word is a listening skill, and it can start before a child knows any letters. Researchers call this phonemic awareness, and it is one of the best early signs that reading will go smoothly. Children who can hear sounds in words learn letter sounds faster, because they know what they are matching the letter to."],
        ["Start around 4 with words that begin with sounds you can stretch, like /m/, /s/ and /f/. Sounds like /b/ and /t/ are shorter and harder to hear on their own."],
      ],
    },
    {
      id: "session",
      heading: "Games that need no paper",
      list: [
        ["In the car: \"I'm thinking of an animal that starts with /c/\"."],
        ["At the table: \"Can you pass me something that starts with /s/?\" (spoon, salt)."],
        ["With names: whose name in the family starts with the same sound as \"mango\"?"],
        ["At bedtime: read a story and stop on a word to ask for its first sound."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Use the ", { href: "/worksheets/beginning-sounds", text: "beginning sounds worksheets" }, " to connect the sound to its letter, then listen for every sound in a short word with ", { href: "/phonics/segmenting", text: "segmenting" }, "."]],
    },
  ],
  "cvc-words": [
    {
      id: "why",
      heading: "Why CVC words are the first words to read",
      paragraphs: [
        ["In a CVC word every letter makes its most common sound, so a child can read it with only the letter sounds they already know. That first success matters: a child who has read \"cat\" alone knows that reading is something they can do."],
        ["Children are usually ready between 5 and 6, once they know most consonant sounds and the five ", { href: "/phonics/short-vowels", text: "short vowels" }, "."],
      ],
    },
    {
      id: "session",
      heading: "A 10-minute session",
      list: [
        ["Pick five words from one vowel: cat, hat, map, bag, sad."],
        ["Build each word with letter magnets or cards and read it."],
        ["Read the list again quickly, then mixed up."],
        ["Finish with a ", { href: "/worksheets/cvc-words", text: "CVC word worksheet" }, " or by writing one word to match a drawing."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Change one letter at a time with ", { href: "/phonics/word-families", text: "word families" }, ", then read short sentences made of CVC words (\"The cat sat on a mat\"). Our level 1 ", { href: "/stories", text: "stories" }, " are good to read together at this stage."]],
    },
  ],
  blending: [
    {
      id: "why",
      heading: "Why blending is the hardest first step",
      paragraphs: [
        ["Many children know their letter sounds but still can't read a word: they say /c/ /a/ /t/ and stop. Blending is joining those sounds into one word, and it is a separate skill that needs practice of its own. It often clicks suddenly after a few weeks of short daily practice."],
        ["Start orally, without letters, around 4 or 5: you say the sounds, your child says the word."],
      ],
    },
    {
      id: "session",
      heading: "Ways to practice blending",
      list: [
        ["Robot talk: say \"Touch your n-o-se\" in separate sounds and let your child guess the word."],
        ["Stretchy words: hold each sound until the next one, \"mmmaaap\", so there is no gap to bridge."],
        ["Start with two sounds (at, up, in) before three."],
        ["Then do the same with letters: point under each one, then sweep your finger under the word."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Once blending works with two and three sounds, practice with ", { href: "/phonics/cvc-words", text: "CVC words" }, " and the ", { href: "/worksheets/cvc-words", text: "CVC worksheets" }, ". The opposite skill, ", { href: "/phonics/segmenting", text: "segmenting" }, ", helps with spelling."]],
    },
  ],
  "short-vowels": [
    {
      id: "why",
      heading: "Why short vowels need extra time",
      paragraphs: [
        ["Almost every short word has a vowel in the middle, and the five short vowel sounds (a as in apple, e as in egg, i as in igloo, o as in octopus, u as in umbrella) sound alike to young ears. Most early reading mistakes are vowel mistakes: \"pet\" read as \"pit\", \"bag\" as \"beg\"."],
        ["Work on them from about 5, one vowel at a time, with a picture word to anchor each sound."],
      ],
    },
    {
      id: "session",
      heading: "A short vowel routine",
      list: [
        ["Choose one anchor word per vowel and use it every time: apple, egg, igloo, octopus, umbrella."],
        ["Say a CVC word and ask which vowel your child hears in the middle."],
        ["Sort word cards into five piles by their vowel."],
        ["Add a new vowel only when the earlier ones are steady; e and i are the most often confused."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Short vowels open up all the ", { href: "/phonics/cvc-words", text: "CVC words" }, " and ", { href: "/phonics/word-families", text: "word families" }, ". Long vowels come later, usually in first grade, on the ", { href: "/phonics/long-vowels", text: "long vowels" }, " page."]],
    },
  ],
  "long-vowels": [
    {
      id: "why",
      heading: "When to start long vowels",
      paragraphs: [
        ["A long vowel says its own name: the a in cake, the i in kite, the o in rope. In English, long vowels are spelled in several ways (a silent e at the end, or two vowels together as in rain and boat), which makes them a later step. Most children meet them in first grade, around 6, after short vowels are secure."],
        ["The silent e rule is usually the first one taught, because it changes a word a child can already read: cap becomes cape, kit becomes kite."],
      ],
    },
    {
      id: "session",
      heading: "A short session",
      list: [
        ["Write a short-vowel word (hop), read it, then add an e (hope) and read again."],
        ["Make a list of pairs together: cap/cape, pin/pine, cub/cube."],
        ["Look for long vowel words in a book you're reading and sort them by spelling."],
        ["Teach one spelling at a time; don't introduce ai, ay and a_e in the same week."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["If short vowels are still shaky, go back to the ", { href: "/phonics/short-vowels", text: "short vowels" }, " page first. Reading level 3 ", { href: "/stories", text: "stories" }, " together is a good way to meet long vowel words in context."]],
    },
  ],
  segmenting: [
    {
      id: "why",
      heading: "Segmenting: the skill behind spelling",
      paragraphs: [
        ["Segmenting is splitting a word into its sounds: \"dog\" is /d/ /o/ /g/. It is the reverse of blending, and it is what a child does every time they try to spell a word. Children who can segment write words they have never seen, by writing one letter for each sound they hear."],
        ["It usually comes a little after blending, between 5 and 6, starting with two- and three-sound words."],
      ],
    },
    {
      id: "session",
      heading: "Ways to practice",
      list: [
        ["Tap it out: say a word and tap one finger per sound."],
        ["Use three boxes drawn on paper; your child pushes a coin into a box for each sound."],
        ["Then replace the coins with letters to spell the word."],
        ["Keep words short and regular at first: sun, map, pig. Then try four sounds, like frog or jump."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["The ", { href: "/worksheets/missing-letter", text: "missing letter worksheets" }, " turn segmenting into a first spelling exercise. For the opposite skill, see ", { href: "/phonics/blending", text: "blending" }, "."]],
    },
  ],
  "word-families": [
    {
      id: "why",
      heading: "Why word families help",
      paragraphs: [
        ["A word family is a group of words that share the same ending: cat, hat, mat, sat. Once a child can read \"-at\", every new word only needs a new first sound. It makes reading faster and gives many successes in a row, which is good for confidence."],
        ["Word families fit children who already blend CVC words, usually 5 to 6. Start with short-vowel families: -at, -an, -ig, -op, -ug."],
      ],
    },
    {
      id: "session",
      heading: "A word family game",
      list: [
        ["Write the ending on a card and the first letters on smaller cards."],
        ["Slide each first letter in front of the ending and read the new word."],
        ["Decide together whether each word is real (\"bat\") or silly (\"zat\")."],
        ["Write the real words in a list and read it back quickly."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Read short rhymes and stories where family words repeat, like our level 1 ", { href: "/stories", text: "stories" }, ". Practice writing them with the ", { href: "/worksheets/cvc-words", text: "CVC word worksheets" }, ", and see the ", guide, " for a weekly routine."]],
    },
  ],
};

export const TOPIC_GUIDES_EN: Record<string, Block[]> = {
  "preschool/letter-tracing": [
    {
      id: "ready",
      heading: "Is your preschooler ready to trace?",
      paragraphs: [
        ["A child is usually ready to trace letters when they can hold a crayon with their fingers rather than their fist, draw a line from top to bottom on purpose, and copy a circle. That is often around 4. Before that, tracing with a finger in sand, flour or on a steamy window builds the same movement without a pencil."],
      ],
    },
    {
      id: "session",
      heading: "A 5-minute tracing session",
      list: [
        ["Start with the letters of your child's name: they matter most to them."],
        ["Say the movement as you trace: \"down, back up, and around\"."],
        ["Trace a few times with a finger before using a crayon."],
        ["Stop after a few letters, while your child still enjoys it."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Straight-line letters (L, T, E, H) are easier than curves (S, G). When tracing is easy, move on to ", { href: "/kindergarten/handwriting", text: "writing on lines" }, ". Each ", { href: "/alphabet", text: "letter page" }, " shows how to form that letter, and the ", guide, " has more ideas for ages 3 to 5."]],
    },
  ],
  "preschool/coloring": [
    {
      id: "why",
      heading: "What coloring does for a preschooler",
      paragraphs: [
        ["Coloring strengthens the small muscles of the hand, teaches a child to stop at a line and to plan where to put a color. Those are the same skills they will use to write. It also gives you something easy to talk about: the colors, the picture, the letter on the page."],
        ["Children from about 2 and a half enjoy big shapes with thick outlines; smaller details can wait until 4 or 5."],
      ],
    },
    {
      id: "session",
      heading: "Making it a little more",
      list: [
        ["Name the colors as your child picks them, and ask for their favorite."],
        ["If there is a letter on the page, trace it with a finger and say its sound."],
        ["Offer chunky crayons; they are easier to hold than thin pencils."],
        ["Let your child decide when the page is finished."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["When your child likes coloring inside shapes, try ", { href: "/preschool/letter-tracing", text: "letter tracing" }, " or the ", { href: "/worksheets/shapes", text: "shape tracing worksheets" }, ". Our level 1 ", { href: "/stories", text: "stories" }, " are short enough to read before or after."]],
    },
  ],
  "kindergarten/sight-words": [
    {
      id: "which",
      heading: "Which sight words to start with",
      paragraphs: [
        ["Start with the words your child sees most: the, a, I, is, and, to, in, it, you, was. Together, a few dozen common words make up a large share of the words in early books, so learning them quickly makes reading feel easier."],
        ["Remember that many sight words can be sounded out (it, in, and). Only the irregular ones, like \"the\", \"was\" and \"said\", really need to be memorized."],
      ],
    },
    {
      id: "session",
      heading: "Games for sight words",
      list: [
        ["Word hunt: give your child a word and a page of a book; how many times does it appear?"],
        ["Hop and read: write words on paper on the floor and call one out to jump on."],
        ["Memory: make two cards of each word and play pairs."],
        ["Keep it to three or four new words a week, and keep reviewing the old ones."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Read real sentences that use the words, such as our level 2 ", { href: "/stories", text: "stories" }, ", and continue with ", { href: "/phonics/cvc-words", text: "CVC words" }, " so your child keeps sounding out new words too. The ", guide, " explains how to balance the two."]],
    },
  ],
  "kindergarten/handwriting": [
    {
      id: "what",
      heading: "What kindergarten handwriting looks like",
      paragraphs: [
        ["By the end of kindergarten, most children can write all the letters, their name and some short words, with letters that are roughly the same size and sit on the line. Neat handwriting comes much later; at this age the important parts are starting each letter in the right place and making it in the right direction."],
        ["Reversed letters (b and d, s, z, numbers) are still normal at 5 and 6."],
      ],
    },
    {
      id: "session",
      heading: "A 10-minute writing session",
      list: [
        ["Sit at a table with feet supported and the paper tilted slightly."],
        ["Warm up with big letters in the air or on a whiteboard."],
        ["Write one row of a letter on lines, then a word that uses it."],
        ["End with something real: a shopping list, a card for a grandparent, a label for a drawing."],
      ],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Use the ", { href: "/worksheets/handwriting", text: "handwriting worksheets" }, " for letters, then write words with the ", { href: "/worksheets/cvc-words", text: "CVC word" }, " and ", { href: "/worksheets/sight-words", text: "sight word" }, " sheets. If your school teaches cursive, see the ", { href: "/worksheets/letter-cursive", text: "cursive worksheets" }, "."]],
    },
  ],
  flashcards: [
    {
      id: "how",
      heading: "How to use alphabet flashcards",
      paragraphs: [
        ["Flashcards work best in short bursts: two or three minutes, a few cards at a time. Each card here shows the letter, a picture word and a button to hear it, and links to that letter's full lesson. Use them to review letters your child has already met, rather than to teach new ones."],
        ["They suit children from about 3 for recognition, and 4 to 6 for letter sounds."],
      ],
    },
    {
      id: "games",
      heading: "Flashcard games",
      list: [
        ["Sound or name: show a card and ask for its sound, then its name."],
        ["Find it: lay out five cards and ask your child to touch the one that says /s/."],
        ["Memory: print two sets and play pairs with uppercase and lowercase."],
        ["Mystery card: hide one card from a small set and ask which letter is missing."],
      ],
    },
    {
      id: "mistakes",
      heading: "Avoid these",
      paragraphs: [["Long drills with all 26 letters tire children quickly and make letters feel like a test. Keep the pile small, mix in letters your child knows well, and stop while it is still fun."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["For letters that need more work, open the full ", { href: "/alphabet", text: "letter lesson" }, " or practice the ", { href: "/phonics/letter-sounds", text: "letter sounds" }, ". The ", guide, " explains how to fit flashcards into a 10-minute routine."]],
    },
  ],
  activities: [
    {
      id: "why",
      heading: "Learning letters without a screen",
      paragraphs: [
        ["Young children learn letters best when they use their whole body and their hands: they see the letter, say its sound, trace it and find it in the world around them. The activities on this page can be done with paper, crayons and things you already have at home, and each one fits in five to ten minutes."],
      ],
    },
    {
      id: "ideas",
      heading: "More ideas for home",
      list: [
        ["Letter hunt: choose a letter and look for it on packages, signs and book covers."],
        ["Sound basket: fill a basket with toys that start with the same sound."],
        ["Body letters: make letters with your arms and legs, or with play dough snakes."],
        ["Salt tray: pour salt or flour in a tray and trace letters with a finger."],
        ["Name puzzle: write your child's name on a strip of card, cut it into letters and rebuild it."],
      ],
    },
    {
      id: "next",
      heading: "Where to go from here",
      paragraphs: [["Pick the letter of the week on the ", { href: "/alphabet", text: "alphabet page" }, ", print a matching sheet from the ", { href: "/worksheets", text: "worksheets" }, ", and read a short ", { href: "/stories", text: "story" }, " together. The ", guide, " puts it all into a simple daily routine."]],
    },
  ],
};
