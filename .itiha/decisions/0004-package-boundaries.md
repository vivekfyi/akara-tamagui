---
id: "0004"
title: "Separate core, optional extensions and editable source"
status: accepted
domain: packaging
date: "2026-12-31T13:15:17Z"
supersedes: []
superseded_by: []
---

# Separate core, optional extensions and editable source

## Context

Shipping the entire future catalog together would impose dependencies and bundle cost on small Expo applications.

## Decision

Use akara-tamagui for standard components with no new runtime dependencies. Advanced features belong in optional packages with their own justified dependencies. A future CLI copies editable blocks, screens and templates into the consumer project.

## Consequences

Require clean installation tests, dependency and bundle reports, peer compatibility and license review. Keep core web imports independent of native adapters. Package names and CLI syntax are proposals until validated.

[Akara product vision](../board/vision.md) · [Execution board](../dashboard.md)
