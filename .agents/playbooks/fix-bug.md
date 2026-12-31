# Playbook: Fix a Bug

1. **Locate root cause**: Read the structured issue report and check `akara.manifest.json` + the relevant file in `src/`.
2. **Write a failing regression test first**: Add a focused test in `tests/components.test.tsx` (or `tests/types/augmentation.test-d.ts` for type bugs) that reproduces the exact bug.
3. **Apply minimal fix**: Keep changes scoped to the defect. Do not refactor unrelated code.
   - If fixing a React Native / Fabric crash: check `color="inherit"`, variant key collisions, `$token` indirection in themes, and `@tamagui/*` default `size="$true"`.
   - If the bug reveals a recurring class of failure, consider adding a targeted rule to `scripts/check-invariants.mjs`.
4. **Regenerate catalog (if props/variants/exports changed)**:
   ```sh
   npm run build && npm run generate:catalog
   ```
5. **Verify**:
   ```sh
   npm run verify -- --json
   ```
6. **Submit PR**: Use `fix(<scope>): <description>` (add `!` for breaking changes) and follow `.agents/playbooks/autonomous-pr.md`.
