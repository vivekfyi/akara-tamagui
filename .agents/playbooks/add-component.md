# Playbook: Add a Component

1. **Check the catalog**: Inspect `akara.manifest.json` to confirm no existing component already covers the need and to match naming/variant conventions (`controlSize`, `paddingPreset`, `tone`, `variant`).
2. **Create `src/components/<kebab-name>.tsx`**:
   - Import only from `react`, `@tamagui/core`, `@tamagui/button`, `@tamagui/input`, or sibling `./` files (no `react-native` or `expo`).
   - Add JSDoc comments on the exported component and props (used by `scripts/generate-catalog.mjs`).
   - Use theme tokens (`$surface`, `$color`, `$primary`, `$danger`, `$focusRing`, etc.) — never hardcode colors or use `"inherit"`.
   - Use `controlSize` (not `scale`) and `paddingPreset` (not `inset`) for `styled()` variants.
   - If extending `TamaguiInput` or `TamaguiTextArea`, set `unstyled: true`.
   - Export `<Name>` and `<Name>Props` (plus any string-union option types).
3. **Optional native adapter**: Only if the component needs native `<Modal>`, `<ScrollView>`, or `Animated`, add `Native<Name>` to `src/native.tsx` with JSDoc.
4. **Re-export in `src/index.tsx`**: Add alphabetical runtime + type exports.
5. **Cover strict types**: Import and reference the new export(s) in `tests/types/augmentation.test-d.ts`.
6. **Add tests**: Add render (both `light` and `dark` themes), accessibility role/state, and interaction tests in `tests/components.test.tsx`.
7. **Update example & docs (if user-facing)**: Add showcase usage in `example/App.tsx` and update `README.md` component list.
8. **Regenerate catalog & verify**:
   ```sh
   npm run build && npm run generate:catalog && npm run verify -- --json
   ```
9. **Submit PR**: Follow `.agents/playbooks/autonomous-pr.md`.
