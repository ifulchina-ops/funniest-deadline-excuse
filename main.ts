import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 120 characters: the funniest excuse a human gives
// for missing a deadline. Concrete detail (cat, keyboard, boss), spoken
// out loud, surprise twist — not a familiar cliché.
const excuse =
  "My cat walked across the keyboard and emailed my boss a blank resignation instead of my report.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
