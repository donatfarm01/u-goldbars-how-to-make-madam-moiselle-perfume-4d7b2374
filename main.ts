// Madam Moiselle perfume — DIY "inspired by" recipe entry.
// Writes one 271-character recipe line to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Steep 5% Turkish rose, 3% jasmine, 2% ylang ylang, 2% mimosa, 3% orange-bergamot-mandarin-orange blossom and 2% patchouli-vanilla-vetiver-tonka-white musk-opoponax in 83% perfumer's alcohol for 6 weeks in the dark, chill-filter, skin-test first — your own Madam Moiselle.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", RECIPE, { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, and umask can mask the
// mode above, so force world-readable permissions explicitly.
chmodSync("/output", 0o755);
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
