---
id: "0001"
title: "Adopt itiha Local-First Provenance Ledger"
status: accepted
domain: tooling
date: "2026-12-31T10:37:00Z"
supersedes: []
superseded_by: []
---

# Adopt itiha Local-First Provenance Ledger

## Context
`akara-tamagui` is an agent-only repository with strong deterministic verification (`npm run verify`) and generated catalogs (`akara.manifest.json`, `llms.txt`), but lacked structured memory across agent sessions for prior runs, architectural rationale, and retry-cap failure modes.

## Decision
- Initialize `itiha` (`npx -y itiha@0.1.0`) inside `.itiha/` using project key `AKR`.
- Keep zero new runtime dependencies in `package.json` — invoke `itiha` via `npx` and `.mcp.json`.
- Gitignore materialized local state (`.itiha/ledger.db*`, `.itiha/board/state.json`, `.itiha/exports/`, `.itiha/logs/`, `.itiha/.write.lock`).
- Enforce mandatory local secret scrubbing (plus `.gitleaks.toml` allowlist for deterministic redaction tokens).
