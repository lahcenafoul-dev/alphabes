// "How to teach the letter X" on the English letter pages (content-quality
// branch, 2026-12-09): for each letter, how to say its sound (what the mouth
// does, so a parent can model it) and one short activity to do at home with
// things most families have. The writing steps, look-alike tips and extra
// sound words come from lib/letter-writing.ts, so the letter page and the
// worksheet pages say the same thing.
//
// Pure data with no imports.

export type LetterTeachingEn = {
  /** How to say the sound: mouth, tongue, voice. */
  say: string;
  /** One activity to do at home, built on the letter's words. */
  play: string;
};

export const LETTER_TEACHING_EN: Record<string, LetterTeachingEn> = {
  a: {
    say: "Open your mouth wide and let your jaw drop, as if the doctor asked you to show your tongue: /a/, as in apple. Keep it short. The long A of cake and its name \"ay\" come later.",
    play: "Cut an apple in half and let your child find the letter a's round shape in it. Then go on an \"a-a-ant\" hunt: everything you spot that starts with /a/ gets a pretend ant on it.",
  },
  b: {
    say: "Press your lips together, then pop them open with your voice on: /b/. Keep it short and crisp, \"b\", not \"buh\", so it blends easily later (b-a-t).",
    play: "Bounce a ball and say /b/ on every bounce. Then sort a few toys into a basket: only the ones that start with /b/ (ball, bear, banana, book) may go in.",
  },
  c: {
    say: "Lift the back of your tongue against the roof of your mouth and let a quick puff of air out, no voice: /k/, as in cat. Hold a hand in front of your mouth to feel the puff.",
    play: "Make a \"C\" with one hand, like holding a cup, and look for things in the kitchen that start with /k/: cup, cookie, carrot, can. Each one can sit in the curve of the C you drew on paper.",
  },
  d: {
    say: "Put the tip of your tongue just behind your top teeth and tap it down with your voice on: /d/. It is the voiced partner of t, so let your child feel the hum in their throat.",
    play: "Play a drum on an upturned pot: one beat for each /d/ word you say together (dog, duck, door, dad). Then knock on a door three times and whisper \"d, d, d\".",
  },
  e: {
    say: "Open your mouth a little and pull your lips into a small smile: /e/, as in egg. It sits between the a of apple and the i of igloo, which is why children mix them up; say all three in a row and listen.",
    play: "Hide a plastic egg (or a folded paper one) with a small e drawn inside. Each time your child finds it, they say a word that starts with /e/: egg, elephant, elbow.",
  },
  f: {
    say: "Rest your top teeth on your bottom lip and blow gently, no voice: /fff/. It can be held, so stretch it out like a slow balloon losing air.",
    play: "Cut out paper fish and write f on half of them. Your child \"fishes\" with a spoon: an f fish means saying a word with /f/ (fish, frog, fire, flower), a blank one means trying again.",
  },
  g: {
    say: "Lift the back of your tongue as for /k/, but turn your voice on: /g/, as in goat. The soft g of giraffe is a different sound; teach the hard one first.",
    play: "Gallop around the room like a goat and say /g/ at every step. Then fill a bag with a few \"gifts\" and let your child guess what is inside each one: only /g/ objects go in.",
  },
  h: {
    say: "Just breathe out, with your mouth open, as if fogging up a mirror: /h/. There is no voice in it, and it is very short; say it right into the next sound, as in hat.",
    play: "Fog up a window or a mirror with your breath and draw an h in the mist. Then hop around the house to \"h-h-hello\" every /h/ thing you find: hat, hand, hair.",
  },
  i: {
    say: "Barely open your mouth and keep your lips relaxed in a tiny smile: /i/, as in igloo. The long I of ice says the letter's name; that one comes later.",
    play: "Build an igloo from sugar cubes, pillows or blocks, and put inside only things whose names start with /i/ (insect, ink, igloo picture). Write a small i on a card for the door, dot and all.",
  },
  j: {
    say: "Push your lips forward a little, lift your tongue and let the sound burst out with your voice on: /j/, as in jar. It is a short sound, like the start of \"jump\".",
    play: "Jump on the spot for each /j/ word: jar, juice, jacket, jelly. Then pour a little juice and draw a j with a finger in the drops on the table, hook and dot included.",
  },
  k: {
    say: "The back of the tongue touches the roof of the mouth and lets out a puff, no voice: /k/, the same sound as the c in cat. Children often ask why two letters make one sound; tell them both are right.",
    play: "Fly a paper kite (a folded sheet on a string will do) and shout a /k/ word each time it rises: kite, king, key, kangaroo. Then make a crown from paper, put a k on it, and crown the king.",
  },
  l: {
    say: "Put the tip of your tongue behind your top teeth and let your voice flow around it: /lll/. You can hold it, so sing it like a little song: la, la, la.",
    play: "Collect leaves on a walk and lay them out in a long line, like the letter l. Count them, then name /l/ things around you: lamp, lemon, lion, leg.",
  },
  m: {
    say: "Close your lips and hum: /mmm/. Your child can put a hand on their nose or lips to feel the buzz. It is often the first sound babies make, as in mama.",
    play: "Have a \"mmm\" snack: say mmm before each bite and name foods that start with /m/ (milk, mango, muffin, melon). Then draw the two humps of m and turn them into two little mountains.",
  },
  n: {
    say: "Put the tip of your tongue behind your top teeth and hum through your nose: /nnn/. Pinch your nose gently and the sound stops; that is how your child knows it comes out through the nose.",
    play: "Build a nest from a scarf or a towel and put \"eggs\" in it, one for each /n/ word you find: nose, nut, net, nine. Then say no, no, no and shake your head at a word that doesn't start with /n/.",
  },
  o: {
    say: "Open your mouth wide and round it a little, like saying \"ah\" with round lips: /o/, as in octopus. The o of orange and the owl are close; the long O of \"go\" says its name and comes later.",
    play: "Make round o's with play dough, cereal rings or the tops of cups. Then draw an octopus and count its eight legs out loud, starting each count with a big round /o/.",
  },
  p: {
    say: "Press your lips together and let a puff of air pop out, no voice: /p/. Hold a tissue in front of your mouth: on /p/ it moves, on /b/ it barely does.",
    play: "Pop bubbles or bubble wrap and say /p/ with each pop. Then make a pretend pizza on paper and put only /p/ toppings on it: peppers, pineapple, peas, pickles.",
  },
  q: {
    say: "Q nearly always comes with u, and together they say /kw/: start with /k/, then round your lips straight into /w/, as in queen. Teach \"qu\" as one sound rather than the letter alone.",
    play: "Play queen (or king) for a minute: the queen asks a quick question and the others answer. Write q and u on two cards that always hold hands, then add a third card to make \"quack\".",
  },
  r: {
    say: "Round your lips a little and pull your tongue back without touching anything: /rrr/. It can be held, like a car's engine or a soft growl. Some children say /w/ for /r/ until 5 or 6, and that is normal.",
    play: "Race toy cars on a road drawn on paper and say /rrr/ as they go. Then draw a rainbow and say a /r/ word for each stripe: red, rain, rabbit, rocket, ring.",
  },
  s: {
    say: "Put your teeth close together, smile, and let the air hiss out between them: /sss/. No voice. It can be held for a long time, like a snake.",
    play: "Draw a long snake in the shape of an S and slide a toy along it while hissing. Then sort socks: each sock gets a /s/ word before it finds its pair (sun, sand, seal, soup).",
  },
  t: {
    say: "Tap the tip of your tongue just behind your top teeth and let a little puff out, no voice: /t/. It is quick, like a clock ticking: t, t, t.",
    play: "Tick-tock like a clock with your arms and say a /t/ word on each tick: tiger, tree, train, toe. Then build a tower of blocks and put a t on top: its cross is the top of the tower.",
  },
  u: {
    say: "Relax your mouth and let a short sound out from your throat, like when you lift something heavy: /u/, as in up. The u of unicorn says the letter's name, which is a different sound.",
    play: "Open an umbrella indoors (or draw one) and hide under it: everything that comes under the umbrella must start with /u/, like up, under and umbrella itself. Then turn the umbrella upside down: it looks like a u.",
  },
  v: {
    say: "Rest your top teeth on your bottom lip, like for f, but turn your voice on: /vvv/. Your child can feel their lip tickle. Some children say f or b for v at first.",
    play: "Make a v with two fingers and \"drive\" a toy van between them. Then grow a vegetable garden on paper: draw a big V and fill it with vegetables, saying /v/ for each one.",
  },
  w: {
    say: "Round your lips as if to blow out a candle, then open them into the next sound: /w/, as in wolf. It is short and can't be held.",
    play: "Wave your hand and say /w/ every time someone waves back. Then play water and wind: blow on a cup of water to make waves while you name /w/ words (whale, watch, worm, wet).",
  },
  x: {
    say: "X usually sounds like /ks/: a quick k and a quick s together, as at the end of fox and box. Very few words start with x, and those (x-ray, xylophone) sound different, so teach x at the end of words.",
    play: "Hide a toy in a box and draw a treasure map: X marks the spot. When your child finds it, say \"box, fox, six\" together and listen for the /ks/ at the end.",
  },
  y: {
    say: "Lift the middle of your tongue high, almost touching the roof of the mouth, and slide into the next sound: /y/, as in yes and yo-yo. At the end of words like happy or my, y sounds like a vowel; teach that later.",
    play: "Play \"Yes or no?\" with a yo-yo: your child nods and says \"yes\" when a word starts with /y/ (yak, yogurt, yellow, yarn) and shakes their head for the others.",
  },
  z: {
    say: "Put your teeth close together like for s, but turn your voice on: /zzz/. It buzzes like a bee, and your child can feel it on a finger held against their throat.",
    play: "Zigzag across the room like a bee, buzzing /zzz/. Then zip and unzip a jacket slowly and say a /z/ word each time the zipper moves: zebra, zoo, zero, zigzag.",
  },
};
