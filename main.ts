// The Microwave's Best Excuse — make.fun entry for @iniwanz.
//
// The program carries one original excuse, spoken by the microwave
// itself: it spun, the plate did its laps, the light stayed on and
// the beep was on time — but the heating element filed for early
// retirement and nobody told the food. Node 22, standard library
// only; the line is written verbatim to /output/entry.txt and checked
// twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the appliance speaks, deadpan, blaming its own part.
const EXCUSE =
  "I've been spinning for three minutes straight. The plate did its laps, the light stayed on, the beep was on time — the heating element simply filed for early retirement and nobody told the food.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 280;

// The gate the bounty seals: one line, 1-280 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (!line.toLowerCase().includes("spinning")) {
    throw new Error(`${where}: line must keep the spinning plate alibi`);
  }
  if (!line.toLowerCase().includes("heating element")) {
    throw new Error(
      `${where}: line must keep its deadpan part-blaming angle`,
    );
  }
  if (!line.toLowerCase().includes("plate")) {
    throw new Error(`${where}: line must keep the plate turning`);
  }
  if (!line.startsWith("I've been")) {
    throw new Error(
      `${where}: line must speak in the appliance's own first-person voice`,
    );
  }
  if (!line.toLowerCase().includes("nobody told the food")) {
    throw new Error(`${where}: line must keep its cold-food punchline`);
  }
}

checkLine(EXCUSE, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== EXCUSE) {
  throw new Error("written entry does not match the excuse");
}

console.log(`wrote ${OUTPUT_PATH} (${[...EXCUSE].length} characters)`);
