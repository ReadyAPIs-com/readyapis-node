// `readyapis whoami` — verify the user's API key works.
// Hits /api/v1/meta/whoami (or the closest equivalent). Reports plan,
// credits left, key prefix. Reads READYAPIS_API_KEY from env first, then
// .env in cwd as a convenience.

import { readFile } from "node:fs/promises";
import { c } from "./tty.js";

async function loadDotenvKey() {
  try {
    const text = await readFile(".env", "utf8");
    for (const line of text.split("\n")) {
      const m = line.match(/^\s*READYAPIS_API_KEY\s*=\s*"?([^"\s]+)"?\s*$/);
      if (m) return m[1];
    }
  } catch { /* .env not present — fine */ }
  return null;
}

export async function whoami() {
  const key = process.env.READYAPIS_API_KEY || (await loadDotenvKey());
  if (!key) {
    process.stderr.write(
      `${c.red("✗")} No API key found.\n` +
      `  Set ${c.bold("READYAPIS_API_KEY")} in your environment, or add it to a ${c.bold(".env")} file.\n` +
      `  Get one free: ${c.cyan("https://readyapis.com/register")}\n`
    );
    process.exit(1);
  }

  process.stdout.write(`${c.dim("→")} verifying key ${c.bold(key.slice(0, 8) + "…")}\n`);

  const res = await fetch("https://readyapis.com/api/v1/meta/whoami", {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
  });

  if (res.status === 401 || res.status === 403) {
    process.stderr.write(`${c.red("✗")} Key rejected (${res.status}).\n`);
    process.stderr.write(c.dim(`  Get a fresh one at https://readyapis.com/dashboard/api-keys\n`));
    process.exit(1);
  }

  if (!res.ok) {
    process.stderr.write(`${c.red("✗")} ${res.status} from /api/v1/meta/whoami\n`);
    process.stderr.write(c.dim(`  ${await res.text().catch(() => "")}\n`));
    process.exit(1);
  }

  const body = await res.json();
  const data = body.data || body;
  process.stdout.write(`${c.green("✓")} Authenticated.\n\n`);
  if (data.email) {
    process.stdout.write(`  ${c.dim("email:")}    ${c.bold(data.email)}\n`);
  }
  process.stdout.write(`  ${c.dim("plan:")}     ${c.bold(data.plan_name || data.plan || data.plan_slug || "?")}\n`);
  if (data.credits_limit !== undefined) {
    const used = data.credits_used ?? 0;
    const limit = data.credits_limit;
    const remaining = data.credits_remaining ?? Math.max(0, limit - used);
    process.stdout.write(`  ${c.dim("credits:")}  ${c.bold(remaining)} remaining ${c.dim("(" + used + " / " + limit + " used this month)")}\n`);
  } else if (data.credits_remaining !== undefined) {
    process.stdout.write(`  ${c.dim("credits:")}  ${c.bold(data.credits_remaining)} remaining\n`);
  }
  if (data.api_key_prefix || data.key_prefix) {
    process.stdout.write(`  ${c.dim("key:")}      ${c.bold((data.api_key_prefix || data.key_prefix) + "…")}\n`);
  }
  if (data.rate_limit_per_minute) {
    process.stdout.write(`  ${c.dim("rate:")}     ${c.bold(data.rate_limit_per_minute)} req/min on your plan\n`);
  }
  // Rate limit headers (transient remaining-in-current-bucket)
  const rl = res.headers.get("x-ratelimit-remaining");
  if (rl) process.stdout.write(`  ${c.dim("now:")}      ${rl} requests left in current rate-limit window\n`);
}
