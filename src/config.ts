import { createFont, createTamagui, createTokens } from "@tamagui/core";

const colorValues = {
  // Neutrals — light
  backgroundLight: "#f7f8fc",
  foregroundLight: "#171b2c",
  surfaceLight: "#ffffff",
  borderLight: "#e2e5ef",
  borderHoverLight: "#c8cede",
  mutedLight: "#f0f1f8",
  mutedHoverLight: "#e5e8f2",
  mutedPressLight: "#d9ddeb",
  // Tuned from #667085 -> #5d667a so contrast on mutedLight clears WCAG AA (5.11:1).
  mutedForegroundLight: "#5d667a",
  overlayLight: "rgba(23, 27, 44, 0.45)",
  shadowLight: "rgba(23, 27, 44, 0.09)",

  // Neutrals — dark
  backgroundDark: "#10121a",
  foregroundDark: "#f5f6fb",
  surfaceDark: "#191c27",
  borderDark: "#303444",
  borderHoverDark: "#43485c",
  mutedDark: "#252938",
  mutedHoverDark: "#2f3447",
  mutedPressDark: "#393f55",
  mutedForegroundDark: "#a5acc0",
  overlayDark: "rgba(0, 0, 0, 0.65)",
  shadowDark: "rgba(0, 0, 0, 0.35)",

  // Brand — indigo
  primaryLight: "#5b5ce2",
  primaryHoverLight: "#4849c7",
  primaryPressLight: "#3e3fb3",
  primaryForegroundLight: "#ffffff",
  focusRingLight: "#5b5ce2",
  accentSoftLight: "#eeefff",
  accentInkLight: "#4546bd",

  primaryDark: "#9192ff",
  primaryHoverDark: "#a9aaff",
  primaryPressDark: "#7b7df2",
  primaryForegroundDark: "#151629",
  focusRingDark: "#9192ff",
  accentSoftDark: "#292a50",
  accentInkDark: "#c4c5ff",

  // Semantic — success
  successLight: "#13724f",
  successSoftLight: "#e8f7ef",
  successDark: "#75e2b0",
  successSoftDark: "#173a30",

  // Semantic — warning
  warningLight: "#8a4d00",
  warningSoftLight: "#fff4df",
  warningDark: "#f2bf6a",
  warningSoftDark: "#44351f",

  // Semantic — danger / destructive
  dangerLight: "#b42318",
  dangerHoverLight: "#991b13",
  dangerPressLight: "#82160f",
  dangerForegroundLight: "#ffffff",
  dangerSoftLight: "#fef3f2",
  dangerDark: "#ff8a80",
  dangerHoverDark: "#ffa39b",
  dangerPressDark: "#ff7569",
  dangerForegroundDark: "#2a0e10",
  dangerSoftDark: "#3d1e22",

  // Semantic — info
  infoLight: "#1d4ed8",
  infoSoftLight: "#eff6ff",
  infoDark: "#93c5fd",
  infoSoftDark: "#172b4d",
};

export const tokens = createTokens({
  size: {
    true: 16,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 32,
    8: 40,
    9: 48,
    10: 56,
  },
  space: {
    true: 16,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 32,
    8: 40,
    9: 48,
    10: 56,
  },
  radius: {
    true: 12,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    full: 9999,
  },
  zIndex: {
    0: 0,
    1: 1,
    10: 10,
    100: 100,
    1000: 1000,
  },
  color: colorValues,
});

const systemFontFamily =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const monoFontFamily =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';

const headingFontBase = {
  size: {
    1: 12,
    2: 14,
    3: 16,
    4: 18,
    5: 20,
    6: 24,
    7: 28,
    8: 34,
    9: 40,
    10: 48,
    true: 24,
  },
  lineHeight: {
    1: 16,
    2: 20,
    3: 22,
    4: 24,
    5: 26,
    6: 32,
    7: 36,
    8: 42,
    9: 48,
    10: 56,
    true: 32,
  },
  letterSpacing: {
    1: 0,
    2: 0,
    3: -0.1,
    4: -0.2,
    5: -0.25,
    6: -0.35,
    7: -0.45,
    8: -0.6,
    9: -0.7,
    10: -0.8,
    true: -0.35,
  },
  weight: {
    4: "600",
    6: "600",
    7: "700",
    8: "700",
    9: "800",
    10: "800",
    true: "600",
  },
};

const bodyFontBase = {
  size: {
    1: 11,
    2: 12,
    3: 13,
    4: 15,
    5: 16,
    6: 18,
    7: 20,
    8: 24,
    9: 28,
    10: 32,
    true: 15,
  },
  lineHeight: {
    1: 15,
    2: 16,
    3: 18,
    4: 22,
    5: 24,
    6: 26,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    true: 22,
  },
  letterSpacing: {
    1: 0.1,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: -0.1,
    7: -0.15,
    8: -0.25,
    9: -0.35,
    10: -0.4,
    true: 0,
  },
  weight: {
    1: "400",
    2: "400",
    3: "400",
    4: "400",
    5: "500",
    6: "600",
    7: "600",
    8: "700",
    9: "700",
    10: "700",
    true: "400",
  },
};

