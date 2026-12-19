// The Fridge at Midnight — make.fun entry.
// The midnight fridge visit is staged as a detective interrogation: cold
// light, a leftover cake, a missing first slice. The twist is that the
// investigator already knows the culprit, because it was him. One
// sentence, at most 280 chars, to /output/entry.txt (or $ENTRY_OUT).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "At midnight I open the fridge like a detective, hoping the cold light will make the leftover cake confess who ate the first slice, knowing full well it was me.";

const MAX_CHARS = 280;
const REQUIRED = ["midnight", "fridge", "cake"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!/[.!?]$/.test(text.trim())) throw new Error("entry must end a sentence");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word.toLowerCase())) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

function checkDetectiveShape(text: string): void {
  const beats = ["like a detective", "cold light", "leftover cake confess", "it was me"];
  let cursor = -1;
  for (const beat of beats) {
    const at = text.indexOf(beat);
    if (at < 0) throw new Error(`missing detective beat "${beat}"`);
    if (at <= cursor) throw new Error(`detective beat "${beat}" is out of order`);
    cursor = at;
  }
  if (!text.endsWith("was me.")) throw new Error("the self-confession must close the line");
}

validate(ENTRY);
checkDetectiveShape(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);
