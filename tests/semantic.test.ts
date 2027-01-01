import { expect, it } from "vitest";
import { createAkaraThemes } from "../src/config";
import { resolveTokens, type TokenLayer } from "../src/semantic";

const themes = createAkaraThemes({ brand: "rose" });
const app: TokenLayer = {
  radius: { control: 18 },
  space: { gap: 12 },
  responsive: { sm: { space: { control: 12 } }, xs: { space: { control: 8 } } },
};
const checkout: TokenLayer = {
  space: { section: 32 },
  responsive: { xs: { space: { control: 10 } } },
};

it("merges active breakpoints within each scope, then applies nearer overrides", () => {
  const narrow = { xs: true, sm: true };
  expect(resolveTokens(themes.light, [app], narrow).space.control).toBe(8);
  expect(resolveTokens(themes.light, [app, checkout], narrow).space)
    .toEqual({ section: 32, control: 10, gap: 12 });
  expect(resolveTokens(themes.light, [app, checkout]).space.control).toBe(16);
  expect(resolveTokens(themes.light, [app, checkout, { space: { control: 0 } }], narrow)
    .space.control).toBe(0);
});

it("keeps brand, mode and motion preferences independent of nested presentation", () => {
  const values = resolveTokens(themes.dark, [app, checkout, { motion: { pressScale: 0.9 } }], {}, true);
  expect(values.radius.control).toBe(18);
  expect(values.colors.primary).toBe(themes.dark_rose.primary);
  expect(values.motion).toEqual({ pressMs: 0, pressScale: 1, pulseMs: 0 });
  expect(resolveTokens(themes.light, []).radius.control).toBe(12);
  expect(resolveTokens(themes.dark, []).motion.pulseMs).toBe(750);
});
