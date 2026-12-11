// The Houseplant's Long Memory — entry program (Node 22, stdlib only).
//
// The line: the note a neglected houseplant leaves for the person who forgot
// to water it. Polite on the surface and cutting underneath — it thanks its
// owner for the drought, then lets one concrete detail (leaves drooping so
// gracefully the neighbours mistake it for a style choice) do the guilting,
// with no setup and no explanation of the joke. The gratitude is the weapon:
// "lovely drought" and "style choice" keep the note courteous while the
// drooping leaves carry the accusation, in the plant's own weary voice.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for the lovely drought; my leaves have learned to droop so gracefully that the neighbours think it is a style choice.";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
