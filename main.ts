import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `An original inspired-by blend, not the commercial formula.
Make 10 ml of concentrate, using 10% dilutions in perfumer's alcohol for the absolutes and aroma chemicals; keep neat oils off skin.
Base first: ambroxan 2.5 ml, amberwood accord 1.8 ml, ethyl maltol (sugar-cane sweetness) 1.2 ml, fir balsam 0.8 ml, cedarwood 0.6 ml, oakmoss 0.3 ml.
Heart and top: jasmine absolute 0.7 ml, saffron tincture or Safraleine 0.5 ml, ambergris tincture 0.6 ml, perfumer's alcohol 1.0 ml.
Add in that order, swirling after each. Cap, label, and rest in the dark 2 weeks, shaking gently every few days; the saffron should melt into the amber.
Dilute: 1.5 ml concentrate plus 8.5 ml perfumer's alcohol makes a 15% spray. Macerate 3-4 more weeks, patch-test, then wear 1-2 sprays; it projects more than it seems. Store cool, dark and upright. Too sweet? Remake with 0.3 ml less ethyl maltol, 0.3 ml more cedarwood.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n");
