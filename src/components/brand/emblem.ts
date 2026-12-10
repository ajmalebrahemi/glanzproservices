import { readFile } from "node:fs/promises";
import { join } from "node:path";

let cached: string | null = null;

export async function emblemDataUrl() {
  if (!cached) {
    const file = await readFile(join(process.cwd(), "public/brand/emblem.png"));
    cached = `data:image/png;base64,${file.toString("base64")}`;
  }
  return cached;
}
