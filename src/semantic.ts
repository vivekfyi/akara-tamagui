import { fonts, media, tokens, type AkaraThemeColors } from "./config";

/** Resolved design roles. Keep color values concrete for native consumers. */
export interface SemanticTokens {
  colors: AkaraThemeColors;
  typography: { body: string; heading: string; mono: string };
  space: { control: number; section: number; gap: number };
  radius: { control: number; panel: number };
  elevation: { panel: number; shadowRadius: number; shadowY: number };
  motion: { pressMs: number; pressScale: number; pulseMs: number };
}

type Patch = { [G in keyof SemanticTokens]?: Partial<SemanticTokens[G]> };
export type Breakpoint = keyof typeof media;
export type TokenLayer = Patch & {
  responsive?: Partial<Record<Breakpoint, Patch>>;
};
export type MediaMatches = Partial<Record<Breakpoint, boolean>>;

export function baseTokens(colors: AkaraThemeColors): SemanticTokens {
  return {
    colors: { ...colors },
    typography: { body: fonts.body.family, heading: fonts.heading.family, mono: fonts.mono.family },
    space: { control: tokens.space[4].val, section: tokens.space[4].val, gap: tokens.space[2].val },
    radius: { control: tokens.radius[3].val, panel: tokens.radius[4].val },
    elevation: { panel: 4, shadowRadius: 24, shadowY: 8 },
    motion: { pressMs: 0, pressScale: 1, pulseMs: 750 },
  };
}

// Wide maximums first, then tighter ones. Minimum widths ascend.
// Height and interaction capabilities intentionally win viewport ties.
const order: Breakpoint[] = [
  "xl", "lg", "md", "sm", "xs", "gtXs", "gtSm", "gtMd", "gtLg",
  "short", "tall", "hoverNone", "pointerCoarse",
];

export function resolveTokens(
  colors: AkaraThemeColors,
  layers: readonly TokenLayer[],
  matches: MediaMatches = {},
  reduceMotion = false,
): SemanticTokens {
  const result = baseTokens(colors);
  const merge = (patch: Patch) => {
    for (const group of Object.keys(result) as (keyof SemanticTokens)[]) {
      const values = patch[group];
      if (!values) continue;
      for (const [key, value] of Object.entries(values)) {
        if (value !== undefined && Object.hasOwn(result[group], key)) {
          Object.assign(result[group], { [key]: value });
        }
      }
    }
  };
  for (const layer of layers) {
    merge(layer);
    for (const key of order) {
      const patch = layer.responsive?.[key];
      if (matches[key] && patch) merge(patch);
    }
  }
  if (reduceMotion) result.motion = { pressMs: 0, pressScale: 1, pulseMs: 0 };
  return result;
}
