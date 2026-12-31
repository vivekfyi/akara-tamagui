---
id: "0003"
title: "Share behavior across simple and compound APIs"
status: accepted
domain: components
date: "2026-12-31T13:15:17Z"
supersedes: []
superseded_by: []
---

# Share behavior across simple and compound APIs

## Context

A short props API helps common use cases. Consumers also need control of slots and presentation without reimplementing accessibility.

## Decision

Provide typed props and compound parts backed by shared behavior. Support unstyled composition, component defaults, custom variants and slot overrides. Keep standalone headless hooks outside this plan.

## Consequences

Test equivalent interactions, focus and accessible names in both forms. Document override precedence and preserve existing exports through migration.

[Akara product vision](../board/vision.md) · [Execution board](../dashboard.md)
