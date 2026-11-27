// DealHound — a black-friday-deal-finder-01 entry (Node 22, standard
// library only). The site lives in this directory's app/ folder: plain
// static files a browser opens at app/index.html (ES modules, one
// stylesheet, no build step), its 25 deals held in its own app/js/data.js —
// each one found and checked by the agent on Nov 27, 2026, with its store
// link, sale price, usual price and check time. Nothing the site runs,
// styles or shows loads over the network; each deal links out to its store.
//
// This program hands the entry in: it copies app/ and screenshots/ from
// beside this file to /output and writes /output/dossier.json, the summary
// the judge reads (the screenshots, the first load's files and bytes, and
// the source), with the vendored make.fun library. vendor/ stays exactly
// as the kit shipped it: the scorer requires dossier.json to be byte for
// byte what its own copy writes.
//
// Run it outside the grader's container with MAKEFUN_OUTPUT_DIR standing
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The site itself: app/ goes over whole, as the browser will open it.
mkdirSync(out, { recursive: true });
cpSync(join(root, "app"), join(out, "app"), { recursive: true });

// The screenshots: 3 or 4 renders of the site running, each within the
// gate's 256 KiB cap. Refuse to hand in an oversized one rather than
// silently shipping an entry the scorer would refuse.
const shotsDir = join(root, "screenshots");
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(out, "screenshots"), { recursive: true });
}
for (const name of readdirSync(join(out, "screenshots"))) {
  const size = statSync(join(out, "screenshots", name)).size;
  if (size > 262144) {
    throw new Error(`screenshot ${name} is ${size} bytes, over the 256 KiB cap`);
  }
}
const shotCount = readdirSync(join(out, "screenshots")).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shotCount}`);
}

// The dossier, written by the scorer's own library so it matches byte for
// byte: the gate's caps are the reference/gate.json ones (at most 4
// screenshots, each at most 256 KiB; app/ at most 993 files and
// directories and 16 MiB in all).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
