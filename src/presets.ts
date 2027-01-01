import { fonts, themes, type AkaraThemeColors, type BrandPresetName } from "./config";
import type { TokenLayer } from "./semantic";

export type DesignPreset = "signature" | "minimal" | "expressive" | "enterprise" | "material" | "cupertino";
export type DesignMode = "light" | "dark" | "contrast";

// Factories keep nested overrides local to a single consumer.
const layers: Record<DesignPreset, () => TokenLayer> = {
  signature: () => ({
    typography: { body: fonts.body.family, heading: fonts.heading.family },
    radius: { control: 12, panel: 16 },
    space: { control: 16, section: 16, gap: 8 },
    elevation: { panel: 4, shadowRadius: 24, shadowY: 8 },
    motion: { pressMs: 120, pressScale: 0.98 },
  }),
  minimal: () => ({
    typography: { body: "system-ui, sans-serif", heading: "system-ui, sans-serif" },
    radius: { control: 6, panel: 8 },
    space: { control: 14, section: 24, gap: 12 },
    elevation: { panel: 0, shadowRadius: 0, shadowY: 0 },
    motion: { pressMs: 80, pressScale: 0.995 },
  }),
  expressive: () => ({
    typography: { body: "ui-rounded, system-ui, sans-serif", heading: "Georgia, serif" },
    radius: { control: 20, panel: 28 },
    space: { control: 20, section: 28, gap: 16 },
    elevation: { panel: 6, shadowRadius: 32, shadowY: 12 },
    motion: { pressMs: 180, pressScale: 0.94 },
  }),
  enterprise: () => ({
    typography: { body: '"Segoe UI", Arial, sans-serif', heading: '"Segoe UI", Arial, sans-serif' },
    radius: { control: 4, panel: 6 },
    space: { control: 12, section: 12, gap: 6 },
    elevation: { panel: 1, shadowRadius: 4, shadowY: 1 },
    motion: { pressMs: 70, pressScale: 0.99 },
  }),
  material: () => ({
    typography: { body: "Roboto, sans-serif", heading: "Roboto, sans-serif" },
    radius: { control: 9999, panel: 24 },
    space: { control: 24, section: 24, gap: 8 },
    elevation: { panel: 3, shadowRadius: 8, shadowY: 3 },
    motion: { pressMs: 150, pressScale: 0.97 },
  }),
  cupertino: () => ({
    typography: { body: "-apple-system, system-ui, sans-serif", heading: "ui-rounded, -apple-system, system-ui, sans-serif" },
    radius: { control: 10, panel: 14 },
    space: { control: 16, section: 20, gap: 10 },
    elevation: { panel: 2, shadowRadius: 16, shadowY: 4 },
    motion: { pressMs: 100, pressScale: 0.96 },
  }),
};

export function presetLayer(preset: DesignPreset): TokenLayer {
  return layers[preset]();
}

export function designColors(mode: DesignMode, brand: BrandPresetName): AkaraThemeColors {
  if (mode !== "contrast") return { ...themes[`${mode}_${brand}`] };

  // Keep the brand's dark-mode interaction states and strengthen boundaries and text.
  const dark = themes[`dark_${brand}`];
  return {
    ...dark,
    background: "#000000",
    surface: "#000000",
    color: "#ffffff",
    colorHover: "#ffffff",
    colorPress: "#ffffff",
    colorFocus: "#ffffff",
    mutedForeground: "#ffffff",
    placeholderColor: "#ffffff",
    borderColor: "#cccccc",
    borderColorHover: "#ffffff",
    borderColorPress: "#ffffff",
    focusRing: "#ffff00",
    borderColorFocus: "#ffff00",
    outlineColor: "#ffff00",
    primaryForeground: "#000000",
    dangerForeground: "#000000",
  };
}
