import { mkdirSync as mkOut, writeFileSync as putEntry } from "node:fs";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const weekPlan = "$12 squeegee+bucket, $3 soap, $10 bus fares. Day 1: walk a retail strip washing shop windows $15 cash, 10 min (~4/hour); pitch 20, land 6 = $90/day. If first 3 refuse, $10 opener. Fresh street daily; 6/day x 7 = $630 gross, finish ~$550.";
mkOut(targetDir, { recursive: true });
putEntry(`${targetDir}/entry.txt`, weekPlan + "\n");
