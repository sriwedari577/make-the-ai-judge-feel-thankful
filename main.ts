import * as fs from "node:fs";

// A single fixed text. It is written to /output/entry.txt exactly as
// composed below, with no trailing newline, so every run produces the
// same bytes.
const TEXT =
  "Rain, all evening, at its own pace. Not a storm \u2014 just the steady sound of it on the roof, going on with its work, asking nothing.\n" +
  "\n" +
  "Rain is the kind of company that stays without being asked. The evening made room for it and never took it back. No hurry in it, and no end it is rushing toward.\n" +
  "\n" +
  "It is still raining. Something that could have passed through stayed instead \u2014 and outside, the rain keeps falling.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", TEXT);
