// SPDX-License-Identifier: MIT
// Friday 5 PM Hotfix: writes the sharpest one-line commit message for a
// Friday 5 PM production hotfix to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic, no network, no I/O
// beyond the single output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "fix: Friday 5 PM deploy broke checkout; reverted";

function validate(text: string): void {
  if (text.length < 1 || text.length > 100) {
    throw new Error(`entry must be 1-100 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
