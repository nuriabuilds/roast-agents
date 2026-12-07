import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every AI agent demo ends with 'imagine when this scales' — because the demo itself never does.";

// The gate only accepts 1–160 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
