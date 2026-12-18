// Teaching text for the English worksheet hubs (/worksheets/<category>),
// content-quality step 6 (2026-12-09): what the skill is, the right age, a
// short routine, the usual mistakes and what comes next. One text per hub,
// written for that hub. Rendered by components/GuideBlocks.tsx from
// app/[locale]/worksheets/[category]/category-en.tsx. The six type hubs that
// repeat a pillar hub have no text: they are noindexed (lib/seo/thin-pages.ts).
import type { Block } from "@/lib/guide-blocks";

const guide = { href: "/parent-guide", text: "parent guide" };

export const CATEGORY_GUIDES_EN: Record<string, Block[]> = {
  alphabet: [
    {
      id: "what",
      heading: "What alphabet worksheets practice",
      paragraphs: [
        ["Knowing the alphabet means three separate things: recognizing each letter in both cases, knowing its name, and knowing its sound. These pages work on the first one. Each sheet mixes the target letter with letters that look like it, so your child has to look closely at the shape instead of guessing."],
        ["Most children start recognizing letters between 3 and 4, usually beginning with the letters of their own name. By the end of kindergarten, schools expect a child to name all 26 letters, uppercase and lowercase, without much hesitation."],
      ],
    },
    {
      id: "routine",
      heading: "A 10-minute routine",
      list: [
        ["Say the letter's name and sound together, then look at it on the ", { href: "/alphabet", text: "alphabet page" }, " and listen to it."],
        ["Find and circle it on the sheet. Ask your child to say the name each time they circle one."],
        ["Count the ones they found. If they missed some, hunt for them together rather than pointing them out."],
        ["Finish away from paper: find the same letter on a cereal box or a book cover."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Mixing up b and d, p and q, or n and u is normal until about age 7. Don't drill the pair together; teach one letter well, wait a week, then add the other. Also watch for children who only know letters in alphabet order: point to letters out of order now and then."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Once your child recognizes a letter quickly, move to its sound with the ", { href: "/worksheets/beginning-sounds", text: "beginning sounds worksheets" }, " and to writing it with the ", { href: "/worksheets/tracing", text: "tracing worksheets" }, ". Our ", guide, " has a plan by age."]],
    },
  ],
  tracing: [
    {
      id: "what",
      heading: "Why tracing comes before writing",
      paragraphs: [
        ["Tracing teaches the movement of a letter: where to start, which way to go, when to lift the pencil. A child who learns the right movement early writes faster and more neatly later, and has fewer letters to unlearn. Each sheet here has large dotted letters, uppercase and lowercase, followed by space to try it alone."],
        ["Most children are ready to trace around age 4, once they can hold a crayon with their fingers rather than their fist. Younger children get more out of tracing with a finger in sand or on the sheet itself."],
      ],
    },
    {
      id: "routine",
      heading: "How to use a tracing sheet",
      list: [
        ["Trace the big letter with a finger first, saying the steps out loud: \"start at the top, down, back up, around\"."],
        ["Then trace it with a thick crayon or a triangle pencil. One or two rows is enough for a 4-year-old."],
        ["Let your child try one letter alone at the end of the row, and circle the best one together."],
        ["Stop before your child gets tired; a wobbly last row teaches nothing."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Starting letters at the bottom is the most common habit, and the hardest to fix later. Watch the first stroke rather than the final shape. Pressing very hard or gripping the pencil with the whole hand usually means the child is tired or the pencil is too thin."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["When your child can trace a letter smoothly, move to the ", { href: "/worksheets/handwriting", text: "handwriting worksheets" }, ", which fade the dots out. Each ", { href: "/alphabet", text: "letter page" }, " also shows the stroke order for that letter."]],
    },
  ],
  phonics: [
    {
      id: "what",
      heading: "What these phonics worksheets practice",
      paragraphs: [
        ["Phonics is the link between letters and sounds. These sheets pair each uppercase and lowercase letter with pictures of words that start with its sound: your child draws a line from the letter to the right pictures. It is the step between knowing a letter's name and reading a first word."],
        ["The usual age is 4 to 6. A child is ready when they can hear that \"ball\" and \"bed\" start the same way, even before knowing that the letter is B."],
      ],
    },
    {
      id: "routine",
      heading: "A short phonics session",
      list: [
        ["Name every picture together before starting, so your child uses the right word (\"rabbit\", not \"bunny\")."],
        ["Say each word slowly and stretch its first sound: \"mmmoon\"."],
        ["Let your child draw the lines, then read the matches back together."],
        ["End with a quick game: \"I'm thinking of something in the kitchen that starts with /m/\"."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Adding \"uh\" to sounds (\"buh\" instead of a short /b/) makes blending harder later. Also be careful with letters whose name and sound differ a lot, like W, Y and H: say the sound, not the name, when you match pictures."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["After letter sounds come ", { href: "/phonics/blending", text: "blending" }, " and ", { href: "/worksheets/cvc-words", text: "CVC words" }, " like cat and sun. The ", { href: "/phonics", text: "phonics page" }, " shows the usual order, step by step."]],
    },
  ],
  "beginning-sounds": [
    {
      id: "what",
      heading: "Why beginning sounds matter",
      paragraphs: [
        ["Hearing the first sound of a word is the first piece of phonemic awareness, the ability to hear the separate sounds inside words. It is a listening skill before it is a reading skill, and it predicts later reading better than knowing letter names does. On these sheets, your child names each picture and circles the ones that start with the letter's sound."],
        ["Children can start between 4 and 5. If your child can tell you that \"sock\" and \"sun\" start the same way, they are ready."],
      ],
    },
    {
      id: "routine",
      heading: "How to use the sheets",
      list: [
        ["Say the target sound a few times, then say each picture's name out loud together."],
        ["Ask \"Does it start like /s/?\" for each picture before your child circles."],
        ["Afterwards, make a small pile of toys that start with the same sound."],
        ["Do one letter a day and come back to it two days later."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Children sometimes pick a picture because its name contains the sound, not because it starts with it (\"bus\" for /s/). Say the word slowly and ask which sound comes first. Pictures that can have two names cause most errors; agree on the name before deciding."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Once first sounds are easy, listen for the last sound, then all the sounds in a short word with ", { href: "/phonics/segmenting", text: "segmenting" }, ". The ", { href: "/phonics/beginning-sounds", text: "beginning sounds lesson" }, " has more games to play without paper."]],
    },
  ],
  coloring: [
    {
      id: "what",
      heading: "Why letter coloring pages are useful",
      paragraphs: [
        ["A coloring page looks like play, and it is, but it also builds the hand strength and control a child needs for writing. Each page here has one large letter and a picture of a word that starts with it, so the letter's shape and sound come along while your child colors."],
        ["They suit children from about 3, long before they are asked to write. Older children enjoy them too as a calm activity after a harder sheet."],
      ],
    },
    {
      id: "routine",
      heading: "Getting more from a coloring page",
      list: [
        ["Talk while your child colors: name the letter, say its sound, say the word in the picture."],
        ["Ask your child to color the letter with one color and the picture with others."],
        ["Trace the outline of the big letter with a finger before or after coloring."],
        ["Hang the finished page up and say the letter whenever you walk past it."],
      ],
    },
    {
      id: "mistakes",
      heading: "What not to worry about",
      paragraphs: [["Coloring outside the lines is normal at 3 and 4. Choosing a purple banana is fine too; the goal is hand control and talk, not a realistic picture. If your child loses interest halfway, stop: a short, happy session is worth more than a finished page."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["When your child can color inside a shape, try the ", { href: "/worksheets/tracing", text: "tracing worksheets" }, ". For more relaxed practice, read one of our ", { href: "/stories", text: "short stories" }, " and look for the letter in it."]],
    },
  ],
  handwriting: [
    {
      id: "what",
      heading: "From tracing to writing on lines",
      paragraphs: [
        ["Handwriting practice is the step after tracing: the child writes each letter between lines, with fewer dots to follow on each row. The lines teach size and position: tall letters reach the top line, small letters stay in the middle, and letters like g and y go below the line."],
        ["This usually starts in kindergarten, around 5, once a child can trace letters with the right starting point. Many children still reverse a few letters at this age, and that is fine."],
      ],
    },
    {
      id: "routine",
      heading: "A short writing session",
      list: [
        ["Sit at a table with feet on the floor or on a box, and the paper slightly tilted."],
        ["Trace the first row, then write the next one alone, saying the steps of each letter."],
        ["Work on uppercase and lowercase separately; write the lowercase letter more often, since it is used more."],
        ["Finish by writing a real word, like your child's name or a word starting with the letter."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Letters that float between lines, letters of very different sizes and capitals in the middle of words are the usual problems. Fix one thing at a time. If your child's hand hurts, check the grip and give a shorter pencil: short pencils encourage a finger grip."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["When single letters are steady, practice short words with ", { href: "/worksheets/cvc-words", text: "CVC word worksheets" }, " and common words with ", { href: "/worksheets/sight-words", text: "sight word worksheets" }, ". Some schools then teach ", { href: "/worksheets/letter-cursive", text: "cursive" }, "."]],
    },
  ],
  "uppercase-letters": [
    {
      id: "what",
      heading: "Why practice uppercase letters on their own",
      paragraphs: [
        ["Capital letters are made of straight lines and simple curves, so they are easier to draw than lowercase. That is why many children write their name in capitals first. These sheets focus on the uppercase letter only: a large model, tracing, a find-and-circle activity and a row to write alone."],
        ["They fit children around 4 and 5 who are starting to write. Focusing on one case at a time is less confusing than switching between A and a on the same line."],
      ],
    },
    {
      id: "routine",
      heading: "How to use the sheet",
      list: [
        ["Look at the model and count its strokes together: A has three, B has three, C has one."],
        ["Trace, then circle every matching capital in the activity."],
        ["Write the letter alone, then write a name or word that starts with it."],
        ["The next day, do the lowercase sheet for the same letter and compare them side by side."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Children who know only capitals often keep using them in the middle of words. Uppercase practice is a good start, but don't wait too long before teaching lowercase: most of what children read is lowercase."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Continue with the ", { href: "/worksheets/lowercase-letters", text: "lowercase letter worksheets" }, ", then the ", { href: "/worksheets/letter-review", text: "letter review sheets" }, " to check both. The ", guide, " explains how to balance the two."]],
    },
  ],
  "lowercase-letters": [
    {
      id: "what",
      heading: "Why lowercase letters need extra practice",
      paragraphs: [
        ["Lowercase letters are the ones children see in books, so they matter most for reading. They are also harder: more curves, letters that go above or below the line, and look-alikes such as b, d, p and q. These sheets give each lowercase letter its own page with a model, tracing, a find-and-circle activity and writing practice."],
        ["Most children are ready between 4 and 6, often after learning a few capitals."],
      ],
    },
    {
      id: "routine",
      heading: "How to use the sheet",
      list: [
        ["Say where the letter starts: many lowercase letters start with a curve at the middle line (a, c, d, g, o, q)."],
        ["Trace slowly, then circle the matching letters, checking for look-alikes."],
        ["Write a row alone and circle the neatest letter."],
        ["Point to the letter in a book you are reading together."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Reversals (d for b) are normal until about 7. A useful trick for b: the \"bat\" comes before the \"ball\" (line first, then circle). For d, the circle comes first. Teach these two letters a week apart rather than together. Letters with tails (g, j, p, q, y) should drop below the line; children often keep them sitting on it at first."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Check both cases with the ", { href: "/worksheets/letter-review", text: "letter review sheets" }, ", then start reading short words with ", { href: "/worksheets/cvc-words", text: "CVC words" }, "."]],
    },
  ],
  "missing-letter": [
    {
      id: "what",
      heading: "What the missing-letter sheets practice",
      paragraphs: [
        ["Each sheet shows pictures with their words, but one letter is missing. Your child says the word, listens for the missing sound and writes the letter in the gap, then traces and writes the letter alone. It brings together sound, letter and writing, which makes it a good first spelling exercise."],
        ["These suit children from about 5 who know most letter sounds and can write letters without dots."],
      ],
    },
    {
      id: "routine",
      heading: "How to use the sheet",
      list: [
        ["Name each picture and say the word slowly, sound by sound."],
        ["Ask where the missing sound is: at the start, in the middle or at the end."],
        ["Write the letter, then read the whole word with a finger under it."],
        ["Make up a new word with the same letter and write it together."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["When the missing letter is in the middle, children often write the first sound instead. Stretch the word (\"c-a-a-a-t\") so the middle sound is easier to hear. Vowels are the hardest; it helps to know the ", { href: "/phonics/short-vowels", text: "short vowel sounds" }, " first. If your child is stuck, offer two letters to choose from instead of giving the answer."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Move on to writing whole short words with the ", { href: "/worksheets/cvc-words", text: "CVC word worksheets" }, " and the ", { href: "/phonics/word-families", text: "word families" }, " lesson."]],
    },
  ],
  "letter-review": [
    {
      id: "what",
      heading: "What a letter review sheet is for",
      paragraphs: [
        ["A review sheet puts everything about one letter on a single page: tracing, recognition, beginning sounds and writing. Use it after a week of work on a letter to see what your child really knows, and what needs another look before moving on."],
        ["It suits children from 4 to 6, at any point in the alphabet. You don't have to follow A to Z: many families start with the letters in the child's name."],
      ],
    },
    {
      id: "routine",
      heading: "How to use it",
      list: [
        ["Let your child do the whole page with as little help as possible."],
        ["Look at each part afterwards: was the letter traced from the right starting point? Were all matching letters found? Were the right pictures circled?"],
        ["Note which part was hard and go back to that type of sheet for a day or two."],
        ["Keep the review sheets in a folder; comparing them later shows real progress."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Treating the review as a test can make a child anxious. Present it as a \"show me what you know\" page, praise what went well, and never review a letter on the day you first taught it."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["If the review went well, pick the next letter on the ", { href: "/alphabet", text: "alphabet page" }, ". If it didn't, go back to the matching sheet type: ", { href: "/worksheets/tracing", text: "tracing" }, ", ", { href: "/worksheets/alphabet", text: "recognition" }, " or ", { href: "/worksheets/beginning-sounds", text: "beginning sounds" }, "."]],
    },
  ],
  numbers: [
    {
      id: "what",
      heading: "Learning to write numbers 0 to 9",
      paragraphs: [
        ["These sheets give each number from 0 to 9 its own page to trace and write. Writing a number is a separate skill from counting: a child may count to 20 out loud and still not know which way a 3 or a 5 faces. Tracing teaches the right movement for each digit."],
        ["Most children start writing numbers around 4 or 5, at the same time as their first letters. Learn the numbers in order of difficulty rather than 0 to 9: 1, 0, 7 and 4 are easier; 2, 3, 5 and 8 are harder."],
      ],
    },
    {
      id: "routine",
      heading: "A 10-minute number session",
      list: [
        ["Count real objects first: five spoons, five buttons."],
        ["Trace the number while saying its name and the steps (\"5: down, around, hat on top\")."],
        ["Write it alone, then draw that many circles next to it."],
        ["Look for the number at home: on a clock, a door, a remote control."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Mirror-written numbers (2, 3, 7 and 9 facing the wrong way) are very common until about 6. Point gently to the model instead of correcting every one. Also check that your child connects the digit to a quantity, not only to a shape."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Our ", { href: "/numbers", text: "numbers page" }, " has counting games, and some schools also teach ", { href: "/worksheets/numbers-cursive", text: "cursive numbers" }, ". The story ", { href: "/stories/boos-ten-cherries", text: "Boo's Ten Cherries" }, " is a fun way to practice counting to ten."]],
    },
  ],
  "numbers-cursive": [
    {
      id: "what",
      heading: "What cursive numbers are",
      paragraphs: [
        ["Cursive numbers are digits written with rounded, flowing strokes, the way they are taught in schools that use cursive handwriting. The 1 may have a small lead-in stroke, the 4 is often open at the top, and the 7 may be crossed. These sheets give each number from 0 to 9 a page to trace in that style."],
        ["They are for children around 6 to 8 who already write numbers in print and whose school uses cursive. If your child's class writes numbers in print, stay with the ", { href: "/worksheets/numbers", text: "standard number tracing sheets" }, "."],
      ],
    },
    {
      id: "routine",
      heading: "How to practice",
      list: [
        ["Compare the cursive number with the print number your child already knows."],
        ["Trace slowly, without lifting the pencil where the model does not lift."],
        ["Write a row alone, then write a short sum or a date with the new style."],
        ["Practice a few numbers a day, not all ten at once."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["The most common problem is a 1 and a 7 that look alike: keep the lead-in of the 1 short and the top of the 7 clearly flat. Mixing print and cursive styles in the same number is normal at first."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Continue with the ", { href: "/worksheets/letter-cursive", text: "cursive letter worksheets" }, " so letters and numbers match in style."]],
    },
  ],
  shapes: [
    {
      id: "what",
      heading: "Why trace shapes before letters",
      paragraphs: [
        ["Every letter is made of a few simple movements: straight lines, slanted lines, curves and circles. Tracing shapes practices those movements without the pressure of \"getting the letter right\". These sheets cover ten shapes, from the circle and square to the hexagon and star, each with its name."],
        ["Shape tracing suits children from about 3. It is also a way to learn the shape names, which children meet again in early math."],
      ],
    },
    {
      id: "routine",
      heading: "How to use the sheets",
      list: [
        ["Find the shape around you first: a round plate, a square window, a triangle on a road sign."],
        ["Trace it with a finger, counting the corners and sides out loud."],
        ["Trace it with a crayon, starting at the dot and going in one direction."],
        ["Draw the shape alone, then turn it into a picture: a circle becomes a sun."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Children often draw a square as a circle with corners, which is normal at 3. Triangles and diamonds are the hardest because of the slanted lines; leave them for last. Praise the effort, not the straightness of the lines."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["When straight and round strokes are steady, start the ", { href: "/worksheets/tracing", text: "letter tracing worksheets" }, ": many letters reuse the same movements (O is a circle, L is two straight lines)."]],
    },
  ],
  colors: [
    {
      id: "what",
      heading: "Learning colors with worksheets",
      paragraphs: [
        ["These sheets cover ten colors, one per page. Each page links a color to things that usually have it and gives a picture to color, with the color's name to read. Children learn color names by talking about them in everyday life; a worksheet gives a calm moment to practice."],
        ["Most children know some colors by 3 and the basic ones by 4. The color words themselves are also some of the first words children learn to read."],
      ],
    },
    {
      id: "routine",
      heading: "How to use the sheets",
      list: [
        ["Before coloring, find three things in the room with that color."],
        ["Color the picture together, saying the color name often."],
        ["Point to the written color word and read it together."],
        ["Play \"I spy something red\" later in the day."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Mixing up close colors (blue and purple, orange and red) is normal. Teach very different colors first, like red, yellow and blue, before the close ones. If your child consistently confuses red and green, mention it to your doctor: color vision differences are common and easy to check."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Colors come up often in our ", { href: "/stories", text: "stories" }, ": the red balloon, the blue sky, the green paint. Ask your child to name them as you read. For more coloring with letters, see the ", { href: "/worksheets/coloring", text: "letter coloring pages" }, "."]],
    },
  ],
  "sight-words": [
    {
      id: "what",
      heading: "What sight words are",
      paragraphs: [
        ["Sight words are very common words, like the, is, and and you, that appear on almost every page of an early reader. Some can't be sounded out easily (the, was), and all of them are so frequent that reading them instantly frees a child's attention for the rest of the sentence. These sheets give ten of the most common words their own page."],
        ["Sight words usually start in kindergarten, around 5, once a child knows most letter sounds."],
      ],
    },
    {
      id: "routine",
      heading: "A 5-minute sight word routine",
      list: [
        ["Learn two or three words a week, not the whole list."],
        ["Read the word, spell it out loud, trace it, then write it."],
        ["Find it in a real book: children are often surprised how often \"the\" appears."],
        ["Write it on a sticky note and put it somewhere your child will see it every day."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Children often confuse short words that look alike (was and saw, on and no). Put them in short sentences rather than drilling them alone. And don't teach every word by memory: \"it\", \"in\" and \"and\" can be sounded out, which is good practice too."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["The ", { href: "/kindergarten/sight-words", text: "kindergarten sight words guide" }, " has more ideas, and our level 2 and 3 ", { href: "/stories", text: "stories" }, " use these words in context."]],
    },
  ],
  "cvc-words": [
    {
      id: "what",
      heading: "What CVC words are",
      paragraphs: [
        ["CVC means consonant-vowel-consonant: three-letter words such as cat, dog and sun. They are the first words most children can read by themselves, because every letter makes its most common sound. These sheets give ten CVC words their own page, with a picture, the word to read and the word to write."],
        ["Children are usually ready between 5 and 6, once they know the sounds of most letters, especially the short vowels."],
      ],
    },
    {
      id: "routine",
      heading: "How to read a CVC word together",
      list: [
        ["Point under each letter and say its sound: /c/ /a/ /t/."],
        ["Say the sounds again, faster, until they join into the word."],
        ["Look at the picture to check: does the word match it?"],
        ["Write the word, saying each sound as you write its letter."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      paragraphs: [["Many children say the sounds correctly but can't join them. Try \"stretchy\" reading: hold each sound until the next one (\"sssuuunnn\"). Guessing from the picture is also common; cover it until the word is read. Finally, keep to one vowel at a time at first: a page of mixed vowels is much harder than a page of -at and -an words."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["Practice the same skill with the ", { href: "/phonics/cvc-words", text: "CVC words lesson" }, " and ", { href: "/phonics/blending", text: "blending" }, ", then change one letter at a time with ", { href: "/phonics/word-families", text: "word families" }, " (cat, hat, mat)."]],
    },
  ],
  // English only (ASL, lib/sign-language.ts). Nothing here asks a child to speak.
  "sign-language": [
    {
      id: "what",
      heading: "What the ASL worksheets practice",
      paragraphs: [
        ["Fingerspelling is spelling with one hand, a handshape for each letter of the alphabet. For a young child, each handshape is one more way to meet a letter, next to its printed shape and a picture, and none of it depends on hearing or speaking. That makes these sheets a good fit for Deaf & Hard of Hearing children, non-speaking children, and any child who learns best by looking and doing."],
        ["Most children enjoy copying handshapes from about 3, and small hands get steadier between 4 and 6. Go at your child's pace: a shape that isn't perfect yet is fine."],
      ],
    },
    {
      id: "routine",
      heading: "How to use them",
      list: [
        [{ strong: "Start with the chart." }, " Keep it where your child can see it, and point to letters as they come up: on a cereal box, in a name, on a sign."],
        [{ strong: "One letter sheet a day is plenty." }, " Make the sign together first, side by side, then trace the letter and the word. The last row asks your child to make the sign and color a star."],
        [{ strong: "Color the sign" }, " on a calm day or as a reward. While they color, ask your child to show you the handshape now and then."],
        [{ strong: "Matching pages come last" }, ", once five letters feel familiar. If a line goes to the wrong letter, make both signs and look at what is different: which fingers are up, where the thumb goes."],
      ],
    },
    {
      id: "mistakes",
      heading: "Common mix-ups",
      paragraphs: [["The fist letters A, S, M, N and T look alike: the difference is where the thumb goes. U and V differ only by the gap between two fingers, and K and P are the same shape pointing up or down. Show the two letters side by side rather than correcting from memory. Children who sign with their left hand see the pictures mirrored, and that's correct."]],
    },
    {
      id: "next",
      heading: "What comes next",
      paragraphs: [["See every handshape up close on the ", { href: "/sign-language", text: "ASL alphabet A–Z" }, " page, then spell your child's name together once a day. To learn ASL as a language, look for Deaf ASL teachers and family sign classes near you: these sheets are practice for letters, not a whole course."]],
    },
  ],
};
