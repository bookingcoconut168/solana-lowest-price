import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SOL's 24-hour low: $57.40 — sellers break the $58.72 low heading into the Fed's Dec 9 decision.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
