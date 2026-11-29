// Post-build fix for the static export: Next writes segment prefetch payloads into
// nested folders (e.g. `projects/__next.projects/__PAGE__.txt`), but the client
// router requests dot-joined names (`projects/__next.projects.__PAGE__.txt`).
// Copy every nested payload to its dot-joined name so prefetches stop 404ing.
import { readdirSync, statSync, copyFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const outDir = new URL("../out", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

let copied = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(p)) {
        const flat = `${name}.${relative(p, file).split(sep).join(".")}`;
        copyFileSync(file, join(dir, flat));
        copied++;
      }
    } else {
      walk(p);
    }
  }
}

walk(outDir);
console.log(`flatten-segments: wrote ${copied} dot-joined payload files`);
