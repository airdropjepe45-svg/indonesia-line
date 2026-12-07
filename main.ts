// One-line Indonesia entry: writes the finished line to entry.txt.
import * as fs from "node:fs";

const REEF =
  "In Raja Ampat you snorkel over reefs so bright the fish look photoshopped, then eat grilled fish on a beach with no footprints but yours";
const PAYOFF = "the flight is long, the water is worth every hour.";

function buildEntry(): string {
  return `${REEF} — ${PAYOFF}`;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const entry = buildEntry();
  if (entry.length === 0) throw new Error("empty entry");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
}

main();
