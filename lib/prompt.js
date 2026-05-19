// Tiny prompt helpers using node:readline/promises. No dependency on
// inquirer/prompts/etc. — keeps the npx download size at ~kilobytes.
// Uses a single shared readline interface for the whole CLI invocation so
// each prompt doesn't close stdin behind the next one (which silently
// breaks subsequent reads, especially when stdin is piped).

import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { c } from "./tty.js";

let _rl = null;
function rl() {
  if (!_rl) _rl = createInterface({ input: stdin, output: stdout });
  return _rl;
}

export function closePrompt() {
  if (_rl) { _rl.close(); _rl = null; }
}

export async function ask(question, defaultValue) {
  const suffix = defaultValue !== undefined ? c.dim(` (${defaultValue})`) : "";
  const answer = (await rl().question(`${question}${suffix} `)).trim();
  return answer || defaultValue || "";
}

export async function pick(question, choices) {
  // choices: [{value, label, hint?}]
  process.stdout.write(`${question}\n`);
  choices.forEach((ch, i) => {
    const num = c.cyan(String(i + 1).padStart(2, " "));
    const hint = ch.hint ? c.dim(`  — ${ch.hint}`) : "";
    process.stdout.write(`  ${num}. ${c.bold(ch.label)}${hint}\n`);
  });
  while (true) {
    const raw = await ask(c.dim("→ pick a number:"), "1");
    const idx = parseInt(raw, 10) - 1;
    if (idx >= 0 && idx < choices.length) return choices[idx];
    process.stderr.write(c.red(`  ✗ ${raw} isn't a valid choice. Try again.\n`));
  }
}