const monoFontBase = {
  size: {
    1: 11,
    2: 12,
    3: 13,
    4: 14,
    5: 15,
    6: 16,
    true: 13,
  },
  lineHeight: {
    1: 16,
    2: 18,
    3: 20,
    4: 22,
    5: 24,
    6: 26,
    true: 20,
  },
  weight: {
    true: "400",
  },
};

function createAkaraFonts(fontFamilies?: AkaraFontFamilies) {
  return {
    heading: createFont({
      family: fontFamilies?.heading ?? systemFontFamily,
      ...headingFontBase,
    }),
    body: createFont({
      family: fontFamilies?.body ?? systemFontFamily,
      ...bodyFontBase,
    }),
    mono: createFont({
      family: fontFamilies?.mono ?? monoFontFamily,
      ...monoFontBase,
    }),
  };
}

export const fonts = createAkaraFonts();

export const shorthands = {
  p: "padding",
  pt: "paddingTop",
  pr: "paddingRight",
  pb: "paddingBottom",
  pl: "paddingLeft",
  px: "paddingHorizontal",
  py: "paddingVertical",
  m: "margin",
  mt: "marginTop",
  mr: "marginRight",
  mb: "marginBottom",
  ml: "marginLeft",
  mx: "marginHorizontal",
  my: "marginVertical",
  bg: "backgroundColor",
  br: "borderRadius",
  bw: "borderWidth",
  bc: "borderColor",
  w: "width",
  h: "height",
  miw: "minWidth",
  mih: "minHeight",
  maw: "maxWidth",
  mah: "maxHeight",
  f: "flex",
  fd: "flexDirection",
  fw: "flexWrap",
  ai: "alignItems",
  ac: "alignContent",
  as: "alignSelf",
  jc: "justifyContent",
  fs: "fontSize",
  lh: "lineHeight",
  ta: "textAlign",
  ls: "letterSpacing",
  zi: "zIndex",
  o: "opacity",
} as const;

export const media = {
  xs: { maxWidth: 660 },
  sm: { maxWidth: 800 },
  md: { maxWidth: 1020 },
  lg: { maxWidth: 1280 },
  xl: { maxWidth: 1420 },
  gtXs: { minWidth: 661 },
  gtSm: { minWidth: 801 },
  gtMd: { minWidth: 1021 },
  gtLg: { minWidth: 1281 },
  short: { maxHeight: 820 },
  tall: { minHeight: 821 },
  hoverNone: { hover: "none" },
  pointerCoarse: { pointer: "coarse" },
} as const;

export interface BrandAccentColors {
  primary: string;
  primaryHover: string;
  primaryPress: string;
  primaryForeground: string;
  focusRing: string;
  accentSoft: string;
  accentInk: string;
}

export interface BrandPalette {
  light: BrandAccentColors;
  dark: BrandAccentColors;
}

export const brandPresets = {
  indigo: {
    light: {
      primary: colorValues.primaryLight,
      primaryHover: colorValues.primaryHoverLight,
      primaryPress: colorValues.primaryPressLight,
      primaryForeground: colorValues.primaryForegroundLight,
      focusRing: colorValues.focusRingLight,
      accentSoft: colorValues.accentSoftLight,
      accentInk: colorValues.accentInkLight,
    },
    dark: {
      primary: colorValues.primaryDark,
      primaryHover: colorValues.primaryHoverDark,
      primaryPress: colorValues.primaryPressDark,
      primaryForeground: colorValues.primaryForegroundDark,
      focusRing: colorValues.focusRingDark,
      accentSoft: colorValues.accentSoftDark,
      accentInk: colorValues.accentInkDark,
    },
  },
  emerald: {
    light: {
      primary: "#047857",
      primaryHover: "#065f46",
      primaryPress: "#064e3b",
      primaryForeground: "#ffffff",
      focusRing: "#047857",
      accentSoft: "#ecfdf5",
      accentInk: "#065f46",
    },
    dark: {
      primary: "#34d399",
      primaryHover: "#6ee7b7",
      primaryPress: "#10b981",
      primaryForeground: "#052e16",
      focusRing: "#34d399",
      accentSoft: "#0f3328",
      accentInk: "#6ee7b7",
    },
  },
  amber: {
    light: {
      primary: "#b45309",
      primaryHover: "#92400e",
      primaryPress: "#78350f",
      primaryForeground: "#ffffff",
      focusRing: "#b45309",
      accentSoft: "#fffbeb",
      accentInk: "#92400e",
    },
    dark: {
      primary: "#fbbf24",
      primaryHover: "#fcd34d",
      primaryPress: "#f59e0b",
      primaryForeground: "#291600",
      focusRing: "#fbbf24",
      accentSoft: "#3d2a0d",
      accentInk: "#fde68a",
    },
  },
  rose: {
    light: {
      primary: "#be123c",
      primaryHover: "#9f1239",
      primaryPress: "#881337",
      primaryForeground: "#ffffff",
      focusRing: "#be123c",
      accentSoft: "#fff1f2",
      accentInk: "#9f1239",
    },
    dark: {
      primary: "#fb7185",
      primaryHover: "#fda4af",
      primaryPress: "#f43f5e",
      primaryForeground: "#2e0a14",
      focusRing: "#fb7185",
      accentSoft: "#3f1722",
      accentInk: "#fecdd3",
    },
  },
} satisfies Record<string, BrandPalette>;

