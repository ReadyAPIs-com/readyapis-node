# readyapis-node

[![npm](https://img.shields.io/npm/v/readyapis.svg)](https://www.npmjs.com/package/readyapis)
[![Node](https://img.shields.io/node/v/readyapis.svg)](https://www.npmjs.com/package/readyapis)
[![Test](https://github.com/ReadyAPIs-com/readyapis-node/actions/workflows/test.yml/badge.svg)](https://github.com/ReadyAPIs-com/readyapis-node/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Get started with [Ready APIs](https://readyapis.com) in one command - the curated data layer for products and AI agents.

```bash
npx readyapis init
```

Interactive starter that drops a runnable demo file in your current directory. Demo mode works without an API key. Pick from `geo`, `tax`, `fx`, `email`, `calendar`, or `intel` - and `node`, `python`, or `curl`.

## Commands

| Command | What it does |
| --- | --- |
| `init` | Scaffold a starter file. Asks language + API, writes one file. |
| `whoami` | Verify your API key works. Reads `READYAPIS_API_KEY` from env or `.env`. |
| `help` | Show help. |

## Production calls

Demo mode hits public allowlisted parameters only (ZIP 30301, email `hello@stripe.com`, etc.). For production calls set an API key:

```bash
export READYAPIS_API_KEY=ra_live_...
```

Free tier: 1,000 credits/month. Get a key: <https://readyapis.com/register>.

## Zero dependencies

This package has no runtime dependencies. Node 18+ built-ins only - `npx` resolves it in under a second.

## License

MIT
