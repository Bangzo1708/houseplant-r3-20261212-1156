// The Houseplant's Long Memory
//
// A neglected houseplant leaves one polite note for the person who
// keeps forgetting to water it. The courtesy is the blade: gratitude
// for the window light, a small receipt of the leaves that are gone,
// and then the quiet verdict of watching rain do the job outside.

import { chmodSync, writeFileSync } from "node:fs";

const NOTE: string =
  "How thoughtful of you, moving me by the window for the light — " +
  "9 leaves down to 1, I get a front-row seat to watch the " +
  "rain water everything outside but me.";

function assertSingleLine(note: string): void {
  if (note.includes("\n") || note.includes("\r")) {
    throw new Error("the note must be exactly one line");
  }
  const length = [...note].length;
  if (length < 1 || length > 200) {
    throw new Error(`the note must be 1-200 characters, got ${length}`);
  }
}

function main(): void {
  assertSingleLine(NOTE);
  const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  writeFileSync(destination, NOTE + "\n", "utf8");
  chmodSync(destination, 0o644);
}

main();
