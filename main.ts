// Tiny runner for this doomsday entry.
// Its only job is to emit the contents of entry.txt without altering them.

const ENTRY_LOCATION = new URL("./entry.txt", import.meta.url);

async function fetchEntryBytes(): Promise<Uint8Array> {
  // Reading as raw bytes avoids any decoding or newline handling
  // that could change what was stored on disk.
  return await Deno.readFile(ENTRY_LOCATION);
}

async function emit(bytes: Uint8Array): Promise<void> {
  let offset = 0;
  while (offset < bytes.length) {
    const written = await Deno.stdout.write(bytes.subarray(offset));
    if (written <= 0) break;
    offset += written;
  }
}

try {
  const payload = await fetchEntryBytes();
  await emit(payload);
} catch (problem) {
  const detail = problem instanceof Error ? problem.message : `${problem}`;
  console.error(`Failed to load entry.txt next to main.ts: ${detail}`);
  Deno.exit(1);
}
