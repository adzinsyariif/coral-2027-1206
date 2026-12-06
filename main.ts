import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "In 2027, Bitcoin clears $500,000 — not bought by humans, but held by AI agents as the one money no human can freeze.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
