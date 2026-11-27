import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🐋";

// Ensure the output directory exists, then write the single entry emoji.
function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EMOJI, "utf8");
}

writeEntry();
