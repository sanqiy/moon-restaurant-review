import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 240;

const TEXT =
  "Come for the view, not the food: the regolith risotto crunched like gravel and the waiter floated off mid-order, but dinner under Earthrise is unforgettable — worth every cent of the $4,000 bill, so book the window seat.";

function validate(text: string): void {
  if (text.length > LIMIT) {
    throw new Error(`Entry is ${text.length} characters, over the ${LIMIT} limit.`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("Entry must be a single line with no leading or trailing whitespace.");
  }
  if ((text.match(/\./g) ?? []).length !== 1) {
    throw new Error("Entry must be exactly one sentence.");
  }
}

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
validate(TEXT);
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, TEXT + "\n");
