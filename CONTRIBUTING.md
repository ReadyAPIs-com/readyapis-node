# Contributing to `readyapis-node`

This is the **CLI** that scaffolds runnable Ready APIs starters (`npx readyapis init`) and verifies keys (`npx readyapis whoami`) — not a JavaScript SDK. If you're looking for a typed JS client, file an issue requesting one; demand will inform priority.

## What lives in this repo

- The CLI source (`lib/`)
- Starter templates that `init` writes (`templates/`)
- Tests under `test/`
- GitHub Actions for test + npm publish (sigstore provenance)

## What does NOT live in this repo

- API behavior, endpoint accuracy, rate limits, billing — see [readyapis.com/docs](https://readyapis.com/docs/getting-started)

## Filing an issue

Good issue includes:

1. Node version (`node --version`)
2. CLI version (`npx readyapis --version`)
3. Exact command you ran, exact output (with secrets redacted)
4. What you expected, what happened

## Submitting a PR

For non-trivial changes, open an issue first. For typo fixes / template improvements, just send the PR.

```bash
git clone https://github.com/ReadyAPIs-com/readyapis-node.git
cd readyapis-node
npm install
npm test
```

PRs need:

- Passing CI (test + lint)
- A test covering the change
- No new runtime dependencies (this package has zero on purpose — `npx` resolves it in under a second). Dev-dependencies are fine.

## Security

Don't open public issues for security problems. Email `security@readyapis.com` directly.

## License

By contributing you agree your work is licensed under MIT.
