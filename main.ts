// Runner for the doomsday entry in this folder (Node 22, standard
// library only — no third-party packages involved).
//
// All it does is find `entry.txt` sitting alongside this file, read the
// bytes straight off disk, and push them to standard output exactly as
// they are — no decoding, no trimming, no extra newline at the end.

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor the lookup to this module's own location so the program works
// no matter which directory it happens to be launched from.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

try {
  const data = await readFile(entryPath);
  // Writing the Buffer directly keeps the output byte-for-byte identical
  // to what is stored in the file.
  process.stdout.write(data);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`Could not read entry.txt beside main.ts: ${reason}`);
  process.exit(1);
}
