// `readyapis init` — interactive starter scaffolder.
//
// Generates a single runnable starter file in the current directory.
// Defaults are chosen so the most common path (node + geo) requires zero
// typing past `npx readyapis init`.

import { writeFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import { pick, ask, closePrompt } from "./prompt.js";
import { c } from "./tty.js";
import { API_CHOICES, LANG_CHOICES, render } from "./templates.js";

function findFlag(argv, name) {
  // Supports --name=value and --name value
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === `--${name}` && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith(`--${name}=`)) return argv[i].slice(name.length + 3);
  }
  return null;
}

function findChoice(choices, value) {
  return choices.find((c) => c.value === value);
}

export async function init(argv = []) {
  process.stdout.write(c.bold("\n  ◆ Ready APIs starter\n"));
  process.stdout.write(c.dim("    A working demo call in 10 seconds. No key needed for demo mode.\n\n"));

  const flagLang = findFlag(argv, "lang");
  const flagApi = findFlag(argv, "api");
  const flagFilename = findFlag(argv, "filename") || findFlag(argv, "out");
  const yes = argv.includes("--yes") || argv.includes("-y");

  const lang = flagLang ? findChoice(LANG_CHOICES, flagLang) : await pick(c.bold("Language?"), LANG_CHOICES);
  if (!lang) throw new Error(`Unknown language: ${flagLang}. Try: ${LANG_CHOICES.map((c) => c.value).join(", ")}`);
  if (!flagLang) process.stdout.write("\n");

  const api = flagApi ? findChoice(API_CHOICES, flagApi) : await pick(c.bold("Which API?"), API_CHOICES);
  if (!api) throw new Error(`Unknown API: ${flagApi}. Try: ${API_CHOICES.map((c) => c.value).join(", ")}`);
  if (!flagApi) process.stdout.write("\n");

  const defaultFilename = `readyapis-${api.value}.${lang.ext}`;
  const filename = flagFilename || (yes ? defaultFilename : await ask(c.bold("Filename?"), defaultFilename));
  const target = resolve(process.cwd(), filename);

  // Don't clobber.
  let exists = false;
  try { await access(target); exists = true; } catch {}
  if (exists && !yes) {
    const overwrite = await ask(c.yellow(`  ⚠ ${filename} already exists. Overwrite? (y/N)`), "N");
    if (overwrite.toLowerCase() !== "y") {
      process.stdout.write(c.dim("  Aborted. No files written.\n"));
      return;
    }
  }

  const source = render(lang.value, api.value);
  await writeFile(target, source, "utf8");

  process.stdout.write(`\n${c.green("✓")} Wrote ${c.bold(filename)}\n\n`);
  process.stdout.write(`${c.bold("Run it:")}\n`);
  for (const line of lang.runCommands(filename)) {
    process.stdout.write(`  ${c.cyan(line)}\n`);
  }
  process.stdout.write(`\n${c.bold("Want production calls?")} Get a free API key (1k credits/mo):\n`);
  process.stdout.write(`  ${c.cyan("https://readyapis.com/register")}\n\n`);
  process.stdout.write(c.dim(`  Then set ${c.bold("READYAPIS_API_KEY")}${c.dim(" in your environment and re-run.")}\n\n`));
  closePrompt();
}
