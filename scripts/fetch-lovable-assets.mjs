// Copies the uploaded PDFs and images referenced by src/assets/*.asset.json into a static
// build, so a GitHub Pages deploy serves them itself. On Lovable hosting these paths are
// served by Lovable, which is also where this script downloads them from.
//
// Usage: bun scripts/fetch-lovable-assets.mjs <output-public-dir>
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outDir = process.argv[2];
if (!outDir) {
  console.error("Usage: fetch-lovable-assets.mjs <output-public-dir>");
  process.exit(1);
}

const assetsDir = new URL("../src/assets/", import.meta.url);
const files = (await readdir(assetsDir)).filter((f) => f.endsWith(".asset.json"));

for (const file of files) {
  const asset = JSON.parse(await readFile(new URL(file, assetsDir), "utf8"));
  if (!/^\/__l5e\/assets-v1\/[^/]+\/[^/]+$/.test(asset.url)) {
    throw new Error(`${file}: unexpected asset url ${asset.url}`);
  }
  const source = `https://${asset.project_id}.lovableproject.com${asset.url}`;
  const res = await fetch(source);
  if (!res.ok) throw new Error(`${file}: ${source} returned ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  if (asset.size && bytes.byteLength !== asset.size) {
    throw new Error(`${file}: expected ${asset.size} bytes, got ${bytes.byteLength}`);
  }
  const target = join(outDir, asset.url);
  await mkdir(join(target, ".."), { recursive: true });
  await writeFile(target, bytes);
  console.log(`${asset.url} (${bytes.byteLength} bytes)`);
}
