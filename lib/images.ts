import fs from "node:fs";
import path from "node:path";

/** Checked at render (build) time, so new files are picked up on the next build. */
export function imageExists(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "images", file));
}
