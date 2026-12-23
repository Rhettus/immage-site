// Shared by the build scripts, astro.config.mjs and the pages.
import fs from "node:fs";
import path from "node:path";

export const REPO = "Rhettus/immage";
// Optional guide-only updates based on the corresponding published release.
// A newer release automatically uses its own tag unless listed here.
export const RELEASE_GUIDE_REFS = {
  "v0.50.1": "docs/v0.50.1",
  "v0.52.0": "docs/v0.52.0",
};
export const CACHE = ".cache/immage";
// the site is served from the root of https://immage.photo
export const BASE = "";

export function readMeta() {
  const file = path.join(CACHE, "meta.json");
  if (!fs.existsSync(file)) {
    throw new Error(`${file} is missing: run "npm run sync" first`);
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
