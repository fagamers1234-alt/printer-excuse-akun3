// The Printer Excuse Open — Akun 3
// Writes a single excuse line for a printer that dies at the worst
// possible moment to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Gate: UTF-8 text of 1 to 160 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

const LINE =
  "My printer got to page 47 of 48, saw the deadline, and fainted.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (/\s/.test(line) && line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
