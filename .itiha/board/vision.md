---
project_key: "AKR"
name: "akara-tamagui"
owner:
  type: human
goals:
  - Maintain a cross-platform Tamagui design system for Expo apps (iOS, Android, web)
  - Keep all themes WCAG AA (>= 4.5:1) with concrete hex/rgba values and zero runtime dependencies
  - Capture agent runs, ADRs, and retry-cap post-mortems locally with mandatory secret scrubbing
non_goals:
  - Adding runtime dependencies to package.json
  - Importing react-native or Expo packages outside src/native.tsx
  - Expanding task scope mid-run (park unrelated items as AKR-<NNN> tasks)
constraints:
  - Strict 3-attempt retry cap per task against `npm run verify -- --json`
  - Mandatory client-side secret scrubbing before committing or exporting provenance
  - Never hand-edit generated catalogs (akara.manifest.json, llms.txt)
---

# Vision & Scope

**akara-tamagui** is an agent-only Expo + Tamagui design system package. `AGENTS.md` and `npm run verify` remain the authoritative behavioral and verification contracts; `.itiha/` adds persistent provenance (runs, scrubbed sessions, ADRs, post-mortems) and an append-only project board (`AKR-<NNN>`).

This document is human-owned; agents treat it as read-only context.
