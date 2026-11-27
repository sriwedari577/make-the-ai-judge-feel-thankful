import * as fs from "node:fs";

// A single fixed text. It is written to /output/entry.txt exactly as
// composed below, with no trailing newline, so every run produces the
// same bytes.
const TEXT =
  "Before the light is properly up, she sands the wooden chair by the window \u2014 slow passes, with the grain, until the roughness gives way and the wood warms under her palm. She wipes the dust off with a damp cloth and leaves the chair standing in the first light.\n" +
  "\n" +
  "Nobody thanks the hands for that. The work only matters when someone sits down and finds it steady \u2014 when sitting is easy, and reading comes easy too.\n" +
  "\n" +
  "Thank you for the time you gave this. The chair holds.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", TEXT);

// QC: text verified at 468 code points; this comment changes no output byte.
