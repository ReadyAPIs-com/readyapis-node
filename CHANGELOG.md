# Changelog

All notable changes to the `readyapis` CLI are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.2] - 2026-05

### Added

- Initial public release. Two-command surface: `readyapis init` (scaffolds
  a runnable starter file) and `readyapis whoami` (verifies your API key).
- Init supports six APIs (geo, tax, fx, email, calendar, intel) across
  three languages (node, python, curl) - eighteen starter templates total.
- Demo mode out of the box: starters run with no API key, hitting
  `/demo/api/v1/*` with allowlisted parameters.
- Zero runtime dependencies. Pure Node 18+ standard library.

[Unreleased]: https://github.com/ReadyAPIs-com/readyapis-node/compare/v0.1.2...HEAD
[0.1.2]: https://github.com/ReadyAPIs-com/readyapis-node/releases/tag/v0.1.2
