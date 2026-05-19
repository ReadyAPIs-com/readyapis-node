// Template registry. Each API has a (path, sampleDescription, demoParams).
// Templates use {{API_PATH}} / {{API_DESC}} etc. token substitution — no
// templating engine, no escaping concerns since we control inputs.

export const API_CHOICES = [
  { value: "geo",      label: "Geo · ZIP enrichment",       hint: "Atlanta from 30301 — city, county, demographics" },
  { value: "tax",      label: "Tax · federal + state",      hint: "Income tax breakdown by filing status" },
  { value: "fx",       label: "FX · live exchange rates",   hint: "USD → 8 currencies" },
  { value: "email",    label: "Email · deliverability",     hint: "MX, SPF, DMARC, disposable check" },
  { value: "calendar", label: "Calendar · US holidays",     hint: "Federal holidays for any year" },
  { value: "intel",    label: "Intel · site-risk composite", hint: "Flood + wind + crime score for a ZIP" },
];

export const LANG_CHOICES = [
  {
    value: "node",
    label: "Node.js",
    hint: "fetch + ESM, no dependencies",
    ext: "mjs",
    runCommands: (f) => [`node ${f}`],
  },
  {
    value: "python",
    label: "Python",
    hint: "httpx — pip install httpx, or swap in requests",
    ext: "py",
    runCommands: (f) => [`pip install httpx`, `python ${f}`],
  },
  {
    value: "curl",
    label: "curl",
    hint: "single bash script, zero deps",
    ext: "sh",
    runCommands: (f) => [`chmod +x ${f}`, `./${f}`],
  },
];

const ENDPOINTS = {
  geo: {
    path: "/api/v1/geo/zip/30301",
    desc: "Resolve ZIP 30301 to city, county, demographics, hazards",
  },
  tax: {
    path: "/api/v1/tax/calculate?income=125000&filing_status=single&year=2026&state=NY",
    desc: "Calculate federal + NY state tax + FICA on $125k income",
  },
  fx: {
    path: "/api/v1/fx/rates?base=USD",
    desc: "Current FX rates rebased to USD",
  },
  email: {
    path: "/api/v1/email/validate?email=hello@stripe.com",
    desc: "Verify an email — deliverability, MX, SPF, DMARC",
  },
  calendar: {
    path: "/api/v1/calendar/holidays?country=US&year=2026",
    desc: "List US federal holidays for 2026",
  },
  intel: {
    // Demo route allowlists a small set of ZIPs (10001, 30301, 30303, 60601,
    // 78701, 94105, 98101). Use Atlanta so the starter Just Works without a key.
    path: "/api/v1/intel/site-risk?zip=30301&site_profile=insurance_underwriting",
    desc: "Composite hazard score for Atlanta (30301)",
  },
};

const BASE = "https://readyapis.com";

const TEMPLATES = {
  // ─── Node ────────────────────────────────────────────────────────────────
  node: ({ path, desc }) => `// ${desc}
// Demo mode runs without an API key — public allowlisted parameters only.
// Production: set READYAPIS_API_KEY in your environment.

const KEY = process.env.READYAPIS_API_KEY;
const BASE = "${BASE}";
const isDemo = !KEY;
const url = BASE + (isDemo ? "/demo${path}" : "${path}");

const headers = { Accept: "application/json" };
if (KEY) headers.Authorization = "Bearer " + KEY;

console.log((isDemo ? "→ demo  " : "→ prod  ") + url);

const t0 = Date.now();
const res = await fetch(url, { headers });
const ms = Date.now() - t0;
const body = await res.json();

console.log(\`← \${res.status} in \${ms}ms\`);
console.log(JSON.stringify(body, null, 2));
`,

  // ─── Python ──────────────────────────────────────────────────────────────
  python: ({ path, desc }) => `"""${desc}

Demo mode runs without an API key — public allowlisted parameters only.
Production: set READYAPIS_API_KEY in your environment.
"""
import os
import time
import httpx

KEY = os.environ.get("READYAPIS_API_KEY")
BASE = "${BASE}"
is_demo = not KEY
url = BASE + ("/demo${path}" if is_demo else "${path}")

headers = {"Accept": "application/json"}
if KEY:
    headers["Authorization"] = f"Bearer {KEY}"

print(("→ demo  " if is_demo else "→ prod  ") + url)

t0 = time.monotonic()
res = httpx.get(url, headers=headers, timeout=10.0)
ms = int((time.monotonic() - t0) * 1000)

print(f"← {res.status_code} in {ms}ms")
print(res.json())
`,

  // ─── curl ────────────────────────────────────────────────────────────────
  curl: ({ path, desc }) => `#!/usr/bin/env bash
# ${desc}
# Demo mode runs without an API key — public allowlisted parameters only.
# Production: export READYAPIS_API_KEY=… and re-run.

set -euo pipefail

BASE="${BASE}"
DEMO_PATH="/demo${path}"
PROD_PATH="${path}"

if [ -n "\${READYAPIS_API_KEY:-}" ]; then
  URL="\${BASE}\${PROD_PATH}"
  AUTH=("-H" "Authorization: Bearer \${READYAPIS_API_KEY}")
  echo "→ prod  \${URL}"
else
  URL="\${BASE}\${DEMO_PATH}"
  AUTH=()
  echo "→ demo  \${URL}"
fi

curl -fsS "\${URL}" \\
  -H "Accept: application/json" \\
  "\${AUTH[@]}" \\
  | (command -v jq >/dev/null && jq . || cat)
`,
};

export function render(lang, api) {
  const endpoint = ENDPOINTS[api];
  if (!endpoint) throw new Error(`Unknown API: ${api}`);
  const tmpl = TEMPLATES[lang];
  if (!tmpl) throw new Error(`Unknown language: ${lang}`);
  return tmpl(endpoint);
}