export type BrandPresetName = keyof typeof brandPresets;

// Use concrete color strings here rather than "$token" references: Tamagui's
// native getTokenForKey only resolves theme entries one level deep.
const baseLightTheme = {
  background: colorValues.backgroundLight,
  backgroundHover: colorValues.mutedLight,
  backgroundPress: colorValues.mutedHoverLight,
  backgroundFocus: colorValues.mutedLight,
  color: colorValues.foregroundLight,
  colorHover: colorValues.foregroundLight,
  colorPress: colorValues.foregroundLight,
  colorFocus: colorValues.foregroundLight,
  placeholderColor: colorValues.mutedForegroundLight,
  surface: colorValues.surfaceLight,
  borderColor: colorValues.borderLight,
  borderColorHover: colorValues.borderHoverLight,
  borderColorPress: colorValues.borderHoverLight,
  borderColorFocus: colorValues.focusRingLight,
  outlineColor: colorValues.focusRingLight,
  focusRing: colorValues.focusRingLight,
  overlay: colorValues.overlayLight,
  shadowColor: colorValues.shadowLight,
  muted: colorValues.mutedLight,
  mutedHover: colorValues.mutedHoverLight,
  mutedPress: colorValues.mutedPressLight,
  mutedForeground: colorValues.mutedForegroundLight,
  primary: colorValues.primaryLight,
  primaryHover: colorValues.primaryHoverLight,
  primaryPress: colorValues.primaryPressLight,
  primaryForeground: colorValues.primaryForegroundLight,
  accentSoft: colorValues.accentSoftLight,
  accentInk: colorValues.accentInkLight,
  success: colorValues.successLight,
  successSoft: colorValues.successSoftLight,
  warning: colorValues.warningLight,
  warningSoft: colorValues.warningSoftLight,
  danger: colorValues.dangerLight,
  dangerHover: colorValues.dangerHoverLight,
  dangerPress: colorValues.dangerPressLight,
  dangerForeground: colorValues.dangerForegroundLight,
  dangerSoft: colorValues.dangerSoftLight,
  info: colorValues.infoLight,
  infoSoft: colorValues.infoSoftLight,
};

const baseDarkTheme: AkaraThemeColors = {
  background: colorValues.backgroundDark,
  backgroundHover: colorValues.mutedDark,
  backgroundPress: colorValues.mutedHoverDark,
  backgroundFocus: colorValues.mutedDark,
  color: colorValues.foregroundDark,
  colorHover: colorValues.foregroundDark,
  colorPress: colorValues.foregroundDark,
  colorFocus: colorValues.foregroundDark,
  placeholderColor: colorValues.mutedForegroundDark,
  surface: colorValues.surfaceDark,
  borderColor: colorValues.borderDark,
  borderColorHover: colorValues.borderHoverDark,
  borderColorPress: colorValues.borderHoverDark,
  borderColorFocus: colorValues.focusRingDark,
  outlineColor: colorValues.focusRingDark,
  focusRing: colorValues.focusRingDark,
  overlay: colorValues.overlayDark,
  shadowColor: colorValues.shadowDark,
  muted: colorValues.mutedDark,
  mutedHover: colorValues.mutedHoverDark,
  mutedPress: colorValues.mutedPressDark,
  mutedForeground: colorValues.mutedForegroundDark,
  primary: colorValues.primaryDark,
  primaryHover: colorValues.primaryHoverDark,
  primaryPress: colorValues.primaryPressDark,
  primaryForeground: colorValues.primaryForegroundDark,
  accentSoft: colorValues.accentSoftDark,
  accentInk: colorValues.accentInkDark,
  success: colorValues.successDark,
  successSoft: colorValues.successSoftDark,
  warning: colorValues.warningDark,
  warningSoft: colorValues.warningSoftDark,
  danger: colorValues.dangerDark,
  dangerHover: colorValues.dangerHoverDark,
  dangerPress: colorValues.dangerPressDark,
  dangerForeground: colorValues.dangerForegroundDark,
  dangerSoft: colorValues.dangerSoftDark,
  info: colorValues.infoDark,
  infoSoft: colorValues.infoSoftDark,
};

