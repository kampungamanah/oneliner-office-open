// The Office One-Liner Open — one original joke about office life.
// The program is deliberately tiny and deterministic: the same line,
// byte for byte, on every run, with no clock, network, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// HR anonymity is the setup; being thanked by name is the twist.
// The quoted compliment is what makes the betrayal sound polite.
const joke =
  "I filled in HR's anonymous survey honestly; they thanked me by name " +
  "in the team meeting for my 'very distinctive writing voice.'";

// Fail loudly rather than submit past the gate: the rules allow
// 1 to 280 characters of UTF-8 text, and this line sits near 128.
if (joke.length < 1 || joke.length > 280) {
  throw new Error(`joke is ${joke.length} characters, outside 1-280`);
}

// A one-liner must also stay one line: reject stray surrounding
// whitespace or an embedded newline before it reaches the grader,
// so the file holds exactly the joke plus its trailing newline.
if (joke !== joke.trim() || /[\r\n]/.test(joke)) {
  throw new Error("joke must be a single trimmed line");
}

// The grader reads /output/entry.txt. MAKEFUN_OUTPUT_DIR lets a local
// check redirect that folder without changing the submitted behaviour.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke + "\n", "utf8");
