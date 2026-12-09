// Four Words, One Room: The Line You Said Out Loud — one-line entry.
// The program writes the sentence (one context sentence + the line of
// direct speech) to /output/entry.txt and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'Job interview, panel of five, my dream job. "So, uh, my biggest weakness? Honestly? Interviews."';

// The gate only accepts 1-140 characters: fail loudly here instead of
// shipping an entry the judge can never see.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
