// Help screen. Wide enough to read on a 80-col terminal.
import { c } from "./tty.js";

export function showHelp() {
  process.stdout.write(`
${c.bold("readyapis")} — curated data APIs, one command to start.

${c.dim("Usage:")}
  ${c.bold("npx readyapis")} ${c.bold("<command>")}

${c.dim("Commands:")}
  ${c.bold("init")}       Scaffold a runnable starter in the current directory.
              Interactive: picks language (node/python/curl) and API (geo/tax/fx/email/calendar/intel).
              Demo mode works without an API key.

  ${c.bold("whoami")}     Verify your API key works. Prints plan, monthly credits, and
              rate-limit info. Reads READYAPIS_API_KEY from env or .env.

  ${c.bold("help")}       Show this screen.

${c.dim("Options:")}
  ${c.bold("--version")}  Print CLI version.
  ${c.bold("--help")}     Same as ${c.bold("help")}.

${c.dim("Get an API key (free, 1k credits/mo):")}
  ${c.bold("https://readyapis.com/register")}

${c.dim("Docs:")}
  ${c.bold("https://readyapis.com/docs/getting-started")}
`);
}
