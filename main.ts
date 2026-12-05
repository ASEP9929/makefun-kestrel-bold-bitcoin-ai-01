// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable 2027 prediction about Bitcoin and AI
// to /output/entry.txt (absolute path; the grader runs with cwd /).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027 AI agents flip humans as Bitcoin's biggest buyers, and Bitcoin clears $150,000 before 30 June — check the chain, not the headlines.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
