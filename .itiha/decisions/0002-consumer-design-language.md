---
id: "0002"
title: "Keep design language under consumer control"
status: accepted
domain: design
date: "2026-12-31T13:15:17Z"
supersedes: []
superseded_by: []
---

# Keep design language under consumer control

## Context

Teams need a shared brand across platforms. Choosing a theme based on the OS would produce different experiences for the same application.

## Decision

Target Signature as the stable default. Offer Minimal, Expressive, Enterprise, Material and Cupertino plus custom designs. Keep palette, mode and preset independent. Support light, dark and high contrast everywhere.

## Consequences

Test the same reference flow across 54 preset, mode and platform combinations. Preserve required native accessibility, input and motion preferences. Introduce default changes through migration guidance.

[Akara product vision](../board/vision.md) · [Execution board](../dashboard.md)
