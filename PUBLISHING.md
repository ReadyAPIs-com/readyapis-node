# Releasing a new version

Releases are tag-driven. Pushing a `v*.*.*` tag triggers
`.github/workflows/publish.yml`, which runs the smoke test and then
publishes to npm via the trusted-publisher OIDC flow (no NPM_TOKEN
secret needed — configured on the npm side).

The publish job also attaches a sigstore-signed provenance attestation
(`npm publish --provenance`), so consumers can verify the published
package was built from this exact commit.

## Cutting a release

1. Bump `version` in `package.json` and add a `## [X.Y.Z]` section
   to `CHANGELOG.md`.
2. Open a PR, get CI green, merge.
3. Tag and push:

   ```bash
   git tag v0.2.0
   git push origin v0.2.0
   ```

4. Watch Actions. Verify on npm: <https://www.npmjs.com/package/readyapis>.

## One-time setup (already done for the canonical repo)

Trusted-publisher configuration on the npm side:

1. <https://www.npmjs.com/package/readyapis/access> → Trusted Publishers.
2. Add a publisher:
   - **GitHub repository**: `ReadyAPIs-com/readyapis-node`
   - **Workflow filename**: `publish.yml`
   - **Environment**: leave blank

After first successful tag-driven publish, the pending-publisher
graduates and subsequent tag pushes publish without further setup.

## Versioning

SemVer. Breaking CLI surface changes bump major. New commands or new
template languages/APIs bump minor. Bug fixes and docs bump patch.
