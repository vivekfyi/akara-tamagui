---
project_key: "AKR"
name: "akara-tamagui"
owner:
  type: human
goals:
  - Give consumers control over appearance, motion, component structure and interaction feedback.
  - Make every supported API discoverable and verifiable by developers and AI coding agents.
  - Keep the selected design language consistent across Expo on iOS, Android and web.
  - Grow from foundations and controls to optional advanced packages and editable application templates.
  - Keep the core free of additional runtime dependencies and the ecosystem open source initially.
non_goals:
  - Automatically switch design languages when the operating system changes.
  - Ship a visual theme builder or a standalone public headless hooks suite in this plan.
  - Add application-specific screens or optional package dependencies to the core package.
  - Require a paid service, a second AI reviewer or a running MCP server to use the library.
  - Expand a task mid-run instead of parking unrelated work on the board.
constraints:
  - Keep concrete hex/rgba theme colors, WCAG AA and the existing 4.5 to 1 contrast gate.
  - Restrict React Native and Expo imports in core to src/native.tsx.
  - Run npm run verify -- --json with a strict three-attempt cap and record scrubbed outcomes in itiha.
  - Regenerate akara.manifest.json and llms.txt from source. Never edit them by hand.
  - Preserve human control of the vision and human-owned tasks.
---

# Akara product vision v1.0

**One component ecosystem. Any design language. Every platform. Built for developers and AI agents.**

A team should be able to build a checkout once, switch its design language from Material to Cupertino or its own brand, and keep the form logic, accessibility and layout intact across iOS, Android and web. Developers should be able to start with one component and adopt the rest gradually.

This vision describes the target. For shipped APIs, check the [generated catalog](../../akara.manifest.json). Vision version 1.0 does not indicate a package release.

## Who it serves

- Expo developers need accessible defaults and a short path from installation to a working screen.
- Design-system teams need precise control over brand, composition and behavior without maintaining separate platform implementations.
- AI coding agents need an accurate catalog, typed examples and deterministic checks so they can choose a supported API and verify the result.

## How we choose between competing requests

1. **Customization.** Keep the common case simple while allowing a consumer to replace presentation without rewriting interaction logic.
2. **AI-native development.** Every public capability needs discoverable metadata, a usage example and a verification path.
3. **Consistency and performance.** Honor the chosen design language on all targets. Adapt keyboard, focus, screen reader and other platform mechanics as required. Respect user accessibility preferences.
4. **Coverage.** Expand the catalog once the underlying patterns are proven. Measure progress through complete consumer workflows and quality evidence.

Accessibility, core dependency isolation and repository invariants are requirements at every stage.

## Product commitments

### One design language per consumer choice

Akara Signature is the proposed default for the stable release. It uses refined typography, layered surfaces and purposeful motion. Minimal emphasizes restraint, Expressive uses color and softer shapes, and Enterprise prioritizes density and hierarchy. Material and Cupertino are inspired by their respective design traditions. Consumers can also supply their own design language. Each built-in preset supports light, dark and high-contrast modes.

Keep brand palettes independent of presets. A consumer can keep an indigo brand while changing density, shape, typography, elevation, animation and press feedback. Support responsive tokens, nested themes, inheritance, composition and runtime switching. Preserve consumer overrides when switching modes.

### Components that scale with the use case

Offer simple props for routine usage and compound components for fine-grained control of slots and structure. Both share the same interaction and accessibility rules. Allow unstyled composition. Standalone behavioral hooks are outside this plan.

Core includes layout, typography, inputs, navigation, feedback, overlays and data display. Optional packages cover charts, data grids, scheduling, rich text, drag and drop, command palettes and image editing. Consumers take ownership of editable blocks, screens and templates through a proposed CLI. Keep shared tokens and suitable web-safe primitives usable from a companion Next.js app.

### Discovery and adoption

Extend the current demo and theme board with editable TypeScript, live rendering, property controls, preset and mode switching, responsive and native previews, shareable examples and accessibility inspection. Generate docs, recipes and machine-readable catalogs from the same source. Provide MCP discovery alongside offline files. A playground for testing components does not require a visual theme builder.

Launch the ecosystem as open source. Prioritize adoption and community feedback. Consider optional commercial offerings later without taking away existing open-source functionality.

## Baseline and execution plan

At package v0.7.1 the catalog lists 33 component modules, seven native adapters, four brand palettes and ten light/dark theme entries. The repository already has typed configuration, an Expo showcase, a theme board, generated catalogs and automated checks. Build on them. Existing exports still need evidence against the expanded quality standard.

| Milestone | Board | Exit evidence |
| --- | --- | --- |
| M1 · Architecture and tokens | AKR-002–005 | Compatibility map, token model, API contracts and measured budgets |
| M2 · Design languages | AKR-006–009 | Six presets in three modes, custom theming and runtime changes |
| M3 · Foundational components | AKR-010–013 | 15–20 existing components qualified against the quality matrix |
| M4 · Documentation and AI | AKR-014–017 | Runnable examples, accessible playground and verified agent discovery |
| M5 · Standard library | AKR-018–021 | Gaps closed against a published component and workflow matrix |
| M6 · Advanced packages | AKR-022–026 | Optional features independently installable with documented costs |
| M7 · Blocks and screens | AKR-027–029 | Editable, themed flows tested across platforms |
| M8 · Templates and CLI | AKR-030–032 | Reproducible scaffold, safe upgrades and reference apps |
| M9 · Stable release | AKR-033–035 | Migration guide, release evidence and a human release decision |

## How we measure readiness

- Track the fraction of planned component families with passing behavior, typing, accessibility, visual and documentation checks. Require evidence for every family claimed as supported.
- Cover six presets × three modes × three platforms for the reference flows. Document platform-specific exceptions. Include RTL, long translations, reduced motion, keyboard and screen reader use.
- Capture bundle and interaction baselines before setting numeric budgets in M1. Enforce them for new work and demonstrate that unused advanced packages add no core cost.
- Test whether a developer and an agent can independently discover, compose and verify the same flow from a clean project. Record failures as board items.
- Link each release decision to the compatibility report, outstanding risks and verification results. A passing command alone does not close a task.

[Board overview](../dashboard.md) · [Decision records](../decisions/) · [Engineering contract](../../AGENTS.md)

The project owner controls this document. Agents may propose changes and may edit it only with explicit owner authorization.
