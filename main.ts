import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const moduleDir = path.dirname(fileURLToPath(import.meta.url));
void moduleDir;

const entry = `2 A.M. chilli-crisp peanut noodles
Serves 1, 8 minutes, one pan and your eating bowl.

Pantry: 90 g dried noodles; 2 tbsp peanut butter; 1 tbsp soy sauce; 1 tsp black vinegar or lime; 1 tsp sugar; 1-2 tsp chilli crisp; 1 grated garlic clove; 2 tbsp frozen peas; 1 egg (optional).

1. In the bowl, whisk peanut butter, soy, vinegar, sugar, garlic, half the chilli crisp. Ratio 2:1:1 peanut butter : soy : hot noodle water.
2. Boil noodles in 750 ml water. Add peas for the last 60 seconds.
3. Before draining, save 120 ml starchy water: it is the sauce glue.
4. Whisk in 60 ml of that water, a splash at a time, until sauce ribbons off spoon, not pools.
5. Add noodles and peas; toss 30 seconds until glossy.
6. Fry egg (if using) in empty pan 90 seconds, yolk runny. Top with egg and remaining chilli crisp.

Pro tip: too thick, loosen with noodle water 1 tsp at a time. Too salty, a pinch more sugar fixes it faster than more water.`;

if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty or whitespace only.");
}
if (entry.length < 600 || entry.length > 950) {
  throw new Error(`Entry must be 600-950 characters; got ${entry.length}.`);
}
if (entry.split("\n").length < 6) {
  throw new Error("Entry must have at least 6 lines.");
}
for (const marker of ["Pro tip", "2:1:1"]) {
  if (!entry.includes(marker)) {
    throw new Error(`Entry is missing required marker: ${marker}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
