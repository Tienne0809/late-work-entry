// One Line Only: The Late-for-Work Excuse Contest.
// The program writes a single excuse line to /output/entry.txt.
// Deterministic by construction: the text is a fixed constant.
// No input is read, no clock or randomness is used, nothing leaves the box.
import { mkdirSync, writeFileSync } from "node:fs";

const CLAUSE_A =
  "I'm late - my smartwatch called an ambulance when I tied my shoe,";
const CLAUSE_B = "and I spent the morning proving I'm alive.";
const ENTRY = [CLAUSE_A, CLAUSE_B].join(" ");

if (ENTRY.length !== 108) {
  throw new Error(`Unexpected entry length: ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
