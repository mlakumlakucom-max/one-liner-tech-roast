// One-Line Tech Roast — make.fun entry
// Writes a single original roast line to /output/entry.txt (1-160 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The AI finally passed the Turing test — it now replies 'per my last email' and ignores you for three days.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
