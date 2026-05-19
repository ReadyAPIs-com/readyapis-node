#!/usr/bin/env node
// Ready APIs CLI — entrypoint.
// Zero dependencies. Uses Node 18+ built-ins only so `npx readyapis`
// is instant and never pulls a tree of transitive deps.

import { parseArgs } from "node:util";
import { init } from "../lib/init.js";
import { whoami } from "../lib/whoami.js";
import { showHelp } from "../lib/help.js";

const args = process.argv.slice(2);
const command = args[0];

const handlers = {
  init,
  whoami,
  help: () => showHelp(),
  "--help": () => showHelp(),
  "-h": () => showHelp(),
  "--version": () => printVersion(),
  "-v": () => printVersion(),
};

async function printVersion() {
  // Read our own package.json so we don't drift.
  const url = new URL("../package.json", import.meta.url);
  const pkg = JSON.parse(await (await import("node:fs/promises")).readFile(url, "utf8"));
  console.log(pkg.version);
}

const handler = handlers[command];
if (!handler) {
  if (command) {
    process.stderr.write(`Unknown command: ${command}\n\n`);
  }
  showHelp();
  process.exit(command ? 1 : 0);
}

try {
  await handler(args.slice(1));
} catch (err) {
  process.stderr.write(`\n✗ ${err.message || err}\n`);
  process.exit(1);
}
