# Playbook: Modify Themes or Brand Presets

1. **Edit `src/config.ts`**:
   - Keep all theme entries as **concrete hex (`#rrggbb`) or `rgba(...)` strings** — never use `"$token"` references inside theme objects.
   - When adding a brand preset to `brandPresets`, define both `light` and `dark` palettes (`primary`, `primaryHover`, `primaryPress`, `primaryForeground`, `focusRing`, `accentSoft`, `accentInk`).
   - Update `scripts/check-contrast.mjs` if adding new semantic foreground/background pairs (it already auto-checks every non-`indigo` entry in `brandPresets`).
2. **Rebuild and validate colors**:
   ```sh
   npm run build && npm run check:themes && npm run check:contrast
   ```
   Every checked pair must meet WCAG AA (`>= 4.5:1`).
3. **Regenerate catalog & run full verification**:
   ```sh
   npm run generate:catalog && npm run verify -- --json
   ```
4. **Submit PR**: Follow `.agents/playbooks/autonomous-pr.md`.
