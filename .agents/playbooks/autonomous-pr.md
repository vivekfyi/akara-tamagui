# Playbook: Open an Autonomous PR

1. **Branch from latest `main`**:
   - Format: `<type>/<short-kebab-description>` (e.g., `feat/add-radio`, `fix/button-disabled-opacity`).
2. **Ensure generated artifacts are fresh**:
   ```sh
   npm run build && npm run generate:catalog
   ```
3. **Run full verification**:
   ```sh
   npm run verify -- --base origin/main --json
   ```
   Do not open a PR expecting auto-merge until `status === "passed"`.
4. **Prepare PR title & body**:
   - Title: Conventional Commit (`feat(scope): summary`, `fix: summary`, `docs: summary`, `chore: summary`, `refactor: summary`, `release: vX.Y.Z`, add `!` for breaking changes).
   - Body: Exact headings from `.github/PULL_REQUEST_TEMPLATE.md` (`## Summary`, `## Change Type`, `## Verification`, `## Breaking Change`, `## Release Impact`).
   - Validate locally before creating:
     ```sh
     npm run check:pr -- --title "<title>" --file /tmp/pr-body.md
     ```
5. **Create PR**:
   ```sh
   gh pr create --title "<title>" --body-file /tmp/pr-body.md
   ```
   Add label `do-not-auto-merge` only if the PR requires explicit owner intervention before merging.
6. **Auto-merge behavior**:
   - Once the `verify` CI check passes on a non-draft same-repo PR without `do-not-auto-merge`, `.github/workflows/auto-merge.yml` squash-merges it automatically and deletes the branch.
   - If auto-merge fails due to merge conflict, rebase onto `origin/main`, re-run `npm run build && npm run generate:catalog && npm run verify -- --base origin/main --json`, and force-push your feature branch.
