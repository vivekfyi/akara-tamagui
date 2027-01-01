# AGENTS.md — AI-Native Operating Contract

This repository (`akara-tamagui`) is **agent-only**: no human contributes directly. The invariant table describes automated checks. The roadmap also defines acceptance criteria that require separate evidence until automated.

## Quick Start

1. Read `akara.manifest.json` (or `llms.txt`) for the exact component, variant, token, theme, and export catalog — do not guess APIs.
2. Follow the matching playbook in `.agents/playbooks/`.
3. After edits:
   - Regenerate catalog if exports, variants, props, tokens, or playbooks changed: `npm run generate:catalog`
   - Run the single verification gate: `npm run verify -- --json` (or `npm run verify -- --fast` while iterating)
4. Submit changes as a Conventional Commit PR using `.github/PULL_REQUEST_TEMPLATE.md`. Passing CI + PR contract enables autonomous squash-merge.

## Product direction and acceptance

Read the human-owned [vision](.itiha/board/vision.md), [dashboard](.itiha/dashboard.md) and relevant [ADRs](.itiha/decisions/) before choosing work. The vision is a target. The generated catalog defines what ships today. Only edit the vision with explicit owner authorization.

- Select an assigned, dependency-ready task. Preserve human-owned work and checkpoints. Use the task ID in the PR. Link the run, decisions and acceptance evidence in itiha. Do not mark a task done just because verification passed.
- Keep consumer-selected styling consistent across iOS, Android and web. Separate accessibility and input adaptations from design language. Test simple and compound APIs against the same behavior. Preserve unstyled composition.
- Keep the core free of additional runtime dependencies. Isolate advanced features in optional packages and record dependency rationale, measured cost and alternatives in an ADR. Keep app-specific screens in consumer-owned source.
- For changed UI, provide applicable platform and preset evidence, including interaction states, keyboard and screen reader behavior, RTL, long translations, reduced motion, contrast and visual comparisons. Record performance, bundle and public API changes against agreed baselines. Explain missing coverage and open follow-up tasks. Do not claim unrun checks.
- Keep examples, type tests, machine-readable metadata and documentation in sync. Preserve all existing gates. An independent AI review is optional.
- After ledger changes, regenerate both portable summaries with an itiha build supporting `dashboard --sync`. Run `dashboard --check` and `board validate`, review output for confidential content, and include the summaries with the ledger. Never hand-edit derived summaries. If the installed version lacks these commands, use the CLI built from [itiha 723104e](https://github.com/vivekfyi/itiha/commit/723104e461ef56ab9579135cacfac76faeccdc06).

## Architecture Map

- `src/index.tsx` — Web-safe main entrypoint (`akara-tamagui`). Re-exports all components, layout primitives, Tamagui helpers, and config.
- `src/config.ts` — Design tokens, concrete themes, `brandPresets`, `createAkaraConfig`, `createAkaraThemes`, fonts, media, shorthands (`akara-tamagui/config`).
- `src/native.tsx` — **Only** file allowed to import `react-native` (`akara-tamagui/native`).
- `src/components/*.tsx` — Cross-platform components (Tamagui core + `@tamagui/button` + `@tamagui/input` only).
- `tests/components.test.tsx` — Vitest + React Testing Library runtime/behavior tests.
- `tests/types/augmentation.test-d.ts` — Strict `TamaguiCustomConfig` type augmentation coverage.
- `example/` — Expo Web/iOS/Android showcase app (typechecked & exported by `pages.yml`).
- `scripts/` — Deterministic build, verification, invariant, catalog, release, and PR contract scripts.
- `akara.manifest.json` / `llms.txt` — Generated machine- and LLM-readable catalogs (never hand-edit).

## Hard Invariants (Machine-Enforced)

| Invariant | Rule | Enforced By |
| --- | --- | --- |
| Concrete theme colors | Theme entries must be concrete hex/rgba strings (no `$token` refs — Tamagui native only resolves 1 level deep). | `scripts/check-themes.mjs` |
| WCAG AA contrast | All light, dark, and brand-preset color pairs must pass `>= 4.5:1`. | `scripts/check-contrast.mjs` |
| No variant collisions | Never name a `styled()` variant after a Tamagui style prop or config shorthand (e.g., use `controlSize`, not `scale`; `paddingPreset`, not `inset`). | `scripts/check-variants.mjs` |
| Bundle purity | Never import `react-native`, `expo*`, `@react-native*`, or `@gorhom/*` outside `src/native.tsx`. Keep `sideEffects: false`. | `scripts/check-invariants.mjs` |
| No `inherit` colors | Never use `color="inherit"`, `backgroundColor="inherit"`, or `borderColor="inherit"` (invalid on React Native). | `scripts/check-invariants.mjs` |
| Strict typing | No **new** explicit `any` beyond `scripts/invariants-baseline.json` (ratchet only decreases), no `@ts-ignore`/`@ts-nocheck`, no bare `@ts-expect-error`, and no `console.log`/`debugger` in `src/`. | `scripts/check-invariants.mjs` |
| Input unstyled | `styled(TamaguiInput | TamaguiTextArea, ...)` must set `unstyled: true` to prevent `size="$true"` 16px collapse. | `scripts/check-invariants.mjs` |
| Export & type parity | Every runtime export in `src/components/*.tsx` must be re-exported in `src/index.tsx` and covered in `tests/types/augmentation.test-d.ts`. | `scripts/check-invariants.mjs` |
| Catalog freshness | `akara.manifest.json` and `llms.txt` must match `src/` and `dist/config.js` byte-for-byte. | `scripts/generate-catalog.mjs --check` |
| Release consistency | `package.json` version must match `package-lock.json` and have a `## [x.y.z]` entry in `CHANGELOG.md`. | `scripts/check-release.mjs` |
| Performance and compatibility | Built module sizes, SSR timings, public names and [consumer types](scripts/fixtures/public-api.tsx) must pass [budgets](docs/budgets.md). | `scripts/check-budgets.mjs --self-test` |
| PR contract | PR title must follow Conventional Commits and PR body must satisfy `.github/PULL_REQUEST_TEMPLATE.md`. | `scripts/check-pr-contract.mjs` |

## Commands

- `npm run verify` — Run all 11 checks in dependency order (also `prepublishOnly`).
- `npm run verify -- --json` — Same, emitting structured JSON (`status`, `failedChecks`, `checks[]`) for agent parsing.
- `npm run verify -- --fast` — Run everything except Vitest during tight edit loops.
- `npm run verify -- --base origin/main` — Include semver/changelog diff check against `origin/main`.
- `npm run generate:catalog` — Regenerate `akara.manifest.json` and `llms.txt` (run after `npm run build` if `src/config.ts` changed; `generate:catalog` reads `dist/config.js`).
- `npm run check:pr -- --title "..." --file pr.md` — Validate PR title & body before opening/updating a PR.

## Failure Recovery

- `check:catalog` fails -> Run `npm run build && npm run generate:catalog`, then commit both generated files.
- `check:variants` fails -> Rename the colliding variant key in `styled(..., { variants })` (follow `controlSize` / `paddingPreset` naming).
- `check:themes` fails -> Replace any `$token` string in theme definitions with concrete values from `colorValues` / palette hex/rgba.
- `check:contrast` fails -> Adjust the foreground/background pair in `src/config.ts` until ratio `>= 4.5:1`, rebuild, re-run.
- `check:invariants` (`export-parity` / `augmentation-parity`) fails -> Re-export from `src/index.tsx` and import/use in `tests/types/augmentation.test-d.ts`.
- `check:release` fails -> Run `npm install --package-lock-only` and add `## [<version>]` to `CHANGELOG.md`.

## Autonomy Rules

- **Never** skip CI checks, disable invariants, use `--no-verify`, or edit `scripts/check-*.mjs` solely to make a failing change pass.
- **Never** add runtime dependencies to `package.json` unless explicitly requested in the issue spec; this package intentionally relies only on peer `@tamagui/*` + React.
- **Never** commit `node_modules/` or `dist/`.
- **Keep `src/` imports extensionless** (Expo/Metro compatibility); `scripts/build.mjs` appends `.js` in `dist/`.
- **Note on `ButtonFrame`**: When extending `@tamagui/button`, verify rendered height/padding explicitly in tests (avoid `undefined` overrides on `height`, `paddingHorizontal`, `paddingVertical`).
- **Breaking changes** require `!` in the PR title, migration notes in `## Breaking Change`, and a minor/major bump while `< 1.0.0`.
- **Publishing**: Pushing/merging a bumped `package.json` version to `main` triggers `.github/workflows/publish.yml` (npm OIDC Trusted Publishing). Do not run `npm publish` locally.

## Playbooks

- [Add a Component](.agents/playbooks/add-component.md)
- [Fix a Bug](.agents/playbooks/fix-bug.md)
- [Modify Themes or Brand Presets](.agents/playbooks/modify-theme.md)
- [Cut a Release](.agents/playbooks/release.md)
- [Open an Autonomous PR](.agents/playbooks/autonomous-pr.md)

## Provenance Ledger (`itiha`)

This repo uses [`itiha`](https://www.npmjs.com/package/itiha) (`.itiha/`, key `AKR`, invoked via `npx` — zero `package.json` dependencies) for cross-session agent memory and task provenance:

- **MCP config:** `.mcp.json` exposes `search_decisions`, `get_recent_runs`, `search_postmortems`, `get_project_state`, `list_tasks`, `create_task`, `update_task_status`, and `open_dashboard` (`ui://itiha/dashboard.html`).
- **4-phase loop:** Before editing, query `itiha` (or check `.itiha/index.jsonl` and `.itiha/decisions/`). Run `npm run verify -- --json` with a **3-attempt retry cap**. On a 3rd `code_logic` failure, write a post-mortem to `.itiha/postmortems/`, mark the task `blocked`, and halt.
- **Park-don't-fix:** File unrelated discoveries as `AKR-<NNN>` tasks via `create_task` instead of expanding the current PR diff.
- **Commands:**
  - `npx -y itiha ingest` — backfill scrubbed Claude Code / Codex / Cursor logs
  - `npx -y itiha ui` — open local provenance & board dashboard (`http://127.0.0.1:4321`)
  - `npx -y itiha ui --export .itiha/exports/dashboard.html` — export scrubbed single-file snapshot in cloud sandboxes
  - `npx -y itiha board validate` — check board DAG integrity
- **Local-only artifacts (gitignored):** `.itiha/ledger.db*`, `.itiha/board/state.json`, `.itiha/exports/`, `.itiha/logs/`, `.itiha/.write.lock`.

