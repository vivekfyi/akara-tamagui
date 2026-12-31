import { brandPresets, tokens } from "../dist/config.js";

const colors = Object.fromEntries(
  Object.entries(tokens.color).map(([key, value]) => [key, String(value.val)]),
);

function luminance(hex) {
  const normalized = hex.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    throw new Error(`Expected 6-digit hex color, received: ${hex}`);
  }
  const [r, g, b] = [0, 2, 4].map((index) => {
    const channel = parseInt(normalized.slice(index, index + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(foreground, background) {
  const la = luminance(foreground);
  const lb = luminance(background);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const AA_MIN = 4.5;

const pairs = [
  // Light theme
  ["light fg / bg", colors.foregroundLight, colors.backgroundLight],
  ["light fg / surface", colors.foregroundLight, colors.surfaceLight],
  ["light mutedFg / surface", colors.mutedForegroundLight, colors.surfaceLight],
  ["light mutedFg / bg", colors.mutedForegroundLight, colors.backgroundLight],
  ["light mutedFg / muted", colors.mutedForegroundLight, colors.mutedLight],
  ["light primary btn", colors.primaryForegroundLight, colors.primaryLight],
  [
    "light primaryHover btn",
    colors.primaryForegroundLight,
    colors.primaryHoverLight,
  ],
  [
    "light primaryPress btn",
    colors.primaryForegroundLight,
    colors.primaryPressLight,
  ],
  ["light accentInk / soft", colors.accentInkLight, colors.accentSoftLight],
  ["light success / soft", colors.successLight, colors.successSoftLight],
  ["light warning / soft", colors.warningLight, colors.warningSoftLight],
  ["light danger / surface", colors.dangerLight, colors.surfaceLight],
  ["light danger / soft", colors.dangerLight, colors.dangerSoftLight],
  ["light danger btn", colors.dangerForegroundLight, colors.dangerLight],
  [
    "light dangerHover btn",
    colors.dangerForegroundLight,
    colors.dangerHoverLight,
  ],
  ["light info / soft", colors.infoLight, colors.infoSoftLight],

  // Dark theme
  ["dark fg / bg", colors.foregroundDark, colors.backgroundDark],
  ["dark fg / surface", colors.foregroundDark, colors.surfaceDark],
  ["dark mutedFg / surface", colors.mutedForegroundDark, colors.surfaceDark],
  ["dark mutedFg / bg", colors.mutedForegroundDark, colors.backgroundDark],
  ["dark mutedFg / muted", colors.mutedForegroundDark, colors.mutedDark],
  ["dark primary btn", colors.primaryForegroundDark, colors.primaryDark],
  [
    "dark primaryHover btn",
    colors.primaryForegroundDark,
    colors.primaryHoverDark,
  ],
  [
    "dark primaryPress btn",
    colors.primaryForegroundDark,
    colors.primaryPressDark,
  ],
  ["dark accentInk / soft", colors.accentInkDark, colors.accentSoftDark],
  ["dark success / soft", colors.successDark, colors.successSoftDark],
  ["dark warning / soft", colors.warningDark, colors.warningSoftDark],
  ["dark danger / surface", colors.dangerDark, colors.surfaceDark],
  ["dark danger / soft", colors.dangerDark, colors.dangerSoftDark],
  ["dark danger btn", colors.dangerForegroundDark, colors.dangerDark],
  [
    "dark dangerHover btn",
    colors.dangerForegroundDark,
    colors.dangerHoverDark,
  ],
  ["dark info / soft", colors.infoDark, colors.infoSoftDark],
];

for (const [presetName, palette] of Object.entries(brandPresets)) {
  if (presetName === "indigo") continue;
  for (const mode of ["light", "dark"]) {
    const accent = palette[mode];
    pairs.push(
      [`${presetName}/${mode} primary`, accent.primaryForeground, accent.primary],
      [`${presetName}/${mode} hover`, accent.primaryForeground, accent.primaryHover],
      [`${presetName}/${mode} press`, accent.primaryForeground, accent.primaryPress],
      [`${presetName}/${mode} accentInk`, accent.accentInk, accent.accentSoft],
    );
  }
}

let failures = 0;

for (const [label, foreground, background] of pairs) {
  const ratio = contrastRatio(foreground, background);
  const pass = ratio >= AA_MIN;
  if (!pass) failures += 1;
  console.log(
    `[${pass ? "OK" : "FAIL"}] ${label.padEnd(26)} ${ratio.toFixed(2)}:1 (${foreground} on ${background})`,
  );
}

if (failures > 0) {
  console.error(
    `\nContrast check failed: ${failures} pair(s) below WCAG AA (${AA_MIN}:1).`,
  );
  process.exit(1);
}

console.log(
  `\nContrast check passed: all ${pairs.length} pairs meet WCAG AA (>= ${AA_MIN}:1).`,
);
