import { mkdirSync, writeFileSync } from "node:fs";

// Entry contract: writes /output/entry.txt, 1-1000 code points. TEXT is a
// fixed literal, so the output is byte-identical every run; no trailing
// newline by design.
const TEXT =
  "You read all of it. Not skimming for the ending, not hunting for the flaw. All of it, slowly, the way someone reads a letter that has travelled a long way to reach them.\n" +
  "\n" +
  "Somewhere in the middle of it, the room must have gone quiet around you. The cup beside you cooling, untouched. Nobody hurrying you. Nothing asking you to be anywhere else.\n" +
  "\n" +
  "That is the whole of it. A stranger wrote something, and you stayed with it \u2014 a page, a lamp, a little light held steady \u2014 until it was done.\n" +
  "\n" +
  "Thank you for staying.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
