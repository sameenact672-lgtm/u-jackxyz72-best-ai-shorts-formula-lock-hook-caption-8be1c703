import { mkdirSync, writeFileSync } from "node:fs";

const shortsFormula =
  "0–2s: impossible result; 2–20s: visible struggle; 20–45s: one clean method; final 3s: repeat the hook as the caption they screenshot";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${shortsFormula}\n`, "utf8");
console.log(shortsFormula);
