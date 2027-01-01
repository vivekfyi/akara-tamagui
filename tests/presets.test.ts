import { expect, it } from "vitest";
import { brandPresets, themes, type AkaraThemeColors, type BrandPresetName } from "../src/config";
import { designColors, presetLayer, type DesignMode, type DesignPreset } from "../src/presets";
import { resolveTokens } from "../src/semantic";

const presets: DesignPreset[] = ["signature", "minimal", "expressive", "enterprise", "material", "cupertino"];
const modes: DesignMode[] = ["light", "dark", "contrast"];
const brands = Object.keys(brandPresets) as BrandPresetName[];
const pairs: [keyof AkaraThemeColors, keyof AkaraThemeColors][] = [
  ["color", "background"], ["color", "surface"],
  ["mutedForeground", "background"], ["mutedForeground", "surface"], ["mutedForeground", "muted"],
  ["primaryForeground", "primary"], ["primaryForeground", "primaryHover"], ["primaryForeground", "primaryPress"],
  ["accentInk", "accentSoft"], ["success", "successSoft"], ["warning", "warningSoft"],
  ["danger", "surface"], ["danger", "dangerSoft"], ["dangerForeground", "danger"],
  ["dangerForeground", "dangerHover"], ["dangerForeground", "dangerPress"], ["info", "infoSoft"],
];

function luminance(hex: string) {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/i);
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const preset of presets) {
  for (const mode of modes) {
    it.each(brands)(`${preset}/${mode}/%s preserves brand colors and meets AA`, (brand) => {
      const { colors } = resolveTokens(designColors(mode, brand), [presetLayer(preset)]);
      const original = themes[`${mode === "contrast" ? "dark" : mode}_${brand}`];
      if (mode === "contrast") {
        expect(colors.primary).toBe(original.primary);
        expect(colors.color).toBe("#ffffff");
        expect(colors.background).toBe("#000000");
      } else {
        expect(colors).toEqual(original);
      }
      for (const value of Object.values(colors)) expect(value).toMatch(/^(#[0-9a-f]{6}|rgba\(.+\))$/i);
      for (const [foreground, background] of pairs) {
        const a = luminance(colors[foreground]);
        const b = luminance(colors[background]);
        const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        expect(ratio, `${foreground} on ${background}`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }
}

it("distinguishes the six design languages independently of color", () => {
  const values = presets.map((preset) => resolveTokens(themes.light, [presetLayer(preset)]));
  for (const role of ["radius", "typography", "space", "elevation", "motion"] as const) {
    expect(new Set(values.map((tokens) => JSON.stringify(tokens[role]))).size, role).toBe(presets.length);
  }
});

it.each(presets)("%s supports local overrides and respects reduced motion", (preset) => {
  const layer = presetLayer(preset);
  const regular = resolveTokens(themes.light, [layer]);
  expect(regular.motion.pressMs).toBeGreaterThan(0);
  expect(regular.motion.pressScale).toBeLessThan(1);
  const reduced = resolveTokens(themes.light, [layer, { radius: { control: 0 } }], {}, true);
  expect(reduced.radius.control).toBe(0);
  expect(reduced.motion).toEqual({ pressMs: 0, pressScale: 1, pulseMs: 0 });
  expect(presetLayer(preset).radius?.control).toBe(regular.radius.control);
});
