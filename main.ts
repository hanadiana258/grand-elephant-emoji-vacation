import { mkdirSync, writeFileSync } from "node:fs";

// Create the required output directory and write exactly one whale emoji.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "🐋", "utf8");
