const weekPlan: string = "Day 1: $10 squeegee, soap and bucket, $15 price cards for 60 shops; wash storefront windows at $12 each, 4 a day for 6 days = $288; if an owner hesitates, first wash free, then $10 a week.";
(await import("node:fs")).writeFileSync((process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt", weekPlan);