export type AkaraThemeColors = typeof baseLightTheme;

export interface AkaraFontFamilies {
  heading?: string;
  body?: string;
  mono?: string;
}

export interface AkaraRadiusOverrides {
  true?: number;
  1?: number;
  2?: number;
  3?: number;
  4?: number;
  5?: number;
  6?: number;
  full?: number;
}

export interface AkaraThemeOptions {
  /** Default brand preset applied to the root `light` and `dark` themes. */
  brand?: BrandPresetName;
  /** Optional concrete color overrides (avoid `$token` strings for native compatibility). */
  colors?: {
    light?: Partial<AkaraThemeColors>;
    dark?: Partial<AkaraThemeColors>;
  };
}

export interface AkaraConfigOptions extends AkaraThemeOptions {
  /** Override font families while keeping Akara's typographic scale intact. */
  fontFamilies?: AkaraFontFamilies;
  /** Override selected border-radius tokens. */
  radius?: AkaraRadiusOverrides;
  /** Default font key registered with Tamagui (`"body"` by default). */
  defaultFont?: "heading" | "body" | "mono";
}

function applyAccent(
  base: AkaraThemeColors,
  accent: BrandAccentColors,
  overrides?: Partial<AkaraThemeColors>,
): AkaraThemeColors {
  return {
    ...base,
    ...accent,
    borderColorFocus: accent.focusRing,
    outlineColor: accent.focusRing,
    ...overrides,
  };
}

/**
 * Builds concrete, native-safe `light`, `dark`, and brand sub-themes
 * (`light_<preset>` / `dark_<preset>`). All values remain raw CSS/RN color
 * strings so Tamagui native resolves every color in a single pass.
 */
export function createAkaraThemes(options: AkaraThemeOptions = {}) {
  const brand = options.brand ?? "indigo";
  const selected = brandPresets[brand];

  return {
    light: applyAccent(baseLightTheme, selected.light, options.colors?.light),
    dark: applyAccent(baseDarkTheme, selected.dark, options.colors?.dark),
    light_indigo: applyAccent(baseLightTheme, brandPresets.indigo.light),
    dark_indigo: applyAccent(baseDarkTheme, brandPresets.indigo.dark),
    light_emerald: applyAccent(baseLightTheme, brandPresets.emerald.light),
    dark_emerald: applyAccent(baseDarkTheme, brandPresets.emerald.dark),
    light_amber: applyAccent(baseLightTheme, brandPresets.amber.light),
    dark_amber: applyAccent(baseDarkTheme, brandPresets.amber.dark),
    light_rose: applyAccent(baseLightTheme, brandPresets.rose.light),
    dark_rose: applyAccent(baseDarkTheme, brandPresets.rose.dark),
  };
}

export type AkaraThemeName = keyof ReturnType<typeof createAkaraThemes>;

export const themes = createAkaraThemes();

/**
 * Creates a customized Tamagui config for Akara while preserving WCAG-tuned
 * defaults and concrete native-safe theme values.
 */
export function createAkaraConfig(options: AkaraConfigOptions = {}) {
  const customTokens = options.radius
    ? createTokens({
        size: {
          true: 16,
          1: 4,
          2: 8,
          3: 12,
          4: 16,
          5: 20,
          6: 24,
          7: 32,
          8: 40,
          9: 48,
          10: 56,
        },
        space: {
          true: 16,
          1: 4,
          2: 8,
          3: 12,
          4: 16,
          5: 20,
          6: 24,
          7: 32,
          8: 40,
          9: 48,
          10: 56,
        },
        radius: {
          true: 12,
          1: 4,
          2: 8,
          3: 12,
          4: 16,
          5: 20,
          6: 24,
          full: 9999,
          ...options.radius,
        },
        zIndex: {
          0: 0,
          1: 1,
          10: 10,
          100: 100,
          1000: 1000,
        },
        color: colorValues,
      })
    : tokens;

  return createTamagui({
    tokens: customTokens,
    themes: createAkaraThemes(options),
    fonts: options.fontFamilies ? createAkaraFonts(options.fontFamilies) : fonts,
    shorthands,
    media,
    settings: {
      defaultFont: options.defaultFont ?? "body",
    },
  });
}

export const tamaguiConfig = createTamagui({
  tokens,
  themes,
  fonts,
  shorthands,
  media,
  settings: {
    defaultFont: "body",
  },
});

export type StarterTamaguiConfig = typeof tamaguiConfig;
