# One project form across six presets

[Open the playground](https://vivekfyi.github.io/akara-tamagui/demo/) · [Read the implementation](../example/PresetPlayground.tsx)

## Try it in the browser

1. Choose a brand and type a project name. Switch presets and preview modes. The input keeps your draft.
2. Select **Compare Material & Cupertino**. The two forms share a single value and save state. They stack on a phone. Select the same control again to restore your previous preset.
3. Open **Customize preview**. Enter `#164E63`, pick **Mono**, set spacing to **8** and radius to **0**. The button picks black or white text automatically. Clear the color to follow the brand again.
4. Use **Reset overrides** to remove all four customizations. **Hide controls** keeps them applied. Saving only changes local preview state. Reloading clears it.

The header controls the gallery and brand. The preview follows the gallery theme until you choose a preview mode. Changing the preview mode leaves the gallery alone.

## Run the source build

The published 0.7.1 package does not include `akara-tamagui/design`. The playground uses the checkout through the example’s local dependency. Use Node 22 and run these commands from the repository root.

```sh
npm ci
cd example
npm ci
npm run web
```

If the design import fails after changing branches, rebuild with `npm run build` at the repository root and restart Expo. For the original controls in 0.7.1, import `Button` and `Input` from `akara-tamagui`.

## Connect the same form to your settings

Choose a preset in app settings and pass it to `AkaraDesign` inside the existing `TamaguiProvider`. The same screen can use Material on iOS or Cupertino on Android. The preset controls the design independently of the device. The brand selects a palette, and the mode selects light, dark or high contrast.

```tsx
import { useState, type ComponentProps } from "react";
import { TamaguiProvider, tamaguiConfig } from "akara-tamagui";
import {
  AkaraDesign,
  DesignButton,
  DesignInput,
} from "akara-tamagui/design";

type Settings = Pick<ComponentProps<typeof AkaraDesign>, "preset" | "mode" | "reduceMotion">;

const studio: ComponentProps<typeof AkaraDesign>["overrides"] = {
  radius: { control: 13 },
  motion: { pressMs: 125, pressScale: 0.95 },
};

function ProjectForm({ save }: { save: (name: string) => void }) {
  const [name, setName] = useState("");
  return (
    <>
      <DesignInput aria-label="Project" value={name} onChangeText={setName} />
      <DesignButton onPress={() => save(name)}>Save</DesignButton>
    </>
  );
}

export function ProjectScreen({
  settings,
  save,
}: {
  settings: Settings;
  save: (name: string) => void;
}) {
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
      <AkaraDesign {...settings} brand="emerald" overrides={studio}>
        <ProjectForm save={save} />
      </AkaraDesign>
    </TamaguiProvider>
  );
}
```

Try `settings={{ preset: "cupertino", mode: "dark", reduceMotion: true }}`. Pass updated settings to the same provider without setting a React key. This keeps the draft, focus and text selection intact when changing modes. Reduced motion removes press scaling and sets press and pulse durations to zero while preserving the custom shape.

| Setting | Options |
| --- | --- |
| Preset | `signature`, `minimal`, `expressive`, `enterprise`, `material`, `cupertino` |
| Mode | `light`, `dark`, `contrast` |
| Brand | `indigo`, `amber`, `emerald`, `rose` |

For a custom palette, override related roles together. This light-mode example keeps the Emerald palette for all other roles.

```tsx
const ocean = {
  ...studio,
  colors: {
    primary: "#164E63",
    primaryForeground: "#FFFFFF",
    primaryHover: "#155E75",
    primaryPress: "#083344",
  },
};
```

Pass `overrides={settings.mode === "light" ? ocean : studio}` and check text contrast in each state and mode. Read the resolved values through `useAkaraDesign().tokens` inside the provider.

The jsdom fixture in `tests/preset-form.test.tsx` exercises all 18 preset and mode combinations. On iOS and Android, also check the keyboard, selection, press feedback, font rendering and reduced motion on a device.

## Customizing a single section

Nested providers inherit the parent brand, mode and preset. Each scope merges its token overrides by leaf, including responsive values. Within each component recipe the order is defaults, selected variant, then slots. Explicit instance props win. A reduced motion preference also applies to every child scope.

```tsx
<AkaraDesign
  overrides={{ responsive: { xs: { space: { control: 8 } } } }}
  components={{
    Button: {
      defaults: { fullWidth: true },
      variants: { compact: { height: 44 } },
      slots: { root: { borderRadius: 10 }, text: { fontFamily: "Verdana" } },
    },
  }}
>
  <DesignButton designVariant="compact">Save draft</DesignButton>
</AkaraDesign>
```

This entry point currently styles DesignInput and DesignButton. Primary button colors use the resolved custom palette. Other tones follow the named Tamagui theme. The web provider listens to prefers-reduced-motion. On native, supply the app's current accessibility preference through reduceMotion and use installed native font names in typography overrides. Web press timing uses a CSS transform transition. Native press scaling is immediate pending device verification.

## Verification on January 1, 2027

Chromium at 393 × 850 passed all 18 preset and mode combinations. In the shared form, focus the project field, enter a draft, select part of the text and change modes. Check that the input node, selection and focus persist, then press Save and compare the submitted draft. Check that the page fits the viewport and inspect the focus ring, foreground, background, font, spacing, radius and hover and press states.

| Preset | Web press transition | Reduced motion in contrast mode |
| --- | --- | --- |
| Signature | 120 ms | 0 ms, no scaling |
| Minimal | 80 ms | 0 ms, no scaling |
| Expressive | 180 ms | 0 ms, no scaling |
| Enterprise | 70 ms | 0 ms, no scaling |
| Material | 150 ms | 0 ms, no scaling |
| Cupertino | 100 ms | 0 ms, no scaling |

The automated palette tests cover 17 color pairs across four brands for each combination. Native comparison and screenshot approval remain open.
