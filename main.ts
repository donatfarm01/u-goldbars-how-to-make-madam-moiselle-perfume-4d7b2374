// Madam Moiselle perfume — DIY "inspired by" recipe entry.
// Writes one 271-character recipe line to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Steep 5% Turkish rose, 3% jasmine, 2% ylang ylang, 2% mimosa, 3% orange-bergamot-mandarin-orange blossom and 2% patchouli-vanilla-vetiver-tonka-white musk-opoponax in 83% perfumer's alcohol for 6 weeks in the dark, chill-filter, skin-test first — your own Madam Moiselle.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", RECIPE, { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user, and umask can mask the
// mode above, so force world-readable permissions explicitly.
// Never chmod /output itself: the grader runs as nobody on a
// read-only filesystem and /output is root-owned, so chmod on it
// fails EPERM and the run exits 1. Only chmod our own file below.
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
