---
id: "0005"
title: "Generate documentation and agent discovery from the same APIs"
status: accepted
domain: tooling
date: "2026-12-31T13:15:17Z"
supersedes: []
superseded_by: []
---

# Generate documentation and agent discovery from the same APIs

## Context

Examples and machine-readable APIs can drift apart. Some agents can only read repository files.

## Decision

Extend the current generated catalog and llms.txt with typed recipes, synchronized interactive documentation and read-only MCP discovery. Expose editable TypeScript, shareable examples, device previews and accessibility inspection.

## Consequences

Compile examples in CI. Check discovery results against the installed version and provide an offline path. A visual theme builder is outside scope.

[Akara product vision](../board/vision.md) · [Execution board](../dashboard.md)
