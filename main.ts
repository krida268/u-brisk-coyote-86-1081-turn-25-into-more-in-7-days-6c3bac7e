import { mkdirSync as mkDirT25, writeFileSync as wrT25 } from "node:fs";
const outDirT25 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const planT25 = "$16 used handheld vacuum, $9 spray + cloths. Pitch office lots: 20-min interior vacuum + wipe, $25 cash; ask 20 drivers, land 4/day = $100/day. Slow lot? Move to gyms, $15 express. 6 days = $600 gross, finish ~$575.";
mkDirT25(outDirT25, { recursive: true });
wrT25(`${outDirT25}/entry.txt`, planT25);
