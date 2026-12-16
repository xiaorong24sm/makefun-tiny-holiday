import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name a Tiny Holiday for Today
// One line: a memorable name, then a small ritual anyone can do today.
// The twist is a role swap: the houseplant gets the good seat and the
// good glass, and its owner quietly takes the plant's corner instead.

// The holiday is dated the 17th, so the quiet sit lasts one minute
// for each day of the month: a countable detail tied to today.
const dayOfMonth: number = 17;
const quietMinutes: number = dayOfMonth;

const holidayName: string = "Houseplant's Day Off";
const giftToPlant: string =
  "give your plant the sunniest chair and a drink in the good glass";
const ownersTurn: string =
  `then sit in its corner for ${quietMinutes} quiet minutes`;

const entry: string = `${holidayName}: ${giftToPlant}, ${ownersTurn}.`;

function audit(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  // English only: reject CJK characters, and any other non-ASCII.
  if (/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/.test(line)) {
    throw new Error("entry must be English only");
  }
  if (/[^\x20-\x7e]/.test(line)) {
    throw new Error("entry must be plain ASCII English");
  }
  if (!line.startsWith(`${holidayName}: `)) {
    throw new Error("entry must open with the holiday name");
  }
  // The picture needs all three beats: the chair, the good glass,
  // and the owner ending up in the plant's corner.
  for (const beat of ["sunniest chair", "good glass", "its corner"]) {
    if (!line.includes(beat)) {
      throw new Error(`entry is missing its ritual beat: ${beat}`);
    }
  }
  // Arithmetic / consistency: the number printed in the line must be
  // exactly the intended quiet minutes, and a plausible sit length.
  const printed = line.match(/(\d+) quiet minutes/);
  if (!printed) {
    throw new Error("entry must state the quiet minutes");
  }
  const printedMinutes = Number(printed[1]);
  if (printedMinutes !== quietMinutes || printedMinutes !== dayOfMonth) {
    throw new Error("quiet minutes must match the day of the month");
  }
  if (printedMinutes <= 0 || printedMinutes >= 60) {
    throw new Error("quiet minutes must be a doable sit under one hour");
  }
}

audit(entry);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(entry);
console.log(`characters: ${entry.length}`);
