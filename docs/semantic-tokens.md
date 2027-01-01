# Semantic roles and theme precedence

AKR-003 · [Consumer choice](../.itiha/decisions/0002-consumer-design-language.md) · [Typed resolver](../src/semantic.ts) · [Executable example](../tests/semantic.test.ts)

The v0.7.1 public entry points remain compatible. These internal roles describe how a design layer assembles the values used by a component.

| Group | Roles | Source and units |
| --- | --- | --- |
| Colors | All existing `AkaraThemeColors` including surface, foreground (`color`), primary, primaryForeground, focusRing, shadowColor and status pairs | Concrete values from the selected theme. A brand is a palette, independent of shape and typography. |
| Typography | body, heading, mono | Family strings from Akara fonts. Keep the existing type scale and user font scaling. |
| Space | control, section, gap | Horizontal control padding, panel inset and sibling gap. Defaults use space 4, 4 and 2 (16, 16 and 8 layout units). |
| Radius | control, panel | Token 3 (12) and token 4 (16). Zero is a valid override. |
| Elevation | panel, shadowRadius, shadowY | CardSurface elevated treatment, elevation 4, blur 24 and vertical offset 8. Use the active shadowColor. |
| Motion | pressMs, pressScale, pulseMs | Press duration in ms, unitless scale and one skeleton pulse leg in ms. Defaults are immediate, 1 and 750. |

## Resolution

1. Select mode and brand using the existing theme factory. Root color overrides in v0.7.1 do not change the named brand subthemes. Reapply consumer layers when changing mode or brand.
2. Start with base roles. Apply the selected preset, application overrides and then each nested scope from outermost to innermost. Merge by leaf. An omitted or undefined value inherits.
3. Within each scope apply its defaults before matching media patches. Use the existing media keys. Maximum widths run from xl down to xs, then minimum widths from gtXs up to gtLg. Height follows width, then hoverNone and pointerCoarse. The next scope can override even a responsive parent.
4. Component defaults, selected variant, slot and explicit instance props follow that order. A nested scope overrides its parent for matching settings. Preserve behavior and accessible names in unstyled mode.
5. Reduced motion always removes press scale and animation durations. Neither a preset nor an instance should force motion back on.

## Checkout example

Set application gap to 12 and control radius to 18. At sm use control padding 12 and at xs use 8. A checkout scope sets section inset to 32 and xs padding to 10. A 393-wide checkout gets 10, its sibling gets 8 and both keep gap 12 and radius 18. At 1024 both controls use 16. A zero padding instance wins at either width. The fixture checks these values without changing the parent.
