// Sauvage at Home: One DIY Recipe — make.fun bounty entry.
// Writes one short DIY perfume recipe (918 chars, verified locally) to /output/entry.txt.
// The recipe is an original inspired-by formula, not the commercial one.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SAUVAGE AT HOME — inspired-by Eau de Parfum, 100 mL at ~20% concentrate.

TOP: Calabrian bergamot essential oil, 7.0 mL.
HEART: Sichuan pepper CO2 extract, 2.0 mL; lavender essential oil, 5.0 mL; star anise essential oil, 1.5 mL.
BASE: ambroxan, 1.0 g; vanilla absolute, 2.0 g.
Perfumer's alcohol to 100 mL (about 80 mL).

METHOD: 1) Dissolve ambroxan and vanilla absolute in the alcohol; stir until clear. 2) Add lavender, star anise, then Sichuan pepper; stir gently. 3) Add bergamot last. 4) Top up with alcohol to 100 mL. 5) Macerate 4 weeks in a dark, cool place; shake daily. 6) Chill 48 h, filter, rest 48 h, bottle in amber glass.

SAFETY: Patch-test diluted on the inner arm, wait 24 h. Alcohol is flammable: no open flame or heat, mix with ventilation. Bergamot can sensitise skin in sun — do not spray before sunbathing. Keep away from children, heat and sunlight; label with the date. Use within 12 months.`;

function main(): void {
  const text: string = RECIPE.trim();
  // Gate: UTF-8 text, 1-1000 characters, not only whitespace.
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} is outside the 1-1000 character gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Read back and confirm what was written is exactly the entry.
  const back: string = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("read-back mismatch: entry.txt does not match the recipe");
  }
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
