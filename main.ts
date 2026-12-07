// Writes exactly one line for the make.fun bounty into entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

function buildEntry(): string {
  const line = `In Raja Ampat you snorkel over reefs so bright the fish look photoshopped, then eat grilled fish on a beach with no footprints but yours — the flight is long, the water is worth every hour.`;
  return line;
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, buildEntry(), "utf8");
