// Stuck to the bathroom mirror, at eye level, where it will be
// found before the kettle boils.
//
// The notes worth keeping are never grand. They notice one small
// thing only someone who shares the sink would notice, they have
// already done a kindness (coffee on), and they quietly close
// yesterday's tiny household drama. Warmth first, joke inside it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINES_OF_THE_NOTE: readonly string[] = [
  "Morning!",
  "Your hair's doing that swirl thing again (still cute),",
  "coffee's on,",
  "and the dog has forgiven you for last night's tail incident.",
];

function assemble(parts: readonly string[]): string {
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

function main(): void {
  const note = assemble(LINES_OF_THE_NOTE);
  // Gate guard: one line, 1 to 140 characters, readable at a glance
  // through a foggy mirror.
  if (note.includes("\n") || note.length < 1 || note.length > 140) {
    throw new Error(`note out of bounds: ${note.length} chars`);
  }
  const destination = "/output/entry.txt";
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, note + "\n", "utf8");
  console.log(note);
}

main();
