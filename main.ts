// Viral AI One-Line Jokes — a make.fun entry.
// The joke: the AI asked to joke about AI admits it is still
// learning humour — the first honest thing a chatbot ever said.
// A tiny program that writes the joke to
// $MAKEFUN_OUTPUT_DIR/entry.txt for the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I asked an AI to tell me a joke about AI, and it said, 'I'm still learning humour' — the first honest thing a chatbot has ever told anyone.";
const MAX_CHARS = 280;

const text = LINE.trim();
if (text.length < 1 || text.length > MAX_CHARS || text.includes("\n")) {
  throw new Error(`entry must be one line of 1-${MAX_CHARS} characters, got ${text.length}`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} characters)`);
