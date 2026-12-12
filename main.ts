// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping.
// A small deterministic program: it writes one funny excuse,
// in the router's own voice, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const DRAFTS: string[] = [
  "Sorry — the moment your neighbour's microwave lit up, I panicked and dropped you mid-sentence to hide behind the fridge with the other frightened routers.",
  "I did not drop you, I just needed a minute: forty-two devices, one exhausted blinking light, and your neighbour's microwave screaming my name since breakfast — I am only one small box.",
  "My blinking light has been begging for a break since Tuesday, so when your neighbour's microwave fired up I took it as a sign, fainted mid-download, and woke up in the hallway.",
  "Look, I held forty-three devices, a 4K stream, and your neighbour's microwave war all at once — then my little light blinked twice, sighed loudly, and I simply gave up.",
  "I was mid-sentence when your neighbour's microwave shouted, my signal tripped over the cat asleep on the warm router, and I face-planted straight into the wall socket.",
  "Forty devices, one microwave, zero mercy, and a blinking light that has begged for a day off: I blinked twice, whispered 'not today', and dropped you the very second your boss said your name.",
  "Your neighbour's microwave and I have history — every time it hums I panic, my light goes solid red, and I drop you like a hot potato right in the middle of your Zoom.",
  "I dropped you because the microwave next door started humming my name, my light blinked SOS, and honestly I have been running on fumes since 2019 and nobody ever says thank you.",
  "Sorry, love — forty-two devices were hanging off me, the microwave next door started its war drum, and my little blinking light just filed for retirement, effective immediately.",
  "I never meant to drop you mid-sentence — the neighbour's microwave roared, my signal wobbled, and my blinking light blinked out like a tired eyelid at 3 a.m.",
  "Blame the microwave next door: it screamed, my light went red, and I dropped you at the exact second your boss asked if you were still there — I was not.",
  "My light has blinked forty thousand times today and the microwave next door won't stop humming, so I dropped you, poured myself a coffee, and took five; the coffee was imaginary, the break was real.",
];

const CHOSEN = 5;

const line = DRAFTS[CHOSEN];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
