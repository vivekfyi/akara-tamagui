import { brandPresets, createAkaraConfig, tamaguiConfig } from "../dist/config.js";

const CONCRETE_COLOR = /^(#[0-9a-fA-F]{6}|rgba?\([^)]+\))$/;

function checkConfigThemes(label, config) {
  const errors = [];
  let checked = 0;

  for (const [themeName, theme] of Object.entries(config.themes)) {
    const entries = Object.entries(theme);
    if (entries.length === 0) {
      errors.push(`${label} theme "${themeName}" is empty`);
      continue;
    }
    for (const [key, entry] of entries) {
      const value = String(entry?.val ?? entry);
      checked += 1;
      if (value.startsWith("$")) {
        errors.push(
          `${label} theme "${themeName}".${key} uses unresolved token ref "${value}" (Tamagui native only resolves 1 level)`,
        );
      } else if (!CONCRETE_COLOR.test(value)) {
        errors.push(
          `${label} theme "${themeName}".${key} is not a concrete hex/rgba color: "${value}"`,
        );
      }
    }
  }

  return { errors, checked };
}

const configs = [
  ["default", tamaguiConfig],
  ...Object.keys(brandPresets).map((brand) => [
    `createAkaraConfig({ brand: "${brand}" })`,
    createAkaraConfig({ brand }),
  ]),
];

const allErrors = [];
let totalChecked = 0;

for (const [label, config] of configs) {
  const { errors, checked } = checkConfigThemes(label, config);
  allErrors.push(...errors);
  totalChecked += checked;
}

if (allErrors.length > 0) {
  console.error("Theme validation failed:");
  for (const err of allErrors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Theme check passed: ${configs.length} configs (${totalChecked} theme color entries), 0 unresolved $token refs.`,
);
