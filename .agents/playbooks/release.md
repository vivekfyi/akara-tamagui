# Playbook: Cut a Release

Merging a bumped `package.json` version to `main` triggers `.github/workflows/publish.yml` via npm Trusted Publishing (OIDC). **Never** run `npm publish` locally.

1. **Choose next semver version**:
   - Patch (`0.x.Y`): bug fixes, docs/metadata that should ship to npm.
   - Minor (`0.X.0`): new features or breaking changes while `< 1.0.0` (document breaking changes clearly).
2. **Bump `package.json` version** and sync `package-lock.json`:
   ```sh
   npm version <new-version> --no-git-tag-version
   npm install --package-lock-only
   ```
3. **Update `CHANGELOG.md`**: Add a `## [<new-version>] - YYYY-MM-DD` section at the top documenting Added / Fixed / Improved / Breaking Changes.
4. **Regenerate catalog (embeds version into `akara.manifest.json` & `llms.txt`)**:
   ```sh
   npm run build && npm run generate:catalog
   ```
5. **Verify against base**:
   ```sh
   npm run verify -- --base origin/main --json
   ```
6. **Submit PR**: Use title `release: v<new-version>` (or include the bump inside the feature/fix PR).
