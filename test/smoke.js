// Smoke test — runs every (lang, api) template through render() + writes
// each to disk + executes node templates + asserts a 200 came back from
// the live demo route. Curl + python are render-only here (env-dependent).
//
// Run: cd cli && node test/smoke.js
// Exit 0 on success, 1 on any failure.

import { render, API_CHOICES, LANG_CHOICES } from "../lib/templates.js";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";

const tmp = mkdtempSync(join(tmpdir(), "rapi-smoke-"));
let pass = 0;
let fail = 0;
const fails = [];

for (const lang of LANG_CHOICES) {
  for (const api of API_CHOICES) {
    const src = render(lang.value, api.value);
    if (!src || src.length < 100) {
      fail++;
      fails.push(`${lang.value} ${api.value}: render returned empty`);
      continue;
    }
    const path = join(tmp, `${api.value}.${lang.ext}`);
    writeFileSync(path, src);
    pass++;
  }
}

// Execute the Node templates and confirm they hit the live demo with a 2xx.
for (const api of API_CHOICES) {
  const path = join(tmp, `${api.value}.mjs`);
  const r = spawnSync("node", [path], { encoding: "utf8", timeout: 15000 });
  if (r.status !== 0) {
    fail++;
    fails.push(`${api.value}: node exited ${r.status}: ${r.stderr.slice(0, 200)}`);
    continue;
  }
  if (!/← 2\d\d in \d+ms/.test(r.stdout)) {
    fail++;
    fails.push(`${api.value}: no 2xx response signature in stdout`);
    continue;
  }
}

rmSync(tmp, { recursive: true, force: true });

console.log(`smoke: ${pass} renders, ${pass - fail} executions OK, ${fail} failures`);
if (fail > 0) {
  console.error("\nFAILURES:");
  fails.forEach((f) => console.error("  - " + f));
  process.exit(1);
}
process.exit(0);
