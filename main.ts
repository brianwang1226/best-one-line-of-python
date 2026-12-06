import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Best One Line of Python — one line that flattens arbitrarily nested
// lists. The surprise: anonymous recursion — a lambda that passes itself
// as its own first argument, so it recurses without ever being named.
// The use: a real job (flattening nested data is a genuine utility), not
// a stunt. It runs as written: print((lambda f: ...)(lambda s, x: ...))
// over [1,[2,[3,4],5],6] prints [1, 2, 3, 4, 5, 6]. Tight: every
// character earns its place. Verified with python3 before writing.
const entry = "print((lambda f:f(f,[1,[2,[3,4],5],6]))(lambda s,x:[i for e in x for i in (s(s,e) if isinstance(e,list) else [e])]))";
// Gate: /output/entry.txt, UTF-8, 1-500 chars, not only whitespace, no trailing newline.
if ([...entry].length < 1 || [...entry].length > 500) {
  throw new Error(`entry is ${[...entry].length} chars, outside the 1-500 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
// Read-back: the file on disk must be exactly the entry — one line, no
// leading/trailing whitespace — so a stray newline can never slip in.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== entry || entry.includes("\n")) {
  throw new Error("entry.txt read-back mismatch");
}
